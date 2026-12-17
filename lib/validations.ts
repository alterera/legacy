import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email address"),
  phone: z.string().max(20).optional(),
  subject: z.string().max(200).optional(),
  message: z.string().min(1, "Message is required").max(5000),
  formType: z.string().max(100).optional(),
  selectedServices: z.array(z.string()).optional(),
  timeline: z.string().max(100).optional(),
  estimatedBudget: z.number().optional(),
  projectName: z.string().max(200).optional(),
  projectCategory: z.string().max(200).optional(),
});

export const quoteFormSchema = contactFormSchema.extend({
  phone: z.string().min(1, "Phone is required").max(20),
});

export const conversionEventSchema = z.object({
  eventName: z.enum(["Purchase", "Lead", "Contact", "PageView"]),
  eventData: z
    .object({
      value: z.number().optional(),
      currency: z.string().optional(),
      content_name: z.string().optional(),
      content_category: z.string().optional(),
    })
    .optional(),
});
