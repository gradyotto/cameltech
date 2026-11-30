import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const input = { name: " Taylor ", businessName: "Valley Workshop", email: "taylor@example.com", phone: "", meetingType: "video", message: "Help with scheduling", website: "" };

describe("Contact submission validation", () => {
  it("accepts an out-of-town video request without an optional phone", () => {
    const result = contactSchema.parse(input);
    expect(result.meetingType).toBe("video");
    expect(result.phone).toBe("");
    expect(result.name).toBe("Taylor");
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