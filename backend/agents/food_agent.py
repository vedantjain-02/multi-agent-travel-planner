from config import create_groq_llm


class FoodAgent:

    def __init__(self):
        self.llm = create_groq_llm(temperature=0.5)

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
