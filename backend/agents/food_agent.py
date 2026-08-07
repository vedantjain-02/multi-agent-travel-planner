import os

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()


class FoodAgent:

    def __init__(self):
        self.llm = ChatOpenAI(
            model="llama-3.3-70b-versatile",
            temperature=0.5,
            api_key=os.getenv("GROQ_API_KEY"),
            base_url="https://api.groq.com/openai/v1",
        )

    def run(self, city: str) -> str:
        prompt = f"""
You are a local food expert and travel food advisor.

The user is traveling to: {city}

Recommend the best local food experiences in this city.

Include:

1. Famous local dishes
2. Must-try street foods
3. Popular restaurants or food areas
4. What each food is known for
5. Approximate price range in Indian Rupees

Keep the recommendations practical for a tourist.
Do not invent highly specific restaurant details if you are uncertain.
"""

        response = self.llm.invoke(prompt)

        return response.content