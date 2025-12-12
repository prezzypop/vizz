/**
 * @HapticFeedback
 * Utility module for haptic feedback (vibration) across iOS and Android
 */

import * as Haptics from 'expo-haptics';

export enum HapticIntensity {
  Light = 'light',
  Medium = 'medium',
  Heavy = 'heavy',
}

/**
 * Trigger a light impact
 */
export async function triggerLightHaptic(): Promise<void> {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch (error) {
    console.error('Error triggering light haptic:', error);
  }
}

/**
 * Trigger a medium impact
 */
export async function triggerMediumHaptic(): Promise<void> {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  } catch (error) {
    console.error('Error triggering medium haptic:', error);
  }
}

/**
 * Trigger a heavy impact
 */
export async function triggerHeavyHaptic(): Promise<void> {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  } catch (error) {
    console.error('Error triggering heavy haptic:', error);
  }
}

/**
 * Trigger success notification haptic
 */
export async function triggerSuccessHaptic(): Promise<void> {
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch (error) {
    console.error('Error triggering success haptic:', error);
  }
}

/**
 * Trigger warning notification haptic
 */
export async function triggerWarningHaptic(): Promise<void> {
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  } catch (error) {
    console.error('Error triggering warning haptic:', error);
  }
}

/**
 * Trigger error notification haptic
 */
export async function triggerErrorHaptic(): Promise<void> {
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  } catch (error) {
    console.error('Error triggering error haptic:', error);
  }
}

/**
 * Trigger selection haptic
 */
export async function triggerSelectionHaptic(): Promise<void> {
  try {
    await Haptics.selectionAsync();
  } catch (error) {
    console.error('Error triggering selection haptic:', error);
  }
}

/**
 * Trigger custom haptic pattern
 */
export async function triggerHaptic(intensity: HapticIntensity): Promise<void> {
  try {
    switch (intensity) {
      case HapticIntensity.Light:
        await triggerLightHaptic();
        break;
      case HapticIntensity.Medium:
        await triggerMediumHaptic();
        break;
      case HapticIntensity.Heavy:
        await triggerHeavyHaptic();
        break;
    }
  } catch (error) {
    console.error('Error triggering haptic:', error);
  }
}
