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
    sendTemplateEmail("contact-notification", "grady@cameltech.ai", { templateData, idempotencyKey: `contact-notification-${id}`, replyTo: data.email }),
    sendTemplateEmail("contact-confirmation", data.email, { templateData, idempotencyKey: `contact-confirmation-${id}` }),
  ];
  for (const result of await Promise.allSettled(sends)) {
    if (result.status === "rejected") console.error("[contact email] send failed", result.reason);
  }
}

export async function sendReviewEmails(id: string, data: import('./contact-schema').ReviewInput) {
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {serviceTitle,industryLabels,BOOKING_URL}=await import('./services');
 const templateData={name:data.name,email:data.email,businessName:data.businessName,businessType:industryLabels[data.industry],employeeCount:data.employeeCount,interest:data.interest==='unsure'?'Help me decide':serviceTitle(data.interest),message:data.answer,bookingUrl:BOOKING_URL};
 const results=await Promise.allSettled([
  sendTemplateEmail('contact-notification','grady@cameltech.ai',{templateData,idempotencyKey:`contact-notification-${id}`,replyTo:data.email}),
  sendTemplateEmail('contact-confirmation',data.email,{templateData,idempotencyKey:`contact-confirmation-${id}`}),
 ]);
 const statuses=results.map(result => result.status==='rejected'?'failed':result.value.sent?'sent':'suppressed');
 for (const result of results) if(result.status==='rejected') console.error('[consultation email] send failed', result.reason instanceof Error ? result.reason.name : 'Email error');
 const {error}=await supabaseAdmin.from('contact_submissions').update({notification_status:statuses[0]??'failed',confirmation_status:statuses[1]??'failed'}).eq('id',id);
 if(error) console.error('[consultation email] could not record delivery status',error.code);
}
