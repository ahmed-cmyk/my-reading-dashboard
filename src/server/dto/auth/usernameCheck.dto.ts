import { z } from "zod";

export const usernameCheckSchema = z.object({
    username: z.string().min(5, 'Username must be at least 3 characters'),
});

export type usernameCheckDTO = z.infer<typeof usernameCheckSchema>;