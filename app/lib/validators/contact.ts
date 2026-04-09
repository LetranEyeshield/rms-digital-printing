import { z } from "zod";

export const ContactValidator = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.email("Invalid email address"),
  phone: z.string().optional(),
  message: z.string().min(2, "Message requires at least 2 characters"),
});