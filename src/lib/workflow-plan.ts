import { z } from "zod";
import { DEMO_KEYS } from "./contact-schema";

export const TASK_KEYS = [...DEMO_KEYS, "other"] as const;
export type TaskKey = (typeof TASK_KEYS)[number];

export const TASK_LABELS: Record<TaskKey, string> = {
  inquiries: "Following up on inquiries",
  invoices: "Entering invoices",
  reports: "Building weekly reports",
  scheduling: "Filling schedule openings",
  other: "Another task",
};

export const PLAN_DEFAULTS = { task: "inquiries" as TaskKey, people: 3, hoursPerWeek: 5, hourlyCost: 30, automatedPercent: 70 };

export const planInputSchema = z.object({
  task: z.enum(TASK_KEYS),
  people: z.number().int().min(1).max(50),
  hoursPerWeek: z.number().min(0).max(40).multipleOf(0.5),
  hourlyCost: z.number().int().min(1).max(200),
  automatedPercent: z.number().int().min(0).max(100),
});
export type PlanInput = z.infer<typeof planInputSchema>;

export const planRequestSchema = planInputSchema.extend({
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  marketingOptIn: z.boolean(),
  source: z.string().max(40),
  requestId: z.string().uuid(),
  website: z.string().max(0),
});
export type PlanRequest = z.infer<typeof planRequestSchema>;

// people × weekly hours each × 52 × automated share; value uses unrounded hours.
export function estimatePlan(input: Pick<PlanInput, "people" | "hoursPerWeek" | "hourlyCost" | "automatedPercent">) {
  const hours = (input.people * input.hoursPerWeek * 52 * input.automatedPercent) / 100;
  return { hours, days: hours / 8, laborValue: hours * input.hourlyCost };
}

export const formatHours = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: 1 });
export const formatDays = (value: number) => value.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const formatMoney = (value: number) => "$" + value.toLocaleString("en-US", { maximumFractionDigits: 0 });

export const PLAN_TESTS: Record<TaskKey, readonly [string, string, string]> = {
  inquiries: [
    "Count quote requests for one week and time five replies.",
    "Draft replies for five sample requests without sending them.",
    "Compare review time with your baseline and check for missing details.",
  ],
  invoices: [
    "Pick ten recent emailed invoices and time how long entering them takes today.",
    "Pull the details from those ten without changing your books.",
    "Check each extracted total against the original bill and note any duplicates.",
  ],
  reports: [
    "Time how long this week’s report takes to build by hand.",
    "Build the same summary from the same exports.",
    "Reconcile every total to the source before relying on it.",
  ],
  scheduling: [
    "Count one week of cancellations and time how long each opening takes to fill.",
    "Draft messages for five sample openings without sending them.",
    "Check each suggestion against real availability and look for duplicate bookings.",
  ],
  other: [
    "Write down what triggers the task.",
    "Mark the step that repeats the same way every time.",
    "Name who approves the result before it goes anywhere.",
  ],
};

export const PLAN_ASSUMPTIONS = [
  "Based on 52 weeks a year.",
  "The share of hours saved is your own assumption, not a promise.",
  "Labor value is the cost of the time freed up. Weigh it against setup, software and review time before deciding.",
] as const;

export const MARKETING_CONSENT_TEXT = "Also send me occasional workflow tips from CamelTech.";
