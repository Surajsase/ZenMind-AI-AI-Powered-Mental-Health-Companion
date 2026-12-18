from typing import List
from datetime import datetime
from core.llm import get_llm

class WellnessCoach:
    def __init__(self):
        self.llm = get_llm()

    async def get_habit_recommendations(self, user_profile: dict, recent_moods: List[float]):
        """
        Generates micro-habits based on current mood and wellness scores.
        """
        mood_trend = "stable"
        if len(recent_moods) > 1:
            if recent_moods[-1] < recent_moods[-2]:
                mood_trend = "declining"
        
        prompt = f"""As a ZenMind Wellness Coach, suggest 3 highly actionable micro-habits for a user with the following profile:
        - Stress Level: {user_profile.get('stress_level', 'Unknown')}
        - Social Energy: {user_profile.get('social_energy', 'Unknown')}
        - Mood Trend: {mood_trend}
        
        The habits should take less than 5 minutes to complete.
        Respond with a JSON list of habits with fields: 'habit', 'duration', 'benefit'.
        """
        
        response = self.llm.invoke(prompt).content
        # In a real app, we'd use a Pydantic parser
        return response

    async def track_habit(self, user_id: str, habit_type: str, value: float):
        # Logic to save to DB (would be called from a route)
        return {"status": "success", "habit": habit_type, "value": value}

coach_service = WellnessCoach()
