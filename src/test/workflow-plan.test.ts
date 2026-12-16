import { describe, expect, it } from "vitest";
import { sourceFromCode, normalizeSource } from "@/lib/lead-source";
import { PLAN_DEFAULTS, estimatePlan, formatDays, formatHours, formatMoney, planInputSchema, planRequestSchema } from "@/lib/workflow-plan";

describe("Time savings estimate", () => {
  it("gives 546 hours, 68.25 days and $16,380 for the defaults", () => {
    const result = estimatePlan(PLAN_DEFAULTS);
    expect(result.hours).toBe(546);
    expect(result.days).toBe(68.25);
    expect(result.laborValue).toBe(16380);
    expect(formatHours(result.hours)).toBe("546");
    expect(formatDays(result.days)).toBe("68.3");
    expect(formatMoney(result.laborValue)).toBe("$16,380");
  });
  it("gives zero for zero hours or zero share saved", () => {
    expect(estimatePlan({ ...PLAN_DEFAULTS, hoursPerWeek: 0 })).toEqual({ hours: 0, days: 0, laborValue: 0 });
    expect(estimatePlan({ ...PLAN_DEFAULTS, automatedPercent: 0 })).toEqual({ hours: 0, days: 0, laborValue: 0 });
  });
  it("multiplies unrounded hours by the hourly cost", () => {
    expect(estimatePlan({ people: 1, hoursPerWeek: 0.5, hourlyCost: 33, automatedPercent: 33 }).laborValue).toBeCloseTo(283.14, 2);
  });
  it("rejects numbers outside the slider ranges", () => {
    expect(planInputSchema.safeParse({ ...PLAN_DEFAULTS, people: 51 }).success).toBe(false);
    expect(planInputSchema.safeParse({ ...PLAN_DEFAULTS, hoursPerWeek: 41 }).success).toBe(false);
    expect(planInputSchema.safeParse({ ...PLAN_DEFAULTS, hourlyCost: 0 }).success).toBe(false);
    expect(planInputSchema.safeParse({ ...PLAN_DEFAULTS, automatedPercent: 101 }).success).toBe(false);
  });
  it("requires only an email to send the plan, with tips off unless chosen", () => {
    const request = { ...PLAN_DEFAULTS, email: "sam@example.com", marketingOptIn: false, source: "unknown", requestId: "7b0f0a52-6a3c-4f0e-9a51-2f1f6c0f3d11", website: "" };
    expect(planRequestSchema.safeParse(request).success).toBe(true);
    expect(planRequestSchema.safeParse({ ...request, email: "nope" }).success).toBe(false);
  });
});

describe("Lead source", () => {
  it("maps known campaign codes and treats everything else as unknown", () => {
    expect(sourceFromCode("li")).toBe("linkedin");
    expect(sourceFromCode("ref")).toBe("referral");
    expect(sourceFromCode("sam@example.com")).toBe("unknown");
    expect(sourceFromCode(null)).toBe("unknown");
    expect(normalizeSource("linkedin")).toBe("linkedin");
    expect(normalizeSource("constructor")).toBe("unknown");
  });
});
