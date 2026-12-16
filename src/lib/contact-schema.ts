import { z } from "zod";

export const DEMO_KEYS = ["inquiries", "invoices", "reports", "scheduling"] as const;
export type DemoKey = (typeof DEMO_KEYS)[number];

const name = z.string().trim().min(1, "Please enter your name.").max(100);
const email = z.string().trim().email("Please enter a valid email address.").max(255);

// The review form: three answers plus the hidden spam trap.
export const reviewFormSchema = z.object({
  name,
  email,
  task: z.string().trim().min(1, "Please describe the task, or write “I’m not sure yet.”").max(1000, "Please keep this to 1,000 characters or fewer."),
  website: z.string().max(0),
});
export type ReviewFormInput = z.infer<typeof reviewFormSchema>;

// What the browser sends: the form plus fixed, non-personal context.
export const reviewSchema = reviewFormSchema.extend({
  example: z.enum(DEMO_KEYS).nullable(),
  source: z.string().max(40),
  requestId: z.string().uuid(),
});
export type ReviewInput = z.infer<typeof reviewSchema>;

// The earlier, longer form. Still accepted so pages open before an update keep working.
export const contactSchema = z.object({
  name,
  businessName: z.string().trim().min(1, "Please enter your business name.").max(150),
  businessType: z.string().trim().min(1, "Please enter your business type.").max(100),
  employeeCount: z.number({ error: "Please enter the number of employees." }).int("Please enter a whole number.").min(1, "Please enter at least 1 employee.").max(100000, "Please enter 100,000 or fewer employees."),
  email,
  phone: z.string().trim().max(40),
  meetingType: z.enum(["in-person", "video"]),
  address: z.string().trim().max(500, "Please enter 500 characters or fewer."),
  message: z.string().trim().min(1, "Please tell us a little about what you need.").max(3000),
  website: z.string().max(0),
}).superRefine((data, context) => {
  if (data.meetingType === "in-person" && !data.address) {
    context.addIssue({
      code: "custom",
      path: ["address"],
      message: "Please enter the address where you'd like to meet.",
    });
  }
});

export type ContactInput = z.infer<typeof contactSchema>;
