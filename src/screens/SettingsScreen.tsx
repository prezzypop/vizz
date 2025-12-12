/**
 * @Screen @SettingsScreen
 * Settings and accessibility preferences screen
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  TouchableOpacity,
  StyleSheet,
  AccessibilityInfo,
} from 'react-native';
import { useAppStore } from '../stores/appStore';

export default function SettingsScreen() {
  const { settings, updateSettings } = useAppStore();

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility('Settings screen loaded');
  }, []);

  const handleToggleScreenReader = () => {
    updateSettings({
      accessibility: {
        ...settings.accessibility,
        screenReaderEnabled: !settings.accessibility.screenReaderEnabled,
      },
    });
  };

  const handleToggleHighContrast = () => {
    updateSettings({
      accessibility: {
        ...settings.accessibility,
        highContrastMode: !settings.accessibility.highContrastMode,
      },
    });
  };

  const handleToggleTTS = () => {
    updateSettings({
      accessibility: {
        ...settings.accessibility,
        textToSpeechEnabled: !settings.accessibility.textToSpeechEnabled,
      },
    });
  };

  const handleToggleHaptics = () => {
    updateSettings({
      accessibility: {
        ...settings.accessibility,
        hapticFeedbackEnabled: !settings.accessibility.hapticFeedbackEnabled,
      },
    });
  };

  const handleToggleLocationTracking = () => {
    updateSettings({
      location: {
        ...settings.location,
        trackingEnabled: !settings.location.trackingEnabled,
      },
    });
  };

  return (
    <ScrollView style={styles.container} accessible={true} accessibilityLabel="Settings screen">
      <View style={styles.content}>
        <Text style={styles.title} accessible={true} accessibilityRole="header">
          Settings
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Accessibility</Text>

          <View style={styles.setting}>
            <Text style={styles.settingLabel}>Screen Reader</Text>
            <Switch
              value={settings.accessibility.screenReaderEnabled}
              onValueChange={handleToggleScreenReader}
              accessible={true}
              accessibilityRole="switch"
              accessibilityLabel="Screen reader toggle"
            />
          </View>

          <View style={styles.setting}>
            <Text style={styles.settingLabel}>High Contrast Mode</Text>
            <Switch
              value={settings.accessibility.highContrastMode}
              onValueChange={handleToggleHighContrast}
              accessible={true}
              accessibilityRole="switch"
              accessibilityLabel="High contrast mode toggle"
            />
          </View>

          <View style={styles.setting}>
            <Text style={styles.settingLabel}>Text-to-Speech</Text>
            <Switch
              value={settings.accessibility.textToSpeechEnabled}
              onValueChange={handleToggleTTS}
              accessible={true}
              accessibilityRole="switch"
              accessibilityLabel="Text to speech toggle"
            />
          </View>

          <View style={styles.setting}>
            <Text style={styles.settingLabel}>Haptic Feedback</Text>
            <Switch
              value={settings.accessibility.hapticFeedbackEnabled}
              onValueChange={handleToggleHaptics}
              accessible={true}
              accessibilityRole="switch"
              accessibilityLabel="Haptic feedback toggle"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>

          <View style={styles.setting}>
            <Text style={styles.settingLabel}>Location Tracking</Text>
            <Switch
              value={settings.location.trackingEnabled}
              onValueChange={handleToggleLocationTracking}
              accessible={true}
              accessibilityRole="switch"
              accessibilityLabel="Location tracking toggle"
            />
          </View>

          {settings.location.trackingEnabled && (
            <Text style={styles.subSetting}>Frequency: {settings.location.frequencyMs}ms</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.infoText}>App Version: 1.0.0</Text>
          <Text style={styles.infoText}>Build: 1</Text>
          <Text style={styles.infoText}>Environment: development</Text>
        </View>

        <TouchableOpacity
          style={styles.dangerButton}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Reset all settings"
        >
          <Text style={styles.dangerButtonText}>Reset All Settings</Text>
        </TouchableOpacity>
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
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  setting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginBottom: 10,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
  },
  subSetting: {
    fontSize: 13,
    color: '#666',
    marginLeft: 12,
    marginTop: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  dangerButton: {
    backgroundColor: '#d32f2f',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 20,
  },
  dangerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
