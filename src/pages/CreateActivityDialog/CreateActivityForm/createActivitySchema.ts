import { ACTIVITY_TAGS } from '@/types';
import { z } from 'zod';

export const createActivitySchema = z
  .object({
    title: z.string().trim().min(1, 'Enter title'),

    description: z.string().trim().min(1, 'Enter description'),

    capacity: z.string().refine((val) => val === '' || (/^\d+$/.test(val) && Number(val) > 0), {
      message: 'Choose number > 0',
    }),

    location: z
      .object({
        lat: z.number(),
        lng: z.number(),
      })
      .nullable()
      .superRefine((value, ctx) => {
        if (value === null) {
          ctx.addIssue({
            code: 'custom',
            message: 'Select a location on the map',
          });
        }
      }),
    date: z.string().min(1, 'Choose date'),

    start_time: z.string().min(1, 'Choose start time'),

    end_time: z.string(),

    tag: z.enum(ACTIVITY_TAGS),
  })
  .refine(
    (data) => {
      if (!data.end_time) return true;

      return data.start_time < data.end_time;
    },
    {
      message: 'End time should be later than start',
      path: ['end_time'],
    },
  );

export type CreateActivityFormType = z.infer<typeof createActivitySchema>;
