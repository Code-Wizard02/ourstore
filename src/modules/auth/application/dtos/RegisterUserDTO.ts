import { z } from 'zod';
import { UserSchema } from '../../domain/entities/User';

const baseRegisterSchema = UserSchema.omit({
    id: true,
    isActive: true,
    createdAt: true,
    updatedAt: true,
    profilePicture: true,
});

export const registerUserSchema = baseRegisterSchema.extend({
    password: z.string()
        .min(8, 'Password must be at least 8 characters long')
        .regex(/[A-Z]/, 'Must include at least one uppercase letter')
        .regex(/[0-9]/, 'Must include at least one number'),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

export type RegisterUserDTO = z.infer<typeof registerUserSchema>;