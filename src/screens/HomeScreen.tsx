/**
 * @Screen @HomeScreen
 * Main home screen for the accessibility-first navigation app
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  AccessibilityInfo,
} from 'react-native';
import { useAppStore } from '../stores/appStore';
import { triggerSuccessHaptic } from '../utils/haptics';

export default function HomeScreen() {
  const { emergencyMode, pocketMode } = useAppStore();

  useEffect(() => {
    // Announce screen to accessibility users
    AccessibilityInfo.announceForAccessibility('Home screen loaded');
  }, []);

  const handleStartNavigation = async () => {
    await triggerSuccessHaptic();
    // Navigate to route setup
  };

  return (
    <ScrollView style={styles.container} accessible={true} accessibilityLabel="Home screen">
      <View style={styles.content}>
        <Text
          style={styles.title}
          accessible={true}
          accessibilityRole="header"
          accessibilityLabel="Welcome to Accessible Navigation"
        >
          Accessible Navigation
        </Text>

        <Text style={styles.subtitle}>
          {emergencyMode ? '🚨 Emergency Mode Active' : 'Ready to navigate'}
        </Text>

        {pocketMode && (
          <View
            style={styles.statusBadge}
            accessible={true}
            accessibilityLabel="Pocket mode enabled"
          >
            <Text style={styles.badgeText}>Pocket Mode</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={handleStartNavigation}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Start navigation"
          accessibilityHint="Opens route setup screen"
        >
          <Text style={styles.buttonText}>Start Navigation</Text>
        </TouchableOpacity>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Quick Stats</Text>
          <Text style={styles.infoText}>Version: 1.0.0</Text>
          <Text style={styles.infoText}>Status: Ready</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  statusBadge: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
    marginBottom: 20,
  },
  badgeText: {
    color: '#1976d2',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#1976d2',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  infoSection: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
});
