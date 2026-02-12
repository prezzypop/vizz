import datetime

class ReminderSystem:
    def __init__(self):
        """
        Initializes the Reminder System.
        """
        self.reminders = []

    def add_reminder(self, medicine_name, dosage, frequency):
        """
        Adds a reminder to the list.
        """
        reminder = {
            'name': medicine_name,
            'dosage': dosage,
            'frequency': frequency,
            'added_at': datetime.datetime.now()
        }
        self.reminders.append(reminder)
        print(f"Reminder added for {medicine_name}.")

    def get_upcoming_reminders(self):
        """
        Returns a list of upcoming reminders.
        For simulation, we'll just return all for now.
        """
        return self.reminders

    def check_reminders(self):
        """
        Checks if any reminders are due.
        In a real app, this would run in a background thread.
        """
        # Simulation: Just return a message if any reminders exist
        if self.reminders:
            due_reminders = []
            for r in self.reminders:
                # Mock logic: say everything is due for the sake of demonstration
                due_reminders.append(f"It's time to take your {r['name']}.")
            return due_reminders
        return []

if __name__ == "__main__":
    scheduler = ReminderSystem()
    scheduler.add_reminder("Metformin", "500mg", "once daily")
    print(scheduler.check_reminders())
