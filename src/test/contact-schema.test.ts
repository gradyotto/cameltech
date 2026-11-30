import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const input = { name: " Taylor ", businessName: "Valley Workshop", businessType: "Retail", employeeCount: 12, email: "taylor@example.com", phone: "", meetingType: "video", address: "", message: "Help with scheduling", website: "" };

describe("Contact submission validation", () => {
  it("accepts an out-of-town video request without an address or optional phone", () => {
    const result = contactSchema.parse(input);
    expect(result.meetingType).toBe("video");
    expect(result.address).toBe("");
    expect(result.phone).toBe("");
    expect(result.name).toBe("Taylor");
  });
  it("requires an address for an in-person meeting", () => {
    expect(contactSchema.safeParse({ ...input, meetingType: "in-person", address: "   " }).success).toBe(false);
  });
  it("accepts and trims an in-person meeting address", () => {
    const result = contactSchema.parse({ ...input, meetingType: "in-person", address: " 123 Camelback Rd, Phoenix, AZ 85012 " });
    expect(result.address).toBe("123 Camelback Rd, Phoenix, AZ 85012");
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