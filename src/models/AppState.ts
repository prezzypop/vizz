/**
 * Global app state model
 */

import { Route, RouteNavigationState } from './Route';

export type ThemeType = 'light' | 'dark' | 'auto';

export interface AccessibilitySettings {
  screenReaderEnabled: boolean;
  highContrastMode: boolean;
  fontSize: 'small' | 'medium' | 'large' | 'extraLarge';
  textToSpeechEnabled: boolean;
  hapticFeedbackEnabled: boolean;
  boldText: boolean;
  reduceTransparency: boolean;
  reduceMotion: boolean;
}

export interface AppSettings {
  theme: ThemeType;
  accessibility: AccessibilitySettings;
  location: {
    trackingEnabled: boolean;
    frequencyMs: number;
  };
  camera: {
    enabled: boolean;
    backgroundProcessing: boolean;
  };
  notifications: {
    enabled: boolean;
    soundEnabled: boolean;
    vibrationEnabled: boolean;
  };
}

export interface AppState {
  isInitialized: boolean;
  isOnboarded: boolean;
  settings: AppSettings;
  routes: Route[];
  currentNavigation: RouteNavigationState;
  emergencyMode: boolean;
  pocketMode: boolean;
  debugMode: boolean;
}

export const defaultAppState: AppState = {
  isInitialized: false,
  isOnboarded: false,
  settings: {
    theme: 'auto',
    accessibility: {
      screenReaderEnabled: true,
      highContrastMode: false,
      fontSize: 'medium',
      textToSpeechEnabled: true,
      hapticFeedbackEnabled: true,
      boldText: false,
      reduceTransparency: false,
      reduceMotion: false,
    },
    location: {
      trackingEnabled: true,
      frequencyMs: 1000,
    },
    camera: {
      enabled: true,
      backgroundProcessing: true,
    },
    notifications: {
      enabled: true,
      soundEnabled: true,
      vibrationEnabled: true,
    },
  },
  routes: [],
  currentNavigation: {
    currentPointIndex: 0,
    isNavigating: false,
  },
  emergencyMode: false,
  pocketMode: false,
  debugMode: false,
};
