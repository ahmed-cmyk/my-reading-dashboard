import { CreateUserDTO } from '@/server/dto/userDto';
import prisma from '../prismaClient';
import { hashPassword } from '../utils/hash';

export interface User {
    id: number;
    name: string;
    email: string;
    passwordHash: string;
}

export const userRepo = {
    async create(data: CreateUserDTO) {
        const passwordHash = await hashPassword(data.password);
        return prisma.user.create({ 
            data: {
                name: data.name,
                email: data.email,
                passwordHash
            }
        })
    },
};