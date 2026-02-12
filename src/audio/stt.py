import speech_recognition as sr

class SpeechToText:
    def __init__(self, mock=False):
        """
        Initializes the STT engine.
        mock: if True, uses text input instead of microphone.
        """
        self.mock = mock
        if not mock:
            self.recognizer = sr.Recognizer()
            self.microphone = sr.Microphone()

    def listen(self):
        """
        Listens for a voice command and returns the recognized text.
        """
        if self.mock:
            return input("Enter command (simulating voice): ").lower()

        try:
            with self.microphone as source:
                print("Listening...")
                self.recognizer.adjust_for_ambient_noise(source)
                audio = self.recognizer.listen(source, timeout=5)

            command = self.recognizer.recognize_google(audio)
            print(f"User said: {command}")
            return command.lower()
        except sr.WaitTimeoutError:
            return ""
        except sr.UnknownValueError:
            return ""
        except Exception as e:
            print(f"Error in STT: {e}")
            return ""

if __name__ == "__main__":
    stt = SpeechToText(mock=True)
    cmd = stt.listen()
    print(f"Recognized: {cmd}")
