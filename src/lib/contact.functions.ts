import { createServerFn } from "@tanstack/react-start";
import { contactSchema, reviewSchema } from "./contact-schema";

// Intentionally public: accepts contact messages only, never returns stored leads.
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { count, error: countError } = await supabaseAdmin
      .from("contact_submissions")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email.toLowerCase())
      .gte("created_at", new Date(Date.now() - 60 * 60 * 1000).toISOString());
    if (countError) throw new Error("We couldn't save your message. Please try again.");
    if ((count ?? 0) >= 5) throw new Error("You've sent several messages recently. Please try again later.");
    const { data: row, error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      business_name: data.businessName,
      business_type: data.businessType,
      employee_count: data.employeeCount,
      email: data.email.toLowerCase(),
      phone: data.phone,
      meeting_type: data.meetingType,
      address: data.address || null,
      message: data.message,
    }).select("id").single();
    if (error || !row) throw new Error("We couldn't save your message. Please try again.");
    const { sendContactEmails } = await import("./contact-email.server");
    await sendContactEmails(row.id, data);
    return { success: true };
  });
// Public intake remains server-validated and never returns lead details.
export const submitReview = createServerFn({ method: 'POST' })
 .inputValidator((input: unknown) => reviewSchema.parse(input))
 .handler(async ({data}) => {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const email=data.email.toLowerCase();
  const {data:existing,error:lookupError}=await supabaseAdmin.from('contact_submissions').select('id').eq('request_id',data.requestId).maybeSingle();
  if(lookupError) throw new Error('We couldn’t save your request. Please try again.');
  if(existing) return {success:true,duplicate:true};
  const {count,error:countError}=await supabaseAdmin.from('contact_submissions').select('id',{count:'exact',head:true}).eq('email',email).gte('created_at',new Date(Date.now()-3600000).toISOString());
  if(countError) throw new Error('We couldn’t save your request. Please try again.');
  if((count??0)>=5) throw new Error('You’ve sent several requests recently. Please try again later.');
  const {data:row,error}=await supabaseAdmin.from('contact_submissions').insert({name:data.name,business_name:data.businessName,business_type:data.industry,employee_count:data.employeeCount??null,email,phone:'',message:data.answer,interest:data.interest,request_id:data.requestId,notification_status:'pending',confirmation_status:'pending'}).select('id').single();
  if(error?.code==='23505') return {success:true,duplicate:true};
  if(error||!row) throw new Error('We couldn’t save your request. Please try again.');
  const {sendReviewEmails}=await import('./contact-email.server');
  await sendReviewEmails(row.id,data);
  return {success:true,duplicate:false};
 });
