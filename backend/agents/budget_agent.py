from config import create_groq_llm


class BudgetAgent:

    def __init__(self):
        self.llm = create_groq_llm(temperature=0.3)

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
- Use Indian Rupees and show every amount as a concrete number.
- Choose exactly one canonical total estimated expenditure.
- Make the five category totals add up exactly to that canonical total.
- Calculate remaining budget as total budget minus canonical total expenditure.
- Calculate approximate daily spending as canonical total expenditure divided by the trip duration.
- Repeat the same canonical figures consistently; do not provide alternative totals or ranges.
- Make the plan practical for a normal tourist.
- Format the result with Markdown headings and a table when useful.
"""

        response = self.llm.invoke(prompt)

        return response.content
