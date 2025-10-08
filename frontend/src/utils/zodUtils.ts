import { ZodError } from 'zod';

export const extractZodMessage = (error: ZodError): string => {
  return error.issues[0]?.message || 'Unknown error';
};