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
import { industryKeys, industryLabels, questions, services, pathKeys, type Interest } from '@/lib/services';
import { capturePostHog } from '@/lib/posthog';

export function ReviewForm({interest,onInterest}: {interest:Interest;onInterest:(interest:Interest)=>void}) {
 const navigate=useNavigate();const submit=useServerFn(submitReview);const mutation=useMutation({mutationFn:submit});const [error,setError]=useState('');const requestId=useRef<string|null>(null);const busy=useRef(false);
 const {register,handleSubmit,setValue,formState:{errors}}=useForm<ReviewInput>({resolver:zodResolver(reviewSchema),defaultValues:{name:'',businessName:'',email:'',answer:'',interest,website:''}});
 return <form className="ct-review-form space-y-6" noValidate onSubmit={handleSubmit(async data=>{
   if(busy.current)return;busy.current=true;setError('');
   try{ const result=await mutation.mutateAsync({data:{...data,interest,requestId:requestId.current??=crypto.randomUUID()}});
    if(!result.duplicate){window.__lovableEvents?.track?.('project.contact_form_submitted',{});void capturePostHog('contact_form_submitted','/review',{path:interest});}
    await navigate({to:'/thank-you'});
   }catch(e){setError(e instanceof Error?e.message:'We couldn’t save your request. Please try again.');busy.current=false;}
 })}>
 <fieldset disabled={mutation.isPending} className="space-y-6">
  <div><label htmlFor="review-interest">What are you interested in?</label><select id="review-interest" className="w-full rounded-md border border-input bg-card px-3 py-3 text-card-foreground" value={interest} onChange={e=>{const next=e.target.value as Interest;setValue('interest',next);onInterest(next);}}>{pathKeys.map(path=><option key={path} value={path}>{services[path].label}: {services[path].name}</option>)}<option value="unsure">Help me decide</option></select></div>
  <div><label htmlFor="review-name">Name</label><Input {...register('name')} id="review-name" autoComplete="name" maxLength={100} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name?'error-name':undefined} className="h-12 bg-card"/>{errors.name&&<p id="error-name" role="alert" className="mt-2 text-sm text-destructive">{errors.name.message}</p>}</div>
  <div><label htmlFor="review-email">Email address</label><Input {...register('email')} id="review-email" type="email" autoComplete="email" maxLength={255} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email?'error-email':undefined} className="h-12 bg-card"/>{errors.email&&<p id="error-email" role="alert" className="mt-2 text-sm text-destructive">{errors.email.message}</p>}</div>
  <div><label htmlFor="review-businessName">Company name</label><Input {...register('businessName')} id="review-businessName" autoComplete="organization" maxLength={150} aria-invalid={Boolean(errors.businessName)} aria-describedby={errors.businessName?'error-businessName':undefined} className="h-12 bg-card"/>{errors.businessName&&<p id="error-businessName" role="alert" className="mt-2 text-sm text-destructive">{errors.businessName.message}</p>}</div>
  <div><label htmlFor="review-industry">Industry</label><select id="review-industry" {...register('industry')} defaultValue="" className="w-full rounded-md border border-input bg-card px-3 py-3 text-card-foreground" aria-invalid={Boolean(errors.industry)} aria-describedby={errors.industry?'error-industry':undefined}><option value="" disabled>Select your industry</option>{industryKeys.map(industry=><option key={industry} value={industry}>{industryLabels[industry]}</option>)}</select>{errors.industry&&<p id="error-industry" role="alert" className="mt-2 text-sm text-destructive">{errors.industry.message}</p>}</div>
  <div><label htmlFor="review-employeeCount">Number of employees (optional)</label><Input {...register('employeeCount',{setValueAs:value=>value===''?undefined:Number(value)})} id="review-employeeCount" type="number" inputMode="numeric" min={1} max={100000} aria-invalid={Boolean(errors.employeeCount)} aria-describedby={errors.employeeCount?'error-employeeCount':undefined} className="h-12 bg-card"/>{errors.employeeCount&&<p id="error-employeeCount" role="alert" className="mt-2 text-sm text-destructive">{errors.employeeCount.message}</p>}</div>
  <div><label htmlFor="review-answer">{questions[interest]}</label><Textarea {...register('answer')} id="review-answer" rows={5} maxLength={3000} aria-invalid={Boolean(errors.answer)} aria-describedby={errors.answer?'error-answer':undefined} className="bg-card"/>{errors.answer&&<p id="error-answer" role="alert" className="mt-2 text-sm text-destructive">{errors.answer.message}</p>}</div>
  <input type="hidden" {...register('requestId')} value={requestId.current??'00000000-0000-4000-8000-000000000000'}/>
  <div className="hidden" aria-hidden="true"><input {...register('website')} tabIndex={-1} autoComplete="off"/></div>
  {error&&<p role="alert" className="text-sm text-destructive">{error}</p>}
  <Button type="submit" className="w-full h-12">{mutation.isPending?<><Loader2 className="animate-spin motion-reduce:animate-none"/>Sending…</>:<>Send my note <ArrowRight/></>}</Button>
  <p className="text-sm text-muted-foreground">This sends a note to Grady. It is not a confirmed appointment.</p>
 </fieldset></form>;
}
