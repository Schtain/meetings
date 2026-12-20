import { SUPABASE_TABLES, type CreateActivityDto } from '@/types';
import { supabase } from '@/lib/utils/supabase';

export const getAllActivities = async () => {
  const { data, error } = await supabase.from(SUPABASE_TABLES.ACTIVITIES).select('*');
  if (error) throw new Error(error.message);
  return data;
};

export const getMyActivities = async (userId: string) => {
  const { data, error } = await supabase
    .from(SUPABASE_TABLES.ACTIVITIES)
    .select('*')
    .eq('organizer', userId);
  if (error) throw new Error(error.message);
  return data;
};

export const createActivity = async (activityData: CreateActivityDto) => {
  const { data, error } = await supabase
    .from(SUPABASE_TABLES.ACTIVITIES)
    .insert(activityData)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
};

export const updateActivity = async (id: string, newData: Partial<CreateActivityDto>) => {
  const { data, error } = await supabase
    .from(SUPABASE_TABLES.ACTIVITIES)
    .update(newData)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
};

export const deleteActivity = async (id: string) => {
  const { data, error } = await supabase.from(SUPABASE_TABLES.ACTIVITIES).delete().eq('id', id);
  if (error) throw new Error(error.message);
  return data;
};
