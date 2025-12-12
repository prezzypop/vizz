/**
 * Route data model
 */

export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  heading?: number;
  speed?: number;
}

export interface RoutePoint {
  id: string;
  location: GeoLocation;
  timestamp: number;
  label?: string;
}

export interface Route {
  id: string;
  name: string;
  description?: string;
  points: RoutePoint[];
  startTime: number;
  endTime?: number;
  distance?: number;
  duration?: number;
  accessibility: {
    wheelchairAccessible: boolean;
    hearingLoop: boolean;
    tactileIndicators: boolean;
    lowVisionFriendly: boolean;
  };
  customData?: Record<string, unknown>;
}

export interface RouteNavigationState {
  currentRouteId?: string;
  currentPointIndex: number;
  isNavigating: boolean;
  remainingDistance?: number;
  estimatedTimeRemaining?: number;
}
