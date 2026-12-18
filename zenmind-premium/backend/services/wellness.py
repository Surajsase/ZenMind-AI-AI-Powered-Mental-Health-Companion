from core.llm import get_llm

class WellnessService:
    def __init__(self):
        self.llm = get_llm()

    async def generate_meditation(self, user_goal: str, duration: int = 5):
        prompt = f"""Create a {duration}-minute personalized meditation script for: {user_goal}.
        The script should include:
        1. Breathing instructions.
        2. Visualizations.
        3. A calming closing affirmation.
        
        Keep the tone soothing, gentle, and slow-paced.
        Include markers like [PAUSE 10s] for timing.
        """
        
        script = self.llm.invoke(prompt).content
        return {
            "title": f"{duration}-Minute Relief for {user_goal}",
            "script": script,
            "visual_pacing": "slow_breathing_circle",
            "duration": duration
        }

    async def panic_mode(self):
        return {
            "immediate_action": "Inhale for 4, Hold for 4, Exhale for 8.",
            "grounding": "Name 5 things you see, 4 things you can touch, 3 things you hear...",
            "message": "You are safe. This feeling is temporary. Breathe with the circle."
        }

wellness_service = WellnessService()
