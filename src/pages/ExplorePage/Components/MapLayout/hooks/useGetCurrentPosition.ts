import { DEFAULT_POSITION } from '@/components/constants';
import { useEffect, useState } from 'react';

interface useCurrentPositionReturnType {
  position: [number, number];
  isLoading: boolean;
  error: string | null;
}

export const useCurrentPosition = (): useCurrentPositionReturnType => {
  const [position, setPosition] = useState<[number, number]>(DEFAULT_POSITION);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setError('Геолокация не поддерживается вашим браузером');
      setIsLoading(false);
      return;
    }
    let isMounted = true;
    const options = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    };

    const onSuccess = (pos: GeolocationPosition) => {
      if (!isMounted) return;
      setPosition([pos.coords.latitude, pos.coords.longitude]);
      setIsLoading(false);
    };

    const onError = (err: GeolocationPositionError) => {
      if (!isMounted) return;
      setError(err.message);
      setIsLoading(false);
    };

    try {
      navigator.geolocation.getCurrentPosition(onSuccess, onError, options);
    } catch (err) {
      if (!isMounted) return;
      setError(err instanceof Error ? err.message : 'Ошибка доступа к геолокации');
      setIsLoading(false);
    }
    return () => {
      isMounted = false;
    };
  }, []);

  return {
    position: position,
    isLoading: isLoading,
    error: error,
  };
};
