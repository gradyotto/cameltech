import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useServerFn } from '@tanstack/react-start';
import { useNavigate } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { Loader2, ArrowRight } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { reviewSchema, type ReviewInput } from '@/lib/contact-schema';
import { submitReview } from '@/lib/contact.functions';
import { questions, services, pathKeys, type Interest } from '@/lib/services';
import { capturePostHog } from '@/lib/posthog';
export function ReviewForm({interest,onInterest}: {interest:Interest;onInterest:(interest:Interest)=>void}) {
 const navigate=useNavigate();const submit=useServerFn(submitReview);const mutation=useMutation({mutationFn:submit});const [error,setError]=useState('');const requestId=useRef<string|null>(null);const busy=useRef(false);
 const {register,handleSubmit,setValue,formState:{errors}}=useForm<ReviewInput>({resolver:zodResolver(reviewSchema),defaultValues:{name:'',email:'',answer:'',interest,website:''}});
 // The interest lives in URL state; answers remain only in this form.
 return <form className="ct-review-form space-y-6" noValidate onSubmit={handleSubmit(async data=>{
   if(busy.current)return;busy.current=true;setError('');
   try{ const result=await mutation.mutateAsync({data:{...data,interest,requestId:requestId.current??=crypto.randomUUID()}});
    if(!result.duplicate){window.__lovableEvents?.track?.('project.contact_form_submitted',{});void capturePostHog('contact_form_submitted','/review',{path:interest});}
    await navigate({to:'/thank-you'});
   }catch(e){setError(e instanceof Error?e.message:'We couldn’t save your request. Please try again.');busy.current=false;}
 })}>
 <fieldset disabled={mutation.isPending} className="space-y-6">
  <div><label htmlFor="review-interest">What are you interested in?</label><select id="review-interest" className="w-full rounded-md border border-input bg-card px-3 py-3 text-card-foreground" value={interest} onChange={e=>{const next=e.target.value as Interest;setValue('interest',next);onInterest(next);}}>{pathKeys.map(path=><option key={path} value={path}>{services[path].label}: {services[path].name}</option>)}<option value="unsure">Help me decide</option></select></div>
  {(['name','email'] as const).map(field=><div key={field}><label htmlFor={`review-${field}`}>{field==='name'?'Name':'Email address'}</label><Input {...register(field)} id={`review-${field}`} type={field==='email'?'email':'text'} autoComplete={field} maxLength={field==='email'?255:100} aria-invalid={Boolean(errors[field])} aria-describedby={errors[field]?`error-${field}`:undefined} className="h-12 bg-card"/>{errors[field]&&<p id={`error-${field}`} role="alert" className="mt-2 text-sm text-destructive">{errors[field]?.message}</p>}</div>)}
  <div><label htmlFor="review-answer">{questions[interest]}</label><Textarea {...register('answer')} id="review-answer" rows={5} maxLength={3000} aria-invalid={Boolean(errors.answer)} aria-describedby={errors.answer?'error-answer':undefined} className="bg-card"/>{errors.answer&&<p id="error-answer" role="alert" className="mt-2 text-sm text-destructive">{errors.answer.message}</p>}</div>
  <input type="hidden" {...register('requestId')} value={requestId.current??'00000000-0000-4000-8000-000000000000'}/>
  <div className="hidden" aria-hidden="true"><input {...register('website')} tabIndex={-1} autoComplete="off"/></div>
  {error&&<p role="alert" className="text-sm text-destructive">{error}</p>}
  <Button type="submit" className="w-full h-12">{mutation.isPending?<><Loader2 className="animate-spin motion-reduce:animate-none"/>Sending…</>:<>Request my free consultation <ArrowRight/></>}</Button>
  <p className="text-sm text-muted-foreground">This requests a conversation, not a confirmed appointment. No technical background needed.</p>
 </fieldset></form>;
}
