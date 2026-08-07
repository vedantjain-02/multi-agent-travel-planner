import os

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()


class ItineraryAgent:

    def __init__(self):
        self.llm = ChatOpenAI(
            model="llama-3.3-70b-versatile",
            temperature=0.5,
            api_key=os.getenv("GROQ_API_KEY"),
            base_url="https://api.groq.com/openai/v1",
        )

    def run(
        self,
        city: str,
        days: int,
        budget: float,
        destinations: str,
        food: str,
        budget_plan: str,
    ) -> str:

        prompt = f"""
You are an expert travel itinerary planner.

Create a complete {days}-day travel itinerary for {city}.

Traveler's total budget:
₹{budget}

Here are the recommendations from the other travel agents.

DESTINATION AGENT:
{destinations}

FOOD AGENT:
{food}

BUDGET AGENT:
{budget_plan}

Create a practical day-by-day itinerary.

For each day include:

- Morning activities
- Afternoon activities
- Evening activities
- Places to visit
- Food recommendations
- Approximate timing
- Approximate daily spending

Important rules:

1. Do not exceed the total budget.
2. Avoid unnecessary travel between distant places on the same day.
3. Group nearby attractions together.
4. Include local food experiences.
5. Keep the itinerary realistic and comfortable.
6. Use Indian Rupees.
7. End with a short overall trip summary.

Return a clean and well-structured itinerary.
"""

        response = self.llm.invoke(prompt)

        return response.content