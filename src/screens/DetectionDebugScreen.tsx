/**
 * @Screen @DetectionDebugScreen
 * @VisionPipeline
 * Debug screen for vision pipeline detections
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  AccessibilityInfo,
} from 'react-native';
import { DetectionObject, FusionInstruction } from '../models/Detection';

export default function DetectionDebugScreen() {
  const [detections, setDetections] = useState<DetectionObject[]>([]);
  const [fusionInstructions, setFusionInstructions] = useState<FusionInstruction[]>([]);

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility('Detection debug screen loaded');
  }, []);

  const handleAddMockDetection = () => {
    const mockDetection: DetectionObject = {
      id: `detection_${Date.now()}`,
      timestamp: Date.now(),
      type: 'person',
      confidence: 0.95,
      boundingBox: {
        x: Math.random() * 100,
        y: Math.random() * 100,
        width: 50,
        height: 80,
      },
      label: 'Person',
    };

    setDetections([...detections, mockDetection]);
    AccessibilityInfo.announceForAccessibility('Detection added');
  };

  const handleClearDetections = () => {
    setDetections([]);
    setFusionInstructions([]);
    AccessibilityInfo.announceForAccessibility('All detections cleared');
  };

  return (
    <ScrollView
      style={styles.container}
      accessible={true}
      accessibilityLabel="Detection debug screen"
    >
      <View style={styles.content}>
        <Text style={styles.title} accessible={true} accessibilityRole="header">
          Detection Debug
        </Text>

        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleAddMockDetection}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Add mock detection"
          >
            <Text style={styles.buttonText}>Add Detection</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.primaryButton, styles.dangerButton]}
            onPress={handleClearDetections}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Clear all detections"
          >
            <Text style={styles.buttonText}>Clear All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Detections: {detections.length}</Text>
          {detections.length === 0 ? (
            <Text style={styles.emptyText}>No active detections</Text>
          ) : (
            detections.map(detection => (
              <View key={detection.id} style={styles.detectionItem}>
                <Text style={styles.detectionLabel}>{detection.label}</Text>
                <Text style={styles.detectionType}>Type: {detection.type}</Text>
                <Text style={styles.detectionConfidence}>
                  Confidence: {(detection.confidence * 100).toFixed(1)}%
                </Text>
                <Text style={styles.detectionPosition}>
                  Position: ({detection.boundingBox.x.toFixed(1)},{' '}
                  {detection.boundingBox.y.toFixed(1)})
                </Text>
              </View>
            ))
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fusion Instructions: {fusionInstructions.length}</Text>
          {fusionInstructions.length === 0 ? (
            <Text style={styles.emptyText}>No fusion instructions</Text>
          ) : (
            fusionInstructions.map(instruction => (
              <View key={instruction.id} style={styles.instructionItem}>
                <Text style={styles.instructionLabel}>{instruction.operation}</Text>
                <Text style={styles.instructionPriority}>Priority: {instruction.priority}</Text>
              </View>
            ))
          )}
        </View>

        <View style={styles.info}>
          <Text style={styles.infoText}>
            @VisionPipeline annotation marks vision-related functionality
          </Text>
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
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 25,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#1976d2',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
  },
  dangerButton: {
    backgroundColor: '#d32f2f',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  detectionItem: {
    backgroundColor: '#e8f5e9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#4caf50',
  },
  detectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2e7d32',
    marginBottom: 4,
  },
  detectionType: {
    fontSize: 12,
    color: '#558b2f',
    marginBottom: 2,
  },
  detectionConfidence: {
    fontSize: 12,
    color: '#558b2f',
    marginBottom: 2,
  },
  detectionPosition: {
    fontSize: 12,
    color: '#558b2f',
  },
  instructionItem: {
    backgroundColor: '#fff3e0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#ff9800',
  },
  instructionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e65100',
    marginBottom: 4,
  },
  instructionPriority: {
    fontSize: 12,
    color: '#bf360c',
  },
  emptyText: {
    color: '#999',
    fontSize: 14,
    fontStyle: 'italic',
  },
  info: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  infoText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
});
