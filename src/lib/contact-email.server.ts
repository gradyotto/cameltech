import { sendTemplateEmail } from "@/lib/email-templates/send-email";
import type { ContactInput } from "./contact-schema";

// Emails never block a saved submission: failures are logged, the lead is already stored.
export async function sendContactEmails(id: string, data: ContactInput) {
  const templateData = {
    name: data.name,
    businessName: data.businessName,
    businessType: data.businessType,
    employeeCount: data.employeeCount,
    email: data.email,
    phone: data.phone,
    meetingType: data.meetingType === "in-person" ? "In person" : "Video call",
    address: data.address,
    message: data.message,
  };
  const sends = [
    sendTemplateEmail("contact-notification", "grady@cameltech.ai", {
      templateData, idempotencyKey: `contact-notification-${id}`, replyTo: data.email,
    }),
    sendTemplateEmail("contact-confirmation", data.email, {
      templateData, idempotencyKey: `contact-confirmation-${id}`,
    }),
  ];
  for (const result of await Promise.allSettled(sends)) {
    if (result.status === "rejected") console.error("[contact email] send failed", result.reason);
  }
}
