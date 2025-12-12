/**
 * @Screen @EmergencyScreen
 * Emergency mode screen with SOS functionality
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  AccessibilityInfo,
  Animated,
} from 'react-native';
import { useAppStore } from '../stores/appStore';
import { triggerErrorHaptic } from '../utils/haptics';

export default function EmergencyScreen() {
  const { toggleEmergencyMode, emergencyMode } = useAppStore();
  const pulseAnim = new Animated.Value(0);

  useEffect(() => {
    if (emergencyMode) {
      AccessibilityInfo.announceForAccessibility(
        'Emergency mode activated. You can call 911 or exit emergency mode.'
      );
      triggerErrorHaptic();
      startPulseAnimation();
    }
  }, [emergencyMode]);

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: false,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: false,
        }),
      ])
    ).start();
  };

  const handleCall911 = async () => {
    AccessibilityInfo.announceForAccessibility('Calling 911');
    await triggerErrorHaptic();
    // Actual calling would be implemented with linking
  };

  const handleExitEmergency = async () => {
    toggleEmergencyMode();
    await triggerErrorHaptic();
    AccessibilityInfo.announceForAccessibility('Emergency mode deactivated');
  };

  const opacityAnimation = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.7, 1],
  });

  return (
    <View
      style={styles.container}
      accessible={true}
      accessibilityLabel="Emergency screen"
      accessibilityRole="alert"
    >
      <View style={styles.content}>
        <Animated.Text style={[styles.icon, { opacity: opacityAnimation }]} accessible={false}>
          🚨
        </Animated.Text>

        <Text style={styles.title} accessible={true} accessibilityRole="header">
          Emergency Mode
        </Text>

        <Text style={styles.description}>
          You are in emergency mode. Immediate help is available.
        </Text>

        <TouchableOpacity
          style={styles.sosButton}
          onPress={handleCall911}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Call 911"
          accessibilityHint="Initiates an emergency call"
        >
          <Text style={styles.sosButtonText}>Call 911</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={handleExitEmergency}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Exit emergency mode"
        >
          <Text style={styles.secondaryButtonText}>Exit Emergency Mode</Text>
        </TouchableOpacity>

        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>Emergency Contacts</Text>
          <Text style={styles.helpText}>Police: 911</Text>
          <Text style={styles.helpText}>Medical: 911</Text>
          <Text style={styles.helpText}>Fire: 911</Text>
        </View>

        <Text style={styles.disclaimer}>
          If you are in immediate danger, please call 911 or your local emergency number.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8b0000',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  icon: {
    fontSize: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  sosButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 16,
    width: '100%',
  },
  sosButtonText: {
    color: '#8b0000',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 30,
    width: '100%',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  helpSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  helpTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  helpText: {
    color: '#fff',
    fontSize: 13,
    marginBottom: 4,
  },
  disclaimer: {
    color: '#fff',
    fontSize: 12,
    fontStyle: 'italic',
    textAlign: 'center',
    opacity: 0.9,
  },
});
