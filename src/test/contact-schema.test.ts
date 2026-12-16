import { describe, expect, it } from "vitest";
import { contactSchema, reviewFormSchema, reviewSchema } from "@/lib/contact-schema";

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

const review = { name: " Sam ", email: "sam@example.com", task: "Every Friday I copy orders from three spreadsheets into one report.", website: "" };

describe("Review request validation", () => {
  it("needs only a name, an email and a task", () => {
    expect(reviewFormSchema.parse(review).name).toBe("Sam");
  });
  it("accepts “I’m not sure yet” as the task", () => {
    expect(reviewFormSchema.safeParse({ ...review, task: "I’m not sure yet" }).success).toBe(true);
  });
  it("rejects a missing name, an invalid email and an empty task", () => {
    expect(reviewFormSchema.safeParse({ ...review, name: " " }).success).toBe(false);
    expect(reviewFormSchema.safeParse({ ...review, email: "nope" }).success).toBe(false);
    expect(reviewFormSchema.safeParse({ ...review, task: "  " }).success).toBe(false);
  });
  it("rejects filled spam trap fields", () => {
    expect(reviewFormSchema.safeParse({ ...review, website: "spam" }).success).toBe(false);
  });
  it("accepts only the four fixed examples as the preselected task", () => {
    const sent = { ...review, source: "unknown", requestId: "7b0f0a52-6a3c-4f0e-9a51-2f1f6c0f3d11" };
    expect(reviewSchema.safeParse({ ...sent, example: "invoices" }).success).toBe(true);
    expect(reviewSchema.safeParse({ ...sent, example: null }).success).toBe(true);
    expect(reviewSchema.safeParse({ ...sent, example: "anything" }).success).toBe(false);
  });
});
