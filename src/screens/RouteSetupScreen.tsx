/**
 * @Screen @RouteSetupScreen
 * Screen for setting up and configuring routes
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  AccessibilityInfo,
} from 'react-native';
import { useAppStore } from '../stores/appStore';
import { Route } from '../models/Route';

export default function RouteSetupScreen() {
  const [routeName, setRouteName] = useState('');
  const { addRoute, routes } = useAppStore();

  const handleCreateRoute = async () => {
    if (!routeName.trim()) {
      AccessibilityInfo.announceForAccessibility('Please enter a route name');
      return;
    }

    const newRoute: Route = {
      id: `route_${Date.now()}`,
      name: routeName,
      points: [],
      startTime: Date.now(),
      accessibility: {
        wheelchairAccessible: true,
        hearingLoop: false,
        tactileIndicators: true,
        lowVisionFriendly: true,
      },
    };

    addRoute(newRoute);
    setRouteName('');
    AccessibilityInfo.announceForAccessibility(`Route ${routeName} created successfully`);
  };

  return (
    <ScrollView style={styles.container} accessible={true} accessibilityLabel="Route setup screen">
      <View style={styles.content}>
        <Text
          style={styles.title}
          accessible={true}
          accessibilityRole="header"
          accessibilityLabel="Setup Route"
        >
          Setup Route
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter route name"
          value={routeName}
          onChangeText={setRouteName}
          accessible={true}
          accessibilityLabel="Route name input"
          accessibilityHint="Enter the name for your new route"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleCreateRoute}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Create route"
        >
          <Text style={styles.buttonText}>Create Route</Text>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Existing Routes</Text>
          {routes.length === 0 ? (
            <Text style={styles.emptyText}>No routes yet</Text>
          ) : (
            routes.map(route => (
              <View key={route.id} style={styles.routeItem}>
                <Text style={styles.routeName}>{route.name}</Text>
                <Text style={styles.routePoints}>{route.points.length} points</Text>
              </View>
            ))
          )}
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
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#1976d2',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 25,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  routeItem: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  routeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  routePoints: {
    fontSize: 14,
    color: '#666',
  },
  emptyText: {
    color: '#999',
    fontSize: 14,
    fontStyle: 'italic',
  },
});
