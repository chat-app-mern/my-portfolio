import { z } from 'zod';

const NAME_PATTERN = /^[a-zA-Z\s'-]+$/;
const DANGEROUS_SQL_PATTERN =
    /(\b(UNION\s+SELECT|SELECT\s+\*\s+FROM|INSERT\s+INTO|UPDATE\s+\w+\s+SET|DELETE\s+FROM|DROP\s+(TABLE|DATABASE)|ALTER\s+TABLE|EXEC(\s|\()+|EXECUTE(\s|\()+)\b|--|\/\*|\*\/)/i;
const XSS_PATTERN =
    /(<script\b|<iframe\b|javascript:|onerror\s*=|onload\s*=|<img\b|<object\b|<embed\b|<[^>]+>)/i;

const isSafeInput = (value) =>
    !DANGEROUS_SQL_PATTERN.test(value) && !XSS_PATTERN.test(value);

export const contactFormSchema = z.object({
    name: z
        .string({ required_error: 'Please enter your name' })
        .trim()
        .min(1, 'Please enter your name')
        .min(2, 'Name must be at least 2 characters long')
        .max(50, 'Name must be under 50 characters')
        .regex(
            NAME_PATTERN,
            'Please use only letters, spaces, hyphens, and apostrophes in your name',
        )
        .refine(isSafeInput, {
            message:
                'Your name contains disallowed characters or HTML tags. Please remove them',
        }),

    email: z
        .string({ required_error: 'Please enter your email address' })
        .trim()
        .min(1, 'Please enter your email address')
        .email(
            "This doesn't look like a valid email address. Please check and try again",
        )
        .max(100, 'Email address must be under 100 characters')
        .refine(isSafeInput, {
            message: 'Email contains characters that are not allowed',
        })
        .toLowerCase(),

    subject: z
        .string({ required_error: 'Please enter a subject' })
        .trim()
        .min(1, 'Please enter a subject')
        .min(
            5,
            'Subject must be at least 5 characters so we understand your inquiry',
        )
        .max(100, 'Subject must be under 100 characters')
        .refine(isSafeInput, {
            message:
                'Subject contains disallowed characters or HTML tags. Please remove them',
        }),

    message: z
        .string({ required_error: 'Please enter your message' })
        .trim()
        .min(1, 'Please enter your message')
        .min(
            20,
            'Please provide a bit more detail (at least 20 characters)',
        )
        .max(1000, 'Your message must be under 1000 characters')
        .refine(isSafeInput, {
            message:
                'Your message contains disallowed script or HTML tags. Please remove them',
        }),
});

export const contactFormServerSchema = contactFormSchema.extend({
    name: z
        .string({ required_error: 'Please enter your name' })
        .trim()
        .min(2, 'Name must be at least 2 characters long')
        .max(50, 'Name must be under 50 characters')
        .regex(
            NAME_PATTERN,
            'Please use only letters, spaces, hyphens, and apostrophes in your name',
        )
        .refine((val) => !/\s{3,}/.test(val) && isSafeInput(val), {
            message: 'Please enter a valid name without excessive spaces',
        }),
});
