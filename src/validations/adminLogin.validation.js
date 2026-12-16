import { z } from 'zod';

export const adminLoginSchema = z.object({
    username: z
        .string({ required_error: 'Please enter your username' })
        .trim()
        .min(1, 'Please enter your username')
        .min(2, 'Username must be at least 2 characters long')
        .max(50, 'Username must be under 50 characters'),

    password: z
        .string({ required_error: 'Please enter your password' })
        .min(1, 'Please enter your password')
        .min(4, 'Password must be at least 4 characters long')
        .max(100, 'Password must be under 100 characters'),
});
