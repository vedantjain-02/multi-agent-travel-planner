from config import create_groq_llm


class ItineraryAgent:

    def __init__(self):
        self.llm = create_groq_llm(temperature=0.5)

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
8. Treat the BUDGET AGENT figures as canonical.
9. Repeat the budget agent's canonical total expenditure, remaining budget, and daily spending figures exactly.
10. Do not invent a different total, remaining amount, daily amount, or conflicting category totals.
11. Ensure the sum of daily spending does not exceed the canonical total expenditure.

Return a clean and well-structured itinerary using Markdown headings, lists, and tables when useful.
"""

        response = self.llm.invoke(prompt)

        return response.content
