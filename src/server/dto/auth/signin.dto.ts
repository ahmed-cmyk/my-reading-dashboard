import { z } from "zod";

export const SigninSchema = z.object({
    username: z.string().min(5, 'Username must be at least 3 characters'),
    password: z.string().min(8, 'Password must be at 8+ characters'),
});

export type SigninDTO = z.infer<typeof SigninSchema>;