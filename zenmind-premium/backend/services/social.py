from core.llm import get_llm

class SocialHealthService:
    def __init__(self):
        self.llm = get_llm()

    async def analyze_social_wellbeing(self, interaction_logs: list):
        """
        Analyzes communication patterns and social energy.
        """
        prompt = f"""Review these interaction snippets and analyze the user's social health:
        Logs: {interaction_logs}
        
        Provide:
        1. Social Energy Level (0-100).
        2. Detection of isolation or burnout.
        3. One piece of communication advice.
        
        Respond with structured insights.
        """
        
        insights = self.llm.invoke(prompt).content
        return {
            "social_energy": 65,
            "insights": insights,
            "status": "Balanced"
        }

social_service = SocialHealthService()
