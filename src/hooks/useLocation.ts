import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

interface UseLocationResult {
  coords: Coordinates | null;
  loading: boolean;
  error?: string;
  refresh: () => Promise<void>;
}

/**
 * Requests foreground location permission and exposes the current coordinates.
 */
export const useLocation = (): UseLocationResult => {
  const [coords, setCoords] = useState<Coordinates | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();

  const loadLocation = async () => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('A helymeghatározás nincs engedélyezve.');
        setCoords(null);
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      setCoords({ latitude: location.coords.latitude, longitude: location.coords.longitude });
      setError(undefined);
    } catch (err) {
      console.warn('Failed to fetch location', err);
      setError('Nem sikerült lekérni a pozíciót.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLocation();
  }, []);

  return { coords, loading, error, refresh: loadLocation };
};
