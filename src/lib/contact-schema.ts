import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  businessName: z.string().trim().min(1, "Please enter your business name.").max(150),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().max(40),
  meetingType: z.enum(["in-person", "video"]),
  message: z.string().trim().min(1, "Please tell us a little about what you need.").max(3000),
  website: z.string().max(0),
});

export type ContactInput = z.infer<typeof contactSchema>;