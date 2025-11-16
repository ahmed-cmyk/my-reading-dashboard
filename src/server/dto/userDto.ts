import { z } from 'zod';

export const CreateUserSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.email('Invalid email'),
    password: z
        .string()
        .min(6, { message: 'Password must be at least 6 characters' })
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
            message: 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
        }),
});

export type CreateUserDTO = z.infer<typeof CreateUserSchema>;

export interface UserResponseDTO {
    id: number;
    name: string;
    email: string;
}