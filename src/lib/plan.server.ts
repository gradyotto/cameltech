import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { sendTemplateEmail } from "@/lib/email-templates/send-email";
import { normalizeSource } from "./lead-source";
import {
  MARKETING_CONSENT_TEXT, PLAN_ASSUMPTIONS, PLAN_TESTS, TASK_LABELS,
  estimatePlan, formatDays, formatHours, formatMoney, type PlanRequest,
} from "./workflow-plan";

const FAILED = "We couldn't save your request. Please try again, or print your plan now.";

// A plan request is stored once per requestId; a retry re-sends without creating a second record.
export async function deliverWorkflowPlan(data: PlanRequest): Promise<{ status: "sent" | "failed"; created: boolean }> {
  const email = data.email.toLowerCase();
  const estimate = estimatePlan(data); // recalculated here from bounded inputs, never trusted from the browser
  const values = {
    email,
    task: data.task,
    people: data.people,
    hours_per_week: data.hoursPerWeek,
    hourly_cost: data.hourlyCost,
    automated_percent: data.automatedPercent,
    annual_hours: estimate.hours,
    marketing_opt_in: data.marketingOptIn,
    marketing_consent_at: data.marketingOptIn ? new Date().toISOString() : null,
    marketing_consent_text: data.marketingOptIn ? MARKETING_CONSENT_TEXT : null,
    source: normalizeSource(data.source),
  };

  const { data: existing, error: lookupError } = await supabaseAdmin
    .from("resource_requests").select("id, delivery_status").eq("request_id", data.requestId).maybeSingle();
  if (lookupError) throw new Error(FAILED);
  if (existing?.delivery_status === "sent") return { status: "sent", created: false };

  let id = existing?.id;
  if (id) {
    const { error } = await supabaseAdmin.from("resource_requests").update(values).eq("id", id);
    if (error) throw new Error(FAILED);
  } else {
    const { count, error: countError } = await supabaseAdmin
      .from("resource_requests").select("id", { count: "exact", head: true })
      .eq("email", email).gte("created_at", new Date(Date.now() - 60 * 60 * 1000).toISOString());
    if (countError) throw new Error(FAILED);
    if ((count ?? 0) >= 5) throw new Error("You've requested several plans recently. Please try again later, or print your plan now.");
    const { data: row, error } = await supabaseAdmin
      .from("resource_requests").insert({ ...values, request_id: data.requestId }).select("id").single();
    if (error || !row) throw new Error(FAILED);
    id = row.id;
  }

  let delivery: "sent" | "failed" | "suppressed" = "failed";
  try {
    const result = await sendTemplateEmail("workflow-plan", email, {
      idempotencyKey: `workflow-plan-${id}`,
      templateData: {
        taskLabel: TASK_LABELS[data.task],
        people: data.people,
        hoursPerWeek: data.hoursPerWeek,
        hourlyCost: formatMoney(data.hourlyCost),
        automatedPercent: data.automatedPercent,
        hours: formatHours(estimate.hours),
        days: formatDays(estimate.days),
        laborValue: formatMoney(estimate.laborValue),
        steps: [...PLAN_TESTS[data.task]],
        assumptions: [...PLAN_ASSUMPTIONS],
      },
    });
    delivery = result.sent ? "sent" : "suppressed";
  } catch (failure) {
    console.error("[workflow plan] send failed", failure);
  }
  await supabaseAdmin.from("resource_requests").update({ delivery_status: delivery }).eq("id", id);
  return { status: delivery === "sent" ? "sent" : "failed", created: !existing };
}
