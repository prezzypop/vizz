import { useAppStore } from '../appStore';
import { renderHook, act } from '@testing-library/react';

describe('appStore', () => {
  beforeEach(() => {
    useAppStore.setState(useAppStore.getInitialState?.() || {});
  });

  it('should initialize with default state', () => {
    const { result } = renderHook(() => useAppStore());
    expect(result.current.isInitialized).toBe(false);
    expect(result.current.isOnboarded).toBe(false);
  });

  it('should toggle emergency mode', () => {
    const { result } = renderHook(() => useAppStore());

    act(() => {
      result.current.toggleEmergencyMode();
    });

    expect(result.current.emergencyMode).toBe(true);
  });

  it('should toggle pocket mode', () => {
    const { result } = renderHook(() => useAppStore());

    act(() => {
      result.current.togglePocketMode();
    });

    expect(result.current.pocketMode).toBe(true);
  });

  it('should update settings', () => {
    const { result } = renderHook(() => useAppStore());

    act(() => {
      result.current.updateSettings({
        theme: 'dark',
      });
    });

    expect(result.current.settings.theme).toBe('dark');
  });
});
