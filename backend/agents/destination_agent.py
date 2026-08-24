from config import create_groq_llm


class DestinationAgent:

    def __init__(self):
        self.llm = create_groq_llm(temperature=0.4)

    def run(self, city: str) -> str:
        prompt = f"""
You are a professional travel destination expert.

The user wants to travel to: {city}

Recommend the best attractions and places to visit in this city.

For each place, provide:
- Name
- Short description
- Why it is worth visiting
- Recommended visiting time

Give practical and concise recommendations.
"""

        response = self.llm.invoke(prompt)

        return response.content
