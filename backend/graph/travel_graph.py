from typing import TypedDict

from langgraph.graph import StateGraph, START, END

from agents.destination_agent import DestinationAgent
from agents.food_agent import FoodAgent
from agents.budget_agent import BudgetAgent
from agents.itinerary_agent import ItineraryAgent


class TravelState(TypedDict):
    city: str
    budget: float
    days: int

    destinations: str
    food: str
    budget_plan: str
    itinerary: str


destination_agent = DestinationAgent()
food_agent = FoodAgent()
budget_agent = BudgetAgent()
itinerary_agent = ItineraryAgent()


def destination_node(state: TravelState):

    destinations = destination_agent.run(
        state["city"]
    )

    return {
        "destinations": destinations
    }


def food_node(state: TravelState):

    food = food_agent.run(
        state["city"]
    )

    return {
        "food": food
    }


def budget_node(state: TravelState):

    budget_plan = budget_agent.run(
        state["budget"],
        state["days"]
    )

    return {
        "budget_plan": budget_plan
    }


def itinerary_node(state: TravelState):

    itinerary = itinerary_agent.run(
        city=state["city"],
        days=state["days"],
        budget=state["budget"],
        destinations=state["destinations"],
        food=state["food"],
        budget_plan=state["budget_plan"],
    )

    return {
        "itinerary": itinerary
    }


workflow = StateGraph(TravelState)

workflow.add_node("destination", destination_node)
workflow.add_node("food", food_node)
workflow.add_node("budget", budget_node)
workflow.add_node("itinerary", itinerary_node)

workflow.add_edge(START, "destination")
workflow.add_edge("destination", "food")
workflow.add_edge("food", "budget")
workflow.add_edge("budget", "itinerary")
workflow.add_edge("itinerary", END)

travel_graph = workflow.compile()