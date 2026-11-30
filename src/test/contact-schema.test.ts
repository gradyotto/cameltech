import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const input = { name: " Taylor ", businessName: "Valley Workshop", businessType: "Retail", employeeCount: 12, email: "taylor@example.com", phone: "", meetingType: "video", message: "Help with scheduling", website: "" };

describe("Contact submission validation", () => {
  it("accepts an out-of-town video request without an optional phone", () => {
    const result = contactSchema.parse(input);
    expect(result.meetingType).toBe("video");
    expect(result.phone).toBe("");
    expect(result.name).toBe("Taylor");
  });
  it("requires the business type", () => {
    expect(contactSchema.safeParse({ ...input, businessType: "   " }).success).toBe(false);
  });
  it("requires at least one employee", () => {
    expect(contactSchema.safeParse({ ...input, employeeCount: 0 }).success).toBe(false);
  });
  it("requires a whole number of employees", () => {
    expect(contactSchema.safeParse({ ...input, employeeCount: 2.5 }).success).toBe(false);
  });
  it("rejects an empty employee count", () => {
    expect(contactSchema.safeParse({ ...input, employeeCount: Number.NaN }).success).toBe(false);
  });
  it("rejects an invalid reply address", () => {
    expect(contactSchema.safeParse({ ...input, email: "not-an-email" }).success).toBe(false);
  });
  it("rejects empty messages", () => {
    expect(contactSchema.safeParse({ ...input, message: "   " }).success).toBe(false);
  });
  it("rejects filled spam trap fields", () => {
    expect(contactSchema.safeParse({ ...input, website: "spam" }).success).toBe(false);
  });
});