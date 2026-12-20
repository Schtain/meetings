import { ACTIVITY_TAGS } from '@/types';
import { z } from 'zod';

export const createActivitySchema = z
  .object({
    title: z.string().nonempty(),
    description: z.string().nonempty(),
    capacity: z
      .string()
      .optional()
      .transform((capacity) => (capacity ? Number(capacity) : undefined))
      .pipe(z.number().int().positive().optional()),
    location: z.string().nonempty(),
    date: z.string().nonempty(),
    start_time: z.string().nonempty(),
    end_time: z
      .string()
      .optional()
      .transform((val) => (val === '' ? undefined : val)),
    duration: z
      .string()
      .optional()
      .transform((val) => (val === '' ? undefined : val)),
    tag: z.enum(ACTIVITY_TAGS),
  })
  .refine(
    (data) => {
      if (!data.end_time) return true;
      return !data.end_time || data.start_time < data.end_time;
    },
    {
      message: 'End date must me later than start',
      path: ['end_time'],
    },
  );

export type CreateActivitySchemaType = z.infer<typeof createActivitySchema>;
