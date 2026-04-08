import { z } from "zod";

export const ContactValidator = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.email(),
  phone: z.string().optional(),
  message: z.string(),
});