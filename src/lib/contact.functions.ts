import { createServerFn } from "@tanstack/react-start";
import { contactSchema, reviewSchema } from "./contact-schema";
import type { TablesInsert } from "@/integrations/supabase/types";
import { normalizeSource } from "./lead-source";

const FAILED = "We couldn't save your request. Please try again.";

// Intentionally public: accepts review requests only, never returns stored leads.
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) =>
    input !== null && typeof input === "object" && "task" in input
      ? { kind: "review" as const, form: reviewSchema.parse(input) }
      : { kind: "legacy" as const, form: contactSchema.parse(input) })
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const email = data.form.email.toLowerCase();

    // A double tap or a retry of an already-saved request must not create a second lead.
    if (data.kind === "review") {
      const { data: existing } = await supabaseAdmin
        .from("contact_submissions").select("id").eq("request_id", data.form.requestId).maybeSingle();
      if (existing) return { success: true, duplicate: true };
    }

    const { count, error: countError } = await supabaseAdmin
      .from("contact_submissions")
      .select("id", { count: "exact", head: true })
      .eq("email", email)
      .gte("created_at", new Date(Date.now() - 60 * 60 * 1000).toISOString());
    if (countError) throw new Error(FAILED);
    if ((count ?? 0) >= 5) throw new Error("You've sent several requests recently. Please try again later.");

    const status = { notification_status: "pending", confirmation_status: "pending" };
    const record: TablesInsert<"contact_submissions"> = data.kind === "review"
      ? {
          ...status,
          name: data.form.name,
          email,
          message: data.form.task,
          example: data.form.example,
          source: normalizeSource(data.form.source),
          request_id: data.form.requestId,
        }
      : {
          ...status,
          name: data.form.name,
          business_name: data.form.businessName,
          business_type: data.form.businessType,
          employee_count: data.form.employeeCount,
          email,
          phone: data.form.phone,
          meeting_type: data.form.meetingType,
          address: data.form.address || null,
          message: data.form.message,
        };
    const { data: row, error } = await supabaseAdmin.from("contact_submissions").insert(record).select("id").single();
    if (error?.code === "23505") return { success: true, duplicate: true };
    if (error || !row) throw new Error(FAILED);

    const { sendContactEmails } = await import("./contact-email.server");
    await sendContactEmails(row.id, data.form.email, data.kind === "review"
      ? { name: data.form.name, email: data.form.email, task: data.form.task, example: data.form.example ?? "", source: normalizeSource(data.form.source) }
      : {
          name: data.form.name,
          businessName: data.form.businessName,
          businessType: data.form.businessType,
          employeeCount: data.form.employeeCount,
          email: data.form.email,
          phone: data.form.phone,
          meetingType: data.form.meetingType === "in-person" ? "In person" : "Video call",
          address: data.form.address,
          message: data.form.message,
        });
    return { success: true, duplicate: false };
  });
