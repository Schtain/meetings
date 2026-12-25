export const ACTIVITY_TAGS = ['sport', 'music', 'hobby', 'work', 'food', 'other'] as const;
export type ActivityTag = (typeof ACTIVITY_TAGS)[number];

export interface Activity {
  id: string;
  title: string;
  description: string;
  capacity: number | null;
  location: { lat: number; lng: number };
  date: string;
  start_time: string;
  end_time: string | null;
  tag: ActivityTag;
  organizer: { id: string; name: string };
  participants: { id: string; avatar?: string }[];
  created_at: string;
}
export const QURERY_KEYS = {
  ACTIVITIES: 'activities',
} as const;

export interface CreateActivityDto {
  title: string;
  description: string;
  capacity: number | null;
  location: string;
  date: string;
  start_time: string;
  end_time: string | null;
  tag: ActivityTag;
}

export const SUPABASE_TABLES = {
  ACTIVITIES: 'activities',
} as const;
export type SupabaseTable = (typeof SUPABASE_TABLES)[keyof typeof SUPABASE_TABLES];
