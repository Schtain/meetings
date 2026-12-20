import {
  createActivity,
  deleteActivity,
  getAllActivities,
  getMyActivities,
  updateActivity,
} from '@/api/activityService';
import type { CreateActivityDto } from '@/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export const useAllActivities = () => {
  return useQuery({
    queryKey: ['activities'],
    queryFn: getAllActivities,
  });
};

export const useMyActivities = (userId?: string) => {
  return useQuery({
    queryKey: ['activities', 'my', userId],
    queryFn: () => getMyActivities(userId!),
    enabled: !!userId,
  });
};

export const useCreateNewActivity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createActivity,
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ['activities'] });
    },
  });
};

type UpdateActivityVariables = {
  id: string;
  newData: Partial<CreateActivityDto>;
};

export const useUpdateMyActivity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, newData }: UpdateActivityVariables) => updateActivity(id, newData),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ['activities'] });
    },
  });
};

export const useDeleteMyActivity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteActivity,
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ['activities'] });
    },
  });
};
