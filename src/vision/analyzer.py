import numpy as np

class SceneAnalyzer:
    def __init__(self, depth_threshold_warning=1.5, depth_threshold_advice=3.0):
        """
        Initializes the Scene Analyzer.
        Distances are in meters (estimated).
        """
        self.depth_threshold_warning = depth_threshold_warning
        self.depth_threshold_advice = depth_threshold_advice

    def analyze(self, detections, depth_map):
        """
        Analyzes detections and depth map to provide distances.
        Returns a list of analyzed objects: [{'label': str, 'distance': float, 'position': str}]
        Position can be 'left', 'center', 'right'.
        """
        analyzed_objects = []
        height, width = depth_map.shape

        # Heuristic to map MiDaS output to meters.
        # MiDaS small output is relative, higher values are closer.
        # We'll normalize and use a simple inverse mapping for simulation.
        # In a real app, this would be calibrated.

        # Normalize depth map to 0-1
        d_min = depth_map.min()
        d_max = depth_map.max()
        if d_max > d_min:
            norm_depth = (depth_map - d_min) / (d_max - d_min)
        else:
            norm_depth = depth_map

        for det in detections:
            x1, y1, x2, y2 = det['box']
            # Get the average depth in the bounding box
            roi_depth = norm_depth[int(y1):int(y2), int(x1):int(x2)]
            if roi_depth.size == 0:
                continue

            avg_depth = np.mean(roi_depth)

            # Simple heuristic mapping: 1.0 (closest) -> 0.5m, 0.0 (farthest) -> 10m
            # Distance = 10.0 - (avg_depth * 9.5)
            distance = 10.0 - (avg_depth * 9.5)
            distance = round(distance, 1)

            # Determine position
            center_x = (x1 + x2) / 2
            if center_x < width / 3:
                position = 'left'
            elif center_x > 2 * width / 3:
                position = 'right'
            else:
                position = 'center'

            analyzed_objects.append({
                'label': det['label'],
                'distance': distance,
                'position': position
            })

        return analyzed_objects

    def is_path_clear(self, depth_map):
        """
        Checks if the central path is clear.
        """
        height, width = depth_map.shape
        center_roi = depth_map[int(height/3):int(2*height/3), int(width/3):int(2*width/3)]

        d_min = depth_map.min()
        d_max = depth_map.max()
        if d_max > d_min:
            norm_center_depth = (center_roi - d_min) / (d_max - d_min)
        else:
            norm_center_depth = center_roi

        avg_center_depth = np.mean(norm_center_depth)
        # If average depth in center is too close, path is not clear
        distance = 10.0 - (avg_center_depth * 9.5)
        return distance > self.depth_threshold_warning

if __name__ == "__main__":
    analyzer = SceneAnalyzer()
    dummy_detections = [{'label': 'chair', 'box': [100, 100, 200, 200], 'confidence': 0.9}]
    dummy_depth = np.random.rand(480, 640)
    results = analyzer.analyze(dummy_detections, dummy_depth)
    print(f"Analysis results: {results}")
    print(f"Is path clear? {analyzer.is_path_clear(dummy_depth)}")
