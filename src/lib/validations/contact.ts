import { z } from "zod/v4";

export const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().email("Valid email is required"),
  subject: z.enum([
    "general",
    "custom-order",
    "wholesale",
    "care-question",
  ]),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message is too long"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const subjectLabels: Record<ContactFormData["subject"], string> = {
  general: "General Inquiry",
  "custom-order": "Custom Order",
  wholesale: "Wholesale Inquiry",
  "care-question": "Care & Maintenance Question",
};
