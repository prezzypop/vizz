import unittest
from unittest.mock import MagicMock, patch
import numpy as np
from src.main import NetraApp

class TestNetra(unittest.TestCase):
    @patch('src.audio.stt.SpeechToText.listen')
    @patch('src.audio.tts.TextToSpeech.speak')
    @patch('src.vision.detector.ObjectDetector.detect')
    @patch('src.vision.depth.DepthEstimator.estimate')
    def test_navigation_flow(self, mock_estimate, mock_detect, mock_speak, mock_listen):
        # Setup mocks
        mock_listen.side_effect = ["exit"] # Don't run the main loop
        mock_detect.return_value = [{'label': 'person', 'box': [100, 100, 200, 200], 'confidence': 0.9}]
        mock_estimate.return_value = np.ones((480, 640))

        app = NetraApp(mock_audio=True)
        app.start_navigation()
        app.navigation_step()

        # Verify calls
        mock_speak.assert_any_call("Hi! I'm here with you. Let's go.")
        # Analyzer maps 1.0 depth to 0.5m distance.
        # Path is clear if distance > 1.5.
        mock_speak.assert_any_call("Hey, there's a person about 0.5 meters ahead. Let's move slightly to the right.")

    @patch('src.audio.stt.SpeechToText.listen')
    @patch('src.audio.tts.TextToSpeech.speak')
    def test_ocr_flow(self, mock_speak, mock_listen):
        # Setup mocks
        mock_listen.side_effect = ["read prescription", "exit"]

        app = NetraApp(mock_audio=True)
        app.run()

        # Verify calls
        mock_speak.assert_any_call("Please hold the prescription in front of the camera.")
        # Mock logic in handle_ocr uses "Tab Metformin 500mg OD"
        mock_speak.assert_any_call("You need to take Metformin, 500mg, once daily. It helps control blood sugar levels.")

if __name__ == "__main__":
    unittest.main()
