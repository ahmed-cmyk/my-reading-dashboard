import { z } from 'zod';

const envSchema = z.object({
    BETTER_AUTH_SECRET: z.string(),
    BETTER_AUTH_URL: z.url(),
    DATABASE_URL: z.url(),
    NODE_ENV: z.enum(['development', 'production']),
});

// Validate server environment
export const serverEnv = envSchema.parse(process.env);