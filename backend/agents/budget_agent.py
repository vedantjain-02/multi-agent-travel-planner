import os

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()


class BudgetAgent:

    def __init__(self):
        self.llm = ChatOpenAI(
            model="llama-3.3-70b-versatile",
            temperature=0.3,
            api_key=os.getenv("GROQ_API_KEY"),
            base_url="https://api.groq.com/openai/v1",
        )

    def run(self, budget: float, days: int) -> str:

        prompt = f"""
You are an expert travel budget planner.

The traveler has:
- Total budget: ₹{budget}
- Trip duration: {days} days

Create a realistic estimated travel budget.

Break the budget into:

1. Accommodation
2. Food
3. Local transportation
4. Sightseeing and activities
5. Miscellaneous expenses

For each category provide:
- Estimated total cost
- Short explanation

Also provide:
- Total estimated expenditure
- Remaining budget
- Approximate daily spending

Important:
- Keep the total estimated expenditure within the user's budget.
- Use Indian Rupees.
- Make the plan practical for a normal tourist.
"""

        response = self.llm.invoke(prompt)

        return response.content