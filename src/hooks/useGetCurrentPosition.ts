import { DEFAULT_POSITION } from '@/components/constants';
import { queryOptions, useQuery } from '@tanstack/react-query';

const fetchCurrentPosition = (): Promise<[number, number]> => {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error("Your browser doesn't support geolocation"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => resolve([pos.coords.latitude, pos.coords.longitude]),
      (err) => reject(new Error(err.message || 'Failed to get acces to geolocation')),
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      },
    );
  });
};

export const userPositionOptions = queryOptions({
  queryKey: ['user-position'],
  queryFn: fetchCurrentPosition,
  staleTime: 5 * 60 * 1000,
  gcTime: 10 * 60 * 1000,
  retry: false,
});

export const useCurrentPosition = () => {
  const {
    data: position = DEFAULT_POSITION,
    isLoading,
    error,
    refetch,
  } = useQuery(userPositionOptions);

  return {
    position,
    isLoading,
    error: error ? error.message : null,
    refreshPosition: refetch,
  };
};
