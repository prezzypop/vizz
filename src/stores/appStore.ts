import { create } from 'zustand';
import { AppState, defaultAppState, AppSettings } from '../models/AppState';
import { Route, RouteNavigationState } from '../models/Route';

interface AppStoreState extends AppState {
  updateSettings: (settings: Partial<AppSettings>) => void;
  toggleEmergencyMode: () => void;
  togglePocketMode: () => void;
  toggleDebugMode: () => void;
  setOnboarded: (onboarded: boolean) => void;
  setInitialized: (initialized: boolean) => void;
  addRoute: (route: Route) => void;
  removeRoute: (routeId: string) => void;
  updateRoute: (routeId: string, route: Partial<Route>) => void;
  startNavigation: (routeId: string) => void;
  stopNavigation: () => void;
  updateNavigationState: (state: Partial<RouteNavigationState>) => void;
  resetState: () => void;
}

export const useAppStore = create<AppStoreState>(set => ({
  ...defaultAppState,

  updateSettings: newSettings =>
    set(state => ({
      settings: {
        ...state.settings,
        ...newSettings,
      },
    })),

  toggleEmergencyMode: () =>
    set(state => ({
      emergencyMode: !state.emergencyMode,
    })),

  togglePocketMode: () =>
    set(state => ({
      pocketMode: !state.pocketMode,
    })),

  toggleDebugMode: () =>
    set(state => ({
      debugMode: !state.debugMode,
    })),

  setOnboarded: onboarded =>
    set({
      isOnboarded: onboarded,
    }),

  setInitialized: initialized =>
    set({
      isInitialized: initialized,
    }),

  addRoute: route =>
    set(state => ({
      routes: [...state.routes, route],
    })),

  removeRoute: routeId =>
    set(state => ({
      routes: state.routes.filter(r => r.id !== routeId),
    })),

  updateRoute: (routeId, routeUpdates) =>
    set(state => ({
      routes: state.routes.map(r => (r.id === routeId ? { ...r, ...routeUpdates } : r)),
    })),

  startNavigation: routeId =>
    set({
      currentNavigation: {
        currentRouteId: routeId,
        currentPointIndex: 0,
        isNavigating: true,
      },
    }),

  stopNavigation: () =>
    set({
      currentNavigation: {
        currentPointIndex: 0,
        isNavigating: false,
      },
    }),

  updateNavigationState: navState =>
    set(state => ({
      currentNavigation: {
        ...state.currentNavigation,
        ...navState,
      },
    })),

  resetState: () => set(defaultAppState),
}));
