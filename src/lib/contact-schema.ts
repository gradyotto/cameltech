import { z } from "zod";
import { industryKeys } from "./services";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  businessName: z.string().trim().min(1, "Please enter your business name.").max(150),
  businessType: z.string().trim().min(1, "Please enter your business type.").max(100),
  employeeCount: z.number({ error: "Please enter the number of employees." }).int("Please enter a whole number.").min(1, "Please enter at least 1 employee.").max(100000, "Please enter 100,000 or fewer employees."),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().max(40),
  meetingType: z.enum(["in-person", "video"]),
  address: z.string().trim().max(500),
  message: z.string().trim().min(1, "Please tell us a little about what you need.").max(3000),
  website: z.string().max(0),
}).superRefine((data, context) => {
  if (data.meetingType === "in-person" && !data.address) {
    context.addIssue({ code: "custom", path: ["address"], message: "Please enter the address where you'd like to meet." });
  }
});

export type ContactInput = z.infer<typeof contactSchema>;

export const reviewSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  businessName: z.string().trim().min(1, "Please enter your company name.").max(150),
  employeeCount: z.number({ error: "Please enter a whole number of employees." }).int("Please enter a whole number.").min(1, "Please enter at least 1 employee.").max(100000, "Please enter 100,000 or fewer employees.").optional(),
  industry: z.enum(industryKeys, { error: "Please choose your industry." }),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  interest: z.enum(['curious', 'daily', 'all-in', 'unsure']),
  answer: z.string().trim().min(1, "Please tell us a little about your goal.").max(3000),
  requestId: z.uuid(),
  website: z.string().max(0),
});
export type ReviewInput = z.infer<typeof reviewSchema>;
