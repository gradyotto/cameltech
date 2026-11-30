import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send, MapPin, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const submit = useServerFn(submitContact);
  const { register, handleSubmit, watch, setValue, clearErrors, formState: { errors, isSubmitting } } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", businessName: "", businessType: "", email: "", phone: "", meetingType: "in-person", address: "", message: "", website: "" },
  });
  const meetingType = watch("meetingType");

  if (sent) return (
    <div role="status" className="mx-auto mt-10 max-w-xl py-10 text-center">
      <CheckCircle2 className="mx-auto size-10" aria-hidden="true" />
      <h3 className="mt-4 text-2xl font-semibold">Thanks for reaching out!</h3>
      <p className="mt-3">Your message has been received. We look forward to talking with you.</p>
    </div>
  );

  return (
    <form className="mx-auto mt-10 max-w-xl space-y-5 text-left" onSubmit={handleSubmit(async (data) => {
      setError("");
      try {
        await submit({ data });
        setSent(true);
      } catch (failure) {
        setError(failure instanceof Error ? failure.message : "We couldn't save your message. Please try again.");
      }
    })}>
      <fieldset disabled={isSubmitting} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {([
            ["name", "Name", "text", "name", 100],
            ["businessName", "Business name", "text", "organization", 150],
            ["email", "Email address", "email", "email", 255],
            ["phone", "Phone number (optional)", "tel", "tel", 40],
          ] as const).map(([name, label, type, autoComplete, maxLength]) => (
            <div key={name}>
              <label htmlFor={`contact-${name}`} className="mb-2 block text-sm font-bold">{label}</label>
              <Input id={`contact-${name}`} {...register(name)} type={type} autoComplete={autoComplete} maxLength={maxLength} required={name !== "phone"} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `error-${name}` : undefined} className="h-11 bg-card text-card-foreground" />
              {errors[name] && <p id={`error-${name}`} role="alert" className="mt-1 text-sm">{errors[name]?.message}</p>}
            </div>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-businessType" className="mb-2 block text-sm font-bold">Business type</label>
            <Input id="contact-businessType" {...register("businessType")} type="text" autoComplete="organization-title" maxLength={100} required placeholder="Retail, restaurant, landscaping…" aria-invalid={Boolean(errors.businessType)} aria-describedby={errors.businessType ? "error-businessType" : undefined} className="h-11 bg-card text-card-foreground" />
            {errors.businessType && <p id="error-businessType" role="alert" className="mt-1 text-sm">{errors.businessType.message}</p>}
          </div>
          <div>
            <label htmlFor="contact-employeeCount" className="mb-2 block text-sm font-bold">Number of employees</label>
            <Input id="contact-employeeCount" {...register("employeeCount", { valueAsNumber: true })} type="number" inputMode="numeric" min={1} max={100000} step={1} required placeholder="e.g. 12" aria-invalid={Boolean(errors.employeeCount)} aria-describedby={errors.employeeCount ? "error-employeeCount" : undefined} className="h-11 bg-card text-card-foreground" />
            {errors.employeeCount && <p id="error-employeeCount" role="alert" className="mt-1 text-sm">{errors.employeeCount.message}</p>}
          </div>
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-bold">How would you like to meet?</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {([
              ["in-person", "In person", MapPin],
              ["video", "Video call", Video],
            ] as const).map(([value, label, Icon]) => {
              const selected = meetingType === value;
              return (
                <button key={value} type="button" aria-pressed={selected} onClick={() => {
                  setValue("meetingType", value);
                  clearErrors("address");
                  if (value === "video") setValue("address", "");
                }} className={`flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-md border-2 px-4 text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${selected ? "border-primary-foreground bg-card text-card-foreground shadow-lg ring-2 ring-primary-foreground/60 hover:bg-card/90" : "border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"}`}>
                  <Icon className="size-4 shrink-0" /> {label}
                  {selected && <span className="ml-auto inline-flex items-center gap-1 text-xs font-black uppercase tracking-wide"><CheckCircle2 className="size-4" />Selected</span>}
                </button>
              );
            })}
          </div>
        </fieldset>
        {meetingType === "in-person" && (
          <div>
            <label htmlFor="contact-address" className="mb-2 block text-sm font-bold">Where would you like to meet?</label>
            <Input id="contact-address" {...register("address")} type="text" autoComplete="street-address" maxLength={500} required placeholder="Business or meeting address" aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? "error-address" : undefined} className="h-11 bg-card text-card-foreground" />
            {errors.address && <p id="error-address" role="alert" className="mt-1 text-sm">{errors.address.message}</p>}
          </div>
        )}
        <div>
          <label htmlFor="contact-message" className="mb-2 block text-sm font-bold">What would you like help with?</label>
          <Textarea id="contact-message" {...register("message")} required maxLength={3000} rows={5} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "error-message" : undefined} className="bg-card text-card-foreground" />
          {errors.message && <p id="error-message" role="alert" className="mt-1 text-sm">{errors.message.message}</p>}
        </div>
        <div className="hidden" aria-hidden="true"><input {...register("website")} tabIndex={-1} autoComplete="off" /></div>
        {error && <p role="alert" className="text-sm font-semibold">{error}</p>}
        <Button type="submit" variant="secondary" className="h-12 w-full font-bold">{isSubmitting ? <Loader2 className="animate-spin motion-reduce:animate-none" /> : <Send />}{isSubmitting ? "Sending…" : "Send message"}</Button>
      </fieldset>
    </form>
  );
}