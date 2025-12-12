/**
 * @Hook @Accessibility
 * Custom hook for accessibility features
 */

import { useEffect } from 'react';
import { useAppStore } from '../stores/appStore';
import { announceForAccessibility } from '../utils/tts';

interface UseAccessibilityOptions {
  screenName?: string;
  description?: string;
}

export function useAccessibility(options?: UseAccessibilityOptions) {
  const { settings } = useAppStore();

  useEffect(() => {
    if (settings.accessibility.screenReaderEnabled && options?.description) {
      announceForAccessibility(options.description);
    }
  }, [settings.accessibility.screenReaderEnabled, options?.description]);

  const announce = async (text: string) => {
    if (settings.accessibility.screenReaderEnabled) {
      await announceForAccessibility(text);
    }
  };

  const isBoldTextEnabled = settings.accessibility.boldText;
  const isHighContrastMode = settings.accessibility.highContrastMode;
  const fontSize = getFontSize(settings.accessibility.fontSize);
  const shouldReduceMotion = settings.accessibility.reduceMotion;

  return {
    announce,
    isBoldTextEnabled,
    isHighContrastMode,
    fontSize,
    shouldReduceMotion,
    screenReaderEnabled: settings.accessibility.screenReaderEnabled,
    textToSpeechEnabled: settings.accessibility.textToSpeechEnabled,
    hapticFeedbackEnabled: settings.accessibility.hapticFeedbackEnabled,
  };
}

function getFontSize(sizeType: 'small' | 'medium' | 'large' | 'extraLarge'): number {
  const sizes = {
    small: 12,
    medium: 14,
    large: 16,
    extraLarge: 20,
  };
  return sizes[sizeType];
}
