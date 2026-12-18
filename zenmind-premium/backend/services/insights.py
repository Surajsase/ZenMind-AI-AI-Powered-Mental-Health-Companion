import numpy as np
from datetime import datetime, timedelta

class InsightEngine:
    def __init__(self):
        pass

    async def analyze_trends(self, mood_data: list, journal_entries: list):
        """
        mood_data: list of scores (0-100)
        journal_entries: list of sentiment scores
        """
        # Simple trend analysis
        if len(mood_data) < 3:
            return {"status": "Gathering more data...", "recommendation": "Keep tracking for 3 more days."}

        trend = np.polyfit(range(len(mood_data)), mood_data, 1)[0]
        
        insight = "Your emotional stability is consistent."
        risk_level = "Low"
        
        if trend < -5:
            insight = "We've noticed a gradual decline in your mood scores over the last few days."
            risk_level = "Moderate - Burnout Risk"
        elif trend > 5:
            insight = "Your mood shows a positive upward trajectory!"
            risk_level = "Low - High Vitality"

        return {
            "insight": insight,
            "risk_level": risk_level,
            "trend_score": float(trend),
            "generated_at": datetime.now().isoformat()
        }

insight_engine = InsightEngine()
