import pyttsx3
import threading

class TextToSpeech:
    def __init__(self, rate=150, volume=1.0):
        """
        Initializes the TTS engine.
        rate: speed of speech
        volume: 0.0 to 1.0
        """
        self.engine = pyttsx3.init()
        self.engine.setProperty('rate', rate)
        self.engine.setProperty('volume', volume)

        # Set a friendly voice if available
        voices = self.engine.getProperty('voices')
        for voice in voices:
            if "female" in voice.name.lower() or "en" in voice.languages:
                self.engine.setProperty('voice', voice.id)
                break

    def speak(self, text):
        """
        Speaks the given text.
        """
        print(f"Netra says: {text}")
        # Run in a separate thread to avoid blocking if needed,
        # but pyttsx3's runAndWait is blocking by design.
        self.engine.say(text)
        self.engine.runAndWait()

if __name__ == "__main__":
    tts = TextToSpeech()
    tts.speak("Hello, I am Netra. I am here to help you.")
