from fastapi import FastAPI
from schemas import TravelRequest
from graph.travel_graph import travel_graph
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Multi-Agent Travel Planner",
    description="AI-powered multi-agent travel planning system",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "Multi-Agent Travel Planner API is running"
    }


@app.post("/generate-trip")
def generate_trip(request: TravelRequest):

    result = travel_graph.invoke({
        "city": request.city,
        "budget": request.budget,
        "days": request.days,
        "destinations": "",
        "food": "",
        "budget_plan": "",
        "itinerary": "",
    })

    return {
        "city": result["city"],
        "budget": result["budget"],
        "days": result["days"],
        "destinations": result["destinations"],
        "food": result["food"],
        "budget_plan": result["budget_plan"],
        "itinerary": result["itinerary"],
    }