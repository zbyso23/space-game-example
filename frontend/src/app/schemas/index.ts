import { z } from 'zod';

export const nameSchema = z.object({
  name: z
    .string()
    .regex(/^\p{L}+$/u, 'Enter valid name'),
});

// Zod3 schema example
export const amountSchema = z.object({
  amount: z
    .union([z.string(), z.number()])
    .refine((val) => {
      const str = String(val);
      // ✅ pouze celé kladné číslo (bez +, -, ., , apod.)
      return /^\d+$/.test(str);
    }, { message: 'Must be a positive integer' })
    .transform((val) => Number(val))
    .refine((n) => n > 0, { message: 'Must be greater than zero' })
});

// Zod4 schema example
export const createAmountSchema = (maxAmount: number) => z.object({
  amount: z.coerce
    .number()
    .int('Value must be integer')
    .positive('Value must be positive number')
    .lte(maxAmount, `Enter valid amount, max. ${maxAmount}`)
});