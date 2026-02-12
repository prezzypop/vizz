import random

class Companion:
    def __init__(self):
        self.encouragements = [
            "You're doing great.",
            "We're almost there.",
            "The weather sounds lively today.",
            "You're doing amazing.",
            "Keep it up!"
        ]

    def get_navigation_response(self, analyzed_objects, path_clear):
        """
        Generates a friendly response based on analyzed objects.
        """
        if not analyzed_objects:
            if path_clear:
                return f"Path is clear now. You can move forward. {random.choice(self.encouragements)}"
            else:
                return "The path seems a bit blocked. Let's wait for a moment."

        # Prioritize closest objects
        sorted_objs = sorted(analyzed_objects, key=lambda x: x['distance'])
        closest = sorted_objs[0]

        if closest['distance'] < 1.5:
            # Immediate warning
            direction = "right" if closest['position'] == 'left' else "left"
            return f"Hey, there's a {closest['label']} about {closest['distance']} meters ahead. Let's move slightly to the {direction}."

        if closest['distance'] < 3.0:
            # Directional advice
            return f"There's a {closest['label']} {closest['distance']} meters in front of you. You might want to be careful."

        return f"All clear for now. {random.choice(self.encouragements)}"

    def get_greeting(self):
        return "Hi! I'm here with you. Let's go."

    def get_farewell(self):
        return "Alright. I'm here whenever you need me."

if __name__ == "__main__":
    companion = Companion()
    print(companion.get_greeting())
    sample_objs = [{'label': 'person', 'distance': 1.2, 'position': 'center'}]
    print(companion.get_navigation_response(sample_objs, False))
