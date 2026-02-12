import pytesseract
from PIL import Image
import re

class PrescriptionReader:
    def __init__(self):
        """
        Initializes the OCR Prescription Reader.
        """
        pass

    def read(self, image_path):
        """
        Reads a prescription image and extracts text.
        """
        try:
            image = Image.open(image_path)
            text = pytesseract.image_to_string(image)
            return text
        except Exception as e:
            print(f"Error in OCR: {e}")
            return ""

    def parse_prescription(self, text):
        """
        Parses medicine name and dosage from text.
        Example: "Tab Metformin 500mg OD"
        """
        lines = text.split('\n')
        parsed_data = []

        # Simple regex for medicine and dosage
        # Looking for things like "Tab Name 500mg" or "Name 10mg"
        pattern = r"(\w+)\s+(\d+(?:mg|g|ml))"

        for line in lines:
            matches = re.findall(pattern, line, re.IGNORECASE)
            for match in matches:
                name, dosage = match
                # Check for frequency like OD, BD, TDS
                frequency = "once daily"
                if "BD" in line.upper() or "TWICE DAILY" in line.upper():
                    frequency = "twice daily"
                elif "TDS" in line.upper() or "THREE TIMES" in line.upper():
                    frequency = "three times daily"

                parsed_data.append({
                    'name': name,
                    'dosage': dosage,
                    'frequency': frequency
                })

        return parsed_data

    def explain_medicine(self, medicine_info):
        """
        Provides a simple explanation of what the medicine is for.
        (Mock database for now)
        """
        knowledge_base = {
            "metformin": "It helps control blood sugar levels.",
            "paracetamol": "It helps reduce fever and pain.",
            "aspirin": "It is used to reduce pain, fever, or inflammation.",
            "amoxicillin": "It is an antibiotic used to treat bacterial infections."
        }

        name = medicine_info['name'].lower()
        explanation = knowledge_base.get(name, "I'm not sure exactly what this is for, but please follow your doctor's instructions.")

        return f"You need to take {medicine_info['name']}, {medicine_info['dosage']}, {medicine_info['frequency']}. {explanation}"

if __name__ == "__main__":
    # Test with mock text
    reader = PrescriptionReader()
    mock_text = "Tab Metformin 500mg OD\nParacetamol 650mg BD"
    parsed = reader.parse_prescription(mock_text)
    for item in parsed:
        print(reader.explain_medicine(item))
