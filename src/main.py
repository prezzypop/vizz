import time
import cv2
import numpy as np
import threading
from src.vision.detector import ObjectDetector
from src.vision.depth import DepthEstimator
from src.vision.analyzer import SceneAnalyzer
from src.audio.tts import TextToSpeech
from src.audio.stt import SpeechToText
from src.utils.companion import Companion
from src.ocr.prescription_reader import PrescriptionReader
from src.reminders.scheduler import ReminderSystem

class NetraApp:
    def __init__(self, mock_audio=True):
        self.detector = ObjectDetector()
        self.depth_estimator = DepthEstimator()
        self.analyzer = SceneAnalyzer()
        self.tts = TextToSpeech()
        self.stt = SpeechToText(mock=mock_audio)
        self.companion = Companion()
        self.ocr_reader = PrescriptionReader()
        self.reminder_system = ReminderSystem()
        self.active = False
        self.running = True
        self.cap = None

    def run(self):
        print("Netra is ready. Say 'Start Netra' to begin.")

        # Start a background thread for navigation
        nav_thread = threading.Thread(target=self.navigation_loop, daemon=True)
        nav_thread.start()

        while self.running:
            command = self.stt.listen()

            if "start netra" in command:
                self.start_navigation()
            elif "stop netra" in command:
                self.stop_navigation()
            elif "read prescription" in command:
                self.handle_ocr()
            elif "what medicine" in command:
                self.check_medicines()
            elif "exit" in command:
                self.running = False
                break

            # Small sleep to prevent high CPU usage in mock mode
            if self.stt.mock:
                time.sleep(0.1)

    def navigation_loop(self):
        while self.running:
            if self.active:
                self.navigation_step()
                # Check reminders
                reminders = self.reminder_system.check_reminders()
                for r in reminders:
                    self.tts.speak(r)
            time.sleep(1) # Frequency of navigation updates

    def start_navigation(self):
        if not self.active:
            self.active = True
            self.cap = cv2.VideoCapture(0)
            self.tts.speak(self.companion.get_greeting())

    def stop_navigation(self):
        if self.active:
            self.active = False
            if self.cap:
                self.cap.release()
                self.cap = None
            self.tts.speak(self.companion.get_farewell())

    def navigation_step(self):
        frame = None
        if self.cap and self.cap.isOpened():
            ret, frame = self.cap.read()
            if not ret:
                frame = None

        if frame is None:
            # Fallback for headless/no camera
            frame = np.zeros((480, 640, 3), dtype=np.uint8)

        detections = self.detector.detect(frame)
        depth_map = self.depth_estimator.estimate(frame)

        analyzed_objs = self.analyzer.analyze(detections, depth_map)
        path_clear = self.analyzer.is_path_clear(depth_map)

        response = self.companion.get_navigation_response(analyzed_objs, path_clear)
        self.tts.speak(response)

    def handle_ocr(self):
        self.tts.speak("Please hold the prescription in front of the camera.")

        frame = None
        if self.cap and self.cap.isOpened():
            ret, frame = self.cap.read()

        if frame is not None:
            cv2.imwrite("temp_prescription.jpg", frame)
            text = self.ocr_reader.read("temp_prescription.jpg")
        else:
            # Mock text if no frame
            text = "Tab Metformin 500mg OD"

        parsed = self.ocr_reader.parse_prescription(text)
        if not parsed:
            self.tts.speak("I couldn't read any medicine info. Could you try again?")
            return

        for item in parsed:
            explanation = self.ocr_reader.explain_medicine(item)
            self.tts.speak(explanation)
            self.reminder_system.add_reminder(item['name'], item['dosage'], item['frequency'])

    def check_medicines(self):
        reminders = self.reminder_system.get_upcoming_reminders()
        if not reminders:
            self.tts.speak("You have no scheduled medicines.")
        else:
            for r in reminders:
                self.tts.speak(f"You are taking {r['name']} {r['dosage']} {r['frequency']}.")

if __name__ == "__main__":
    app = NetraApp(mock_audio=True)
    app.run()
