/**
 * @Permissions
 * Utility module for handling app permissions across iOS and Android
 */

import * as Device from 'expo-device';
import * as Location from 'expo-location';

export type PermissionType = 'location' | 'camera' | 'microphone' | 'calendar';

export interface PermissionStatus {
  type: PermissionType;
  granted: boolean;
  canAskAgain: boolean;
}

/**
 * Request location permission
 */
export async function requestLocationPermission(): Promise<boolean> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error requesting location permission:', error);
    return false;
  }
}

/**
 * Request background location permission (iOS specific)
 */
export async function requestBackgroundLocationPermission(): Promise<boolean> {
  if (!Device.isDevice) {
    return true;
  }

  try {
    const { status } = await Location.requestBackgroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error requesting background location permission:', error);
    return false;
  }
}

/**
 * Check if location permission is granted
 */
export async function checkLocationPermission(): Promise<boolean> {
  try {
    const { status } = await Location.getForegroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error checking location permission:', error);
    return false;
  }
}

/**
 * Get all current permission statuses
 */
export async function getPermissionStatuses(): Promise<PermissionStatus[]> {
  const statuses: PermissionStatus[] = [];

  try {
    const locationStatus = await Location.getForegroundPermissionsAsync();
    statuses.push({
      type: 'location',
      granted: locationStatus.status === 'granted',
      canAskAgain: locationStatus.canAskAgain ?? true,
    });
  } catch (error) {
    console.error('Error checking location status:', error);
  }

  return statuses;
}
