/**
 * @VisionPipeline
 * Detection object structure for storing vision pipeline results
 */

export interface DetectionObject {
  id: string;
  timestamp: number;
  type: 'person' | 'vehicle' | 'obstacle' | 'other';
  confidence: number;
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  label: string;
  metadata?: Record<string, unknown>;
}

/**
 * @VisionPipeline
 * Fusion instruction schema for processing detection results
 */
export interface FusionInstruction {
  id: string;
  detectionIds: string[];
  operation: 'merge' | 'filter' | 'aggregate' | 'enrich';
  priority: 'low' | 'medium' | 'high' | 'critical';
  timestamp: number;
  parameters: {
    threshold?: number;
    mergeStrategy?: 'union' | 'intersection' | 'consensus';
    enrichmentType?: string;
    customData?: Record<string, unknown>;
  };
}

/**
 * @VisionPipeline
 * Result structure for processed detection pipeline
 */
export interface ProcessedDetectionResult {
  originalDetections: DetectionObject[];
  fusionInstructions: FusionInstruction[];
  finalDetections: DetectionObject[];
  processingTime: number;
  version: string;
}
