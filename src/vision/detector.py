import cv2
from ultralytics import YOLO

class ObjectDetector:
    def __init__(self, model_name='yolov8n.pt'):
        """
        Initializes the YOLOv8 detector.
        Default is the nano model for speed on CPU.
        """
        self.model = YOLO(model_name)

    def detect(self, frame):
        """
        Detects objects in the given frame.
        Returns a list of detections: [{'label': str, 'box': [x1, y1, x2, y2], 'confidence': float}]
        """
        results = self.model(frame, verbose=False)
        detections = []
        for r in results:
            boxes = r.boxes
            for box in boxes:
                x1, y1, x2, y2 = box.xyxy[0].tolist()
                conf = box.conf[0].item()
                cls = int(box.cls[0].item())
                label = self.model.names[cls]
                detections.append({
                    'label': label,
                    'box': [x1, y1, x2, y2],
                    'confidence': conf
                })
        return detections

if __name__ == "__main__":
    # Simple test if run directly
    import numpy as np
    detector = ObjectDetector()
    dummy_frame = np.zeros((480, 640, 3), dtype=np.uint8)
    detections = detector.detect(dummy_frame)
    print(f"Detected {len(detections)} objects in dummy frame.")
