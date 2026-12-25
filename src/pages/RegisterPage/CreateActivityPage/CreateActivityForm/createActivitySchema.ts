import { ACTIVITY_TAGS } from '@/types';
import { z } from 'zod';

export const createActivitySchema = z
  .object({
    title: z.string().min(1, 'Введите название'),
    description: z.string().min(1, 'Введите описание'),
    capacity: z.string().refine((val) => val === '' || (/^\d+$/.test(val) && Number(val) > 0), {
      message: 'Choose number > 0',
    }),
    location: z.object({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
    }),
    date: z.string().min(1, 'Choose date'),
    start_time: z.string().min(1, 'Choose start time'),
    end_time: z.string(),
    duration: z.string(),
    tag: z.enum(ACTIVITY_TAGS),
  })
  .refine(
    (data) => {
      if (!data.end_time) return true;
      return data.start_time < data.end_time;
    },
    {
      message: 'Время окончания должно быть позже начала',
      path: ['end_time'],
    },
  );

export type CreateActivityFormType = z.infer<typeof createActivitySchema>;
