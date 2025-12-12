/**
 * @TextToSpeech
 * Utility module for text-to-speech functionality
 */

import * as Speech from 'expo-speech';
import * as Device from 'expo-device';

export interface TTSOptions {
  rate?: number;
  pitch?: number;
  volume?: number;
  language?: string;
}

let isInitialized = false;
let isSpeaking = false;

/**
 * Initialize TTS
 */
export async function initializeTTS(): Promise<void> {
  if (isInitialized) return;

  try {
    // Check if TTS is available on device
    const voices = await Speech.getAvailableVoicesAsync();
    if (voices && voices.length > 0) {
      isInitialized = true;
    }
  } catch (error) {
    // TTS initialization failed - will fallback gracefully
  }
}

/**
 * Speak text
 */
export async function speakText(text: string, options?: TTSOptions): Promise<void> {
  if (!Device.isDevice) {
    // Simulate TTS on web platform
    return;
  }

  try {
    await initializeTTS();

    if (!isInitialized) {
      return;
    }

    const speechOptions: Speech.SpeechOptions = {
      rate: options?.rate ?? 1,
      pitch: options?.pitch ?? 1,
      volume: options?.volume ?? 1,
      language: options?.language ?? 'en',
    };

    isSpeaking = true;
    await Speech.speak(text, speechOptions);
    isSpeaking = false;
  } catch (error) {
    console.error('Error speaking text:', error);
    isSpeaking = false;
  }
}

/**
 * Stop speaking
 */
export async function stopSpeaking(): Promise<void> {
  try {
    await Speech.stop();
    isSpeaking = false;
  } catch (error) {
    console.error('Error stopping speech:', error);
  }
}

/**
 * Pause speaking
 */
export async function pauseSpeaking(): Promise<void> {
  try {
    await Speech.pause();
  } catch (error) {
    console.error('Error pausing speech:', error);
  }
}

/**
 * Resume speaking
 */
export async function resumeSpeaking(): Promise<void> {
  try {
    await Speech.resume();
  } catch (error) {
    console.error('Error resuming speech:', error);
  }
}

/**
 * Check if currently speaking
 */
export function isTTSSpeaking(): boolean {
  return isSpeaking;
}

/**
 * Get available voices
 */
export async function getAvailableVoices(): Promise<Speech.Voice[]> {
  try {
    return await Speech.getAvailableVoicesAsync();
  } catch (error) {
    console.error('Error getting available voices:', error);
    return [];
  }
}

/**
 * Announce text for accessibility (speaks immediately)
 */
export async function announceForAccessibility(text: string): Promise<void> {
  await speakText(text, {
    rate: 0.9,
    pitch: 1,
    volume: 1,
  });
}
