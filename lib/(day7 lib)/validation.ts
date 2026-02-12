import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters long")
    .max(50, "Name must be less than 50 characters"),

  email: z
    .string()
    .email("Please enter a valid email address"),

  message: z
    .string()
    .min(5, "Message must be at least 5 characters long")
    .max(100, "Message must be less than 100 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
