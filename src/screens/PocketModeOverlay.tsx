/**
 * @Screen @PocketModeOverlay
 * Overlay screen for pocket mode (when phone is in pocket)
 */

import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, AccessibilityInfo } from 'react-native';
import { useAppStore } from '../stores/appStore';
import { triggerWarningHaptic } from '../utils/haptics';

export default function PocketModeOverlay() {
  const { togglePocketMode, pocketMode } = useAppStore();

  useEffect(() => {
    if (pocketMode) {
      AccessibilityInfo.announceForAccessibility('Pocket mode activated. Phone is in your pocket');
      triggerWarningHaptic();
    }
  }, [pocketMode]);

  const handleExit = async () => {
    togglePocketMode();
    await triggerWarningHaptic();
  };

  return (
    <View
      style={styles.container}
      accessible={true}
      accessibilityLabel="Pocket mode overlay"
      accessibilityRole="alert"
    >
      <View style={styles.content}>
        <Text style={styles.icon} accessible={false}>
          👖
        </Text>

        <Text style={styles.title} accessible={true} accessibilityRole="header">
          Pocket Mode
        </Text>

        <Text style={styles.description}>
          Phone detected in pocket. Navigation continues with audio guidance.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={handleExit}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Exit pocket mode"
        >
          <Text style={styles.buttonText}>Exit Pocket Mode</Text>
        </TouchableOpacity>

        <View style={styles.features}>
          <Text style={styles.featureTitle}>Pocket Mode Features:</Text>
          <Text style={styles.feature}>• Audio-only guidance</Text>
          <Text style={styles.feature}>• Haptic notifications</Text>
          <Text style={styles.feature}>• Screen remains off</Text>
          <Text style={styles.feature}>• Battery optimized</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    backgroundColor: '#2c2c2c',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  icon: {
    fontSize: 60,
    textAlign: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#ff9800',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  features: {
    backgroundColor: '#1a1a1a',
    padding: 16,
    borderRadius: 8,
  },
  featureTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  feature: {
    color: '#aaa',
    fontSize: 12,
    marginBottom: 4,
  },
});
