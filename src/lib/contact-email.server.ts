import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { sendTemplateEmail, type SendTemplateEmailResult } from "@/lib/email-templates/send-email";

const outcome = (result: PromiseSettledResult<SendTemplateEmailResult>) =>
  result.status === "rejected" ? "failed" : result.value.sent ? "sent" : "suppressed";

// Emails never block a saved request: the lead is already stored, and each delivery
// result is recorded on it so a failed email can be re-sent without creating a second lead.
export async function sendContactEmails(id: string, replyTo: string, templateData: Record<string, string | number>) {
  const [notification, confirmation] = await Promise.allSettled([
    sendTemplateEmail("contact-notification", "grady@cameltech.ai", {
      templateData, idempotencyKey: `contact-notification-${id}`, replyTo,
    }),
    sendTemplateEmail("contact-confirmation", replyTo, {
      templateData, idempotencyKey: `contact-confirmation-${id}`,
    }),
  ]);
  for (const result of [notification, confirmation]) {
    if (result.status === "rejected") console.error("[contact email] send failed", result.reason);
  }
  const { error } = await supabaseAdmin.from("contact_submissions").update({
    notification_status: outcome(notification),
    confirmation_status: outcome(confirmation),
  }).eq("id", id);
  if (error) console.error("[contact email] status not recorded", error.message);
}
