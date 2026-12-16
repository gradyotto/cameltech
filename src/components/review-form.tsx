import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { reviewFormSchema, type DemoKey, type ReviewFormInput } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { currentSource } from "@/lib/lead-source";
import { capturePostHog } from "@/lib/posthog";

const STARTERS: Record<DemoKey, string> = {
  inquiries: "Following up on quote requests and customer emails.",
  invoices: "Entering emailed invoices into our books.",
  reports: "Building our weekly sales report.",
  scheduling: "Filling last-minute openings in our schedule.",
};

const FALLBACK = "We couldn’t send your request. Please check your connection and try again. Your answers are still here.";

export function ReviewForm({ example }: { example: DemoKey | null }) {
  const navigate = useNavigate();
  const submit = useServerFn(submitContact);
  const [error, setError] = useState("");
  // One id per request: a retry or double tap can never save a second lead.
  const requestId = useRef<string | null>(null);
  const busy = useRef(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ReviewFormInput>({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: { name: "", email: "", task: example ? STARTERS[example] : "", website: "" },
  });

  return (
    <form noValidate className="space-y-5 text-left" onSubmit={handleSubmit(async (form) => {
      if (busy.current) return;
      busy.current = true;
      setError("");
      try {
        const result = await submit({ data: {
          ...form, example, source: currentSource(), requestId: (requestId.current ??= crypto.randomUUID()),
        } });
        if (!result.duplicate) {
          window.__lovableEvents?.track?.("project.contact_form_submitted", {});
          void capturePostHog("contact_form_submitted", window.location.pathname);
        }
        await navigate({ to: "/thank-you" });
      } catch (failure) {
        const message = failure instanceof Error ? failure.message : "";
        setError(message && message.length < 160 && !/^[[{]/.test(message) && !/fetch|network/i.test(message) ? message : FALLBACK);
      } finally {
        busy.current = false;
      }
    })}>
      <div className="grid gap-5 sm:grid-cols-2">
        {([
          ["name", "Your name", "text", "name", 100],
          ["email", "Email", "email", "email", 255],
        ] as const).map(([name, label, type, autoComplete, maxLength]) => (
          <div key={name}>
            <label htmlFor={`review-${name}`} className="mb-2 block text-sm font-bold">{label}</label>
            <Input id={`review-${name}`} {...register(name)} type={type} autoComplete={autoComplete} maxLength={maxLength} aria-required="true" aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `review-error-${name}` : undefined} className="h-12 bg-card text-base text-card-foreground" />
            {errors[name] && <p id={`review-error-${name}`} role="alert" className="mt-1 text-sm font-semibold text-destructive">{errors[name]?.message}</p>}
          </div>
        ))}
      </div>
      <div>
        <label htmlFor="review-task" className="mb-2 block text-sm font-bold">What task takes up the most time each week?</label>
        <Textarea id="review-task" {...register("task")} rows={4} maxLength={1000} placeholder="Every Friday I copy orders from three spreadsheets into one report." aria-required="true" aria-invalid={Boolean(errors.task)} aria-describedby={errors.task ? "review-task-help review-error-task" : "review-task-help"} className="bg-card text-base text-card-foreground" />
        {errors.task && <p id="review-error-task" role="alert" className="mt-1 text-sm font-semibold text-destructive">{errors.task.message}</p>}
        <p id="review-task-help" className="mt-2 text-sm text-muted-foreground">Not sure? Write “I’m not sure yet.” Please leave out customer details and sensitive information.</p>
      </div>
      <div className="hidden" aria-hidden="true"><input {...register("website")} tabIndex={-1} autoComplete="off" /></div>
      {error && <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-semibold">{error}</p>}
      <Button type="submit" size="lg" disabled={isSubmitting} className="h-12 w-full text-base font-bold">
        {isSubmitting ? <Loader2 className="animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <Send aria-hidden="true" />}
        {isSubmitting ? "Sending…" : "Request my free review"}
      </Button>
      <p className="text-center text-sm text-muted-foreground">Free, 30 minutes, no account needed. Grady will email you to find a time.</p>
    </form>
  );
}
