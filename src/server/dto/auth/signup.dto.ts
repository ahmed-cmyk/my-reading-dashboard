import { z } from "zod";

export const SignupSchema = z.object({
  name: z.string().min(1),
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(8),
});

export type SignupDTO = z.infer<typeof SignupSchema>;