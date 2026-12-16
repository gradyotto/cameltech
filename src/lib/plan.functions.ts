import { createServerFn } from "@tanstack/react-start";
import { planRequestSchema } from "./workflow-plan";

// Intentionally public: stores a plan request and emails the plan to the address given.
// Never sends an inquiry alert and never returns stored requests.
export const requestWorkflowPlan = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => planRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const { deliverWorkflowPlan } = await import("./plan.server");
    return deliverWorkflowPlan(data);
  });

// Lets the page hide the email invitation when email cannot send.
export const getPlanEmailAvailable = createServerFn({ method: "GET" }).handler(async () => ({
  available: Boolean(process.env["LOVABLE_API_KEY"]),
}));
