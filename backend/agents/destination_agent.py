import os

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()


class DestinationAgent:

    def __init__(self):
        api_key = os.getenv("GROQ_API_KEY")

        if not api_key:
            raise ValueError("GROQ_API_KEY is not configured")

        self.llm = ChatOpenAI(
            model="llama-3.3-70b-versatile",
            temperature=0.4,
            api_key=api_key,
            base_url="https://api.groq.com/openai/v1",
        )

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