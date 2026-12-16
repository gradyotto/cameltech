import { useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Printer, RotateCcw, Send } from "lucide-react";
import { currentSource } from "@/lib/lead-source";
import { requestWorkflowPlan } from "@/lib/plan.functions";
import { capturePostHog } from "@/lib/posthog";
import {
  MARKETING_CONSENT_TEXT, PLAN_ASSUMPTIONS, PLAN_DEFAULTS, PLAN_TESTS, TASK_KEYS, TASK_LABELS,
  estimatePlan, formatDays, formatHours, formatMoney, planRequestSchema, type TaskKey,
} from "@/lib/workflow-plan";

const fields = [
  { key: "people", label: "People doing this task", min: 1, max: 50, step: 1, prefix: "", suffix: "" },
  { key: "hoursPerWeek", label: "Hours per person each week", min: 0, max: 40, step: 0.5, prefix: "", suffix: "" },
  { key: "hourlyCost", label: "Hourly cost per person", min: 1, max: 200, step: 1, prefix: "$", suffix: "" },
  { key: "automatedPercent", label: "Percent of those hours AI could save", min: 0, max: 100, step: 1, prefix: "", suffix: "%" },
] as const;

type Status = "idle" | "sending" | "sent" | "failed";

export function SavingsCalculator({ emailAvailable }: { emailAvailable: boolean }) {
  const [plan, setPlan] = useState(PLAN_DEFAULTS);
  const [email, setEmail] = useState("");
  const [tips, setTips] = useState(false);
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const used = useRef(false);
  const requestId = useRef<string | null>(null);
  const send = useServerFn(requestWorkflowPlan);
  const estimate = estimatePlan(plan);
  const reviewSearch = plan.task === "other" ? {} : { task: plan.task };

  const change = (key: (typeof fields)[number]["key"], raw: string) => {
    const field = fields.find((item) => item.key === key);
    const value = Number(raw);
    if (!field || raw === "" || Number.isNaN(value)) return;
    const stepped = Math.round(Math.min(field.max, Math.max(field.min, value)) / field.step) * field.step;
    setPlan((current) => ({ ...current, [key]: stepped }));
    if (!used.current) {
      used.current = true; // first manual change only; defaults and resets never count
      void capturePostHog("calculator_used", "/");
    }
  };

  async function emailPlan(event: FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    const request = planRequestSchema.safeParse({
      ...plan, email, marketingOptIn: tips, source: currentSource(), website: trap,
      requestId: (requestId.current ??= crypto.randomUUID()),
    });
    if (!request.success) {
      setProblem("Please enter a valid email address.");
      return;
    }
    setProblem("");
    setStatus("sending");
    try {
      const result = await send({ data: request.data });
      if (result.created) void capturePostHog("worksheet_requested", "/");
      if (result.status === "sent") {
        requestId.current = null;
        setStatus("sent");
      } else {
        void capturePostHog("worksheet_delivery_failed", "/");
        setStatus("failed");
      }
    } catch (failure) {
      const message = failure instanceof Error ? failure.message : "";
      setProblem(/recently/.test(message) ? message : "");
      setStatus("failed");
    }
  }

  return (
    <section id="savings" className="ct-wrap ct-grid ct-calc">
      <div>
        <small>Time savings calculator</small>
        <h2>What could you do with that time back?</h2>
        <label className="ct-field">
          <span className="ct-row">Which task?</span>
          <select value={plan.task} onChange={(e) => setPlan({ ...plan, task: e.target.value as TaskKey })}>
            {TASK_KEYS.map((key) => <option key={key} value={key}>{TASK_LABELS[key]}</option>)}
          </select>
        </label>
        {fields.map(({ key, label, min, max, step, prefix, suffix }) => (
          <div className="ct-field" key={key}>
            <span className="ct-row">
              <label htmlFor={`calc-${key}`}>{label}</label>
              <span className="ct-num">
                {prefix && <b aria-hidden="true">{prefix}</b>}
                <input id={`calc-${key}`} type="number" inputMode="decimal" min={min} max={max} step={step} value={plan[key]} onChange={(e) => change(key, e.target.value)} />
                {suffix && <b aria-hidden="true">{suffix}</b>}
              </span>
            </span>
            <input type="range" aria-label={`${label} slider`} min={min} max={max} step={step} value={plan[key]} onChange={(e) => change(key, e.target.value)} />
            {key === "automatedPercent" && <span className="ct-hint">This share is your own assumption. Try a low and a high guess.</span>}
          </div>
        ))}
        <button type="button" onClick={() => setPlan({ ...PLAN_DEFAULTS, task: plan.task })}>
          <RotateCcw size={15} /> Reset estimates
        </button>
      </div>
      <div>
        <div className="ct-result">
          <small>Estimated annual impact</small>
          <div aria-live="polite">
            <h2>{formatHours(estimate.hours)} hours recovered</h2>
            <p>
              About {formatDays(estimate.days)} eight-hour workdays, worth roughly{" "}
              <strong>{formatMoney(estimate.laborValue)}</strong> in staff time.
            </p>
          </div>
          <p>
            Based on 52 weeks. This is the value of time freed up. Before deciding, weigh it against
            setup, software and review time.
          </p>
          <Link to="/review" search={reviewSearch} onClick={() => void capturePostHog("review_cta_clicked", "/", { placement: "calculator" })}>
            Review this with Grady <ArrowRight size={18} />
          </Link>
        </div>
        <div className="ct-take">
          <h3>Take your plan with you</h3>
          <p>Your numbers, the assumptions and a three-step test you can run on your own.</p>
          <button type="button" className="ct-ghost" onClick={() => window.print()}>
            <Printer size={16} /> Print my plan
          </button>
          {emailAvailable && (
            <form onSubmit={emailPlan} noValidate>
              <label htmlFor="plan-email">Email me my workflow plan</label>
              <div className="ct-inline">
                <input id="plan-email" type="email" autoComplete="email" maxLength={255} placeholder="you@yourbusiness.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(problem)} aria-describedby="plan-status" />
                <button type="submit" className="ct-ghost" disabled={status === "sending"}>
                  <Send size={15} /> {status === "sending" ? "Sending…" : status === "failed" ? "Try again" : "Email my plan"}
                </button>
              </div>
              <label className="ct-check">
                <input type="checkbox" checked={tips} onChange={(e) => setTips(e.target.checked)} />
                {MARKETING_CONSENT_TEXT}
              </label>
              <input className="ct-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
              <p id="plan-status" role="status" className="ct-status">
                {problem
                  || (status === "sent" && <>Your plan is on its way to {email}. Ready to talk it through? <Link to="/review" search={reviewSearch}>Request a free review</Link></>)
                  || (status === "failed" && "We couldn’t send the email. Print your plan now, or try again.")}
              </p>
            </form>
          )}
        </div>
      </div>
      <div className="ct-plan">
        <h2>Your CamelTech workflow plan</h2>
        <p><strong>Task:</strong> {TASK_LABELS[plan.task]}</p>
        <p>
          <strong>Your numbers:</strong> {plan.people} people · {plan.hoursPerWeek} hours each per week ·{" "}
          {formatMoney(plan.hourlyCost)} per hour · {plan.automatedPercent}% of those hours saved
        </p>
        <p>
          <strong>Estimate for one year:</strong> {formatHours(estimate.hours)} hours recovered, about{" "}
          {formatDays(estimate.days)} eight-hour workdays, worth roughly {formatMoney(estimate.laborValue)} in staff time.
        </p>
        <h3>Assumptions</h3>
        <ul>{PLAN_ASSUMPTIONS.map((line) => <li key={line}>{line}</li>)}</ul>
        <h3>A three-step test</h3>
        <ol>{PLAN_TESTS[plan.task].map((line) => <li key={line}>{line}</li>)}</ol>
        <p>Review this with Grady: cameltech.ai/review</p>
      </div>
    </section>
  );
}
