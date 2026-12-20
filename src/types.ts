export const ACTIVITY_TAGS = ['sport', 'music', 'hobby', 'work', 'food', 'other'] as const;
export type ActivityTag = (typeof ACTIVITY_TAGS)[number];

export interface Activity {
  id: string;
  title: string;
  description: string;
  capacity?: number;
  participants: number;
  organizer: string;
  location: string;
  date: string;
  start_time: string;
  end_time?: string;
  duration?: string;
  tag: ActivityTag;
}

export const QURERY_KEYS = {
  ACTIVITIES: 'activities',
} as const;

export type CreateActivityDto = Omit<Activity, 'id' | 'organizer' | 'participants'>;

export const SUPABASE_TABLES = {
  ACTIVITIES: 'activities',
} as const;
export type SupabaseTable = (typeof SUPABASE_TABLES)[keyof typeof SUPABASE_TABLES];
