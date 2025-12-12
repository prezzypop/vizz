/**
 * @Hook @LocationTracking
 * Custom hook for location tracking
 */

import { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import { GeoLocation } from '../models/Route';
import { useAppStore } from '../stores/appStore';

interface LocationTrackingOptions {
  highAccuracy?: boolean;
  updateInterval?: number;
}

export function useLocationTracking(options?: LocationTrackingOptions) {
  const [location, setLocation] = useState<GeoLocation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const { settings } = useAppStore();

  useEffect(() => {
    let subscriber: Location.LocationSubscription | null = null;

    const startTracking = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setError('Location permission denied');
          return;
        }

        setIsTracking(true);

        subscriber = await Location.watchPositionAsync(
          {
            accuracy: options?.highAccuracy
              ? Location.Accuracy.BestForNavigation
              : Location.Accuracy.High,
            timeInterval: options?.updateInterval ?? settings.location.frequencyMs,
            distanceInterval: 1,
          },
          newLocation => {
            setLocation({
              latitude: newLocation.coords.latitude,
              longitude: newLocation.coords.longitude,
              accuracy: newLocation.coords.accuracy ?? undefined,
              altitude: newLocation.coords.altitude ?? undefined,
              heading: newLocation.coords.heading ?? undefined,
              speed: newLocation.coords.speed ?? undefined,
            });
          }
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        setIsTracking(false);
      }
    };

    const stopTracking = () => {
      if (subscriber) {
        subscriber.remove();
        subscriber = null;
      }
      setIsTracking(false);
    };

    if (settings.location.trackingEnabled) {
      startTracking();
    } else {
      stopTracking();
    }

    return () => {
      stopTracking();
    };
  }, [settings.location.trackingEnabled, settings.location.frequencyMs, options]);

  return {
    location,
    error,
    isTracking,
  };
}
