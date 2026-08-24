import logging

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from config import groq_configuration_error
from schemas import TravelRequest

logger = logging.getLogger(__name__)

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
    try:
        from graph.travel_graph import travel_graph

        result = travel_graph.invoke({
            "city": request.city,
            "budget": request.budget,
            "days": request.days,
            "destinations": "",
            "food": "",
            "budget_plan": "",
            "itinerary": "",
        })
    except ValueError as exc:
        logger.exception("Travel graph configuration error")
        raise HTTPException(
            status_code=503,
            detail=groq_configuration_error(),
        ) from exc
    except Exception as exc:
        logger.exception("Travel graph execution failed")
        raise HTTPException(
            status_code=502,
            detail="The AI provider could not generate the travel plan. Please try again.",
        ) from exc

    return {
        "city": result["city"],
        "budget": result["budget"],
        "days": result["days"],
        "destinations": result["destinations"],
        "food": result["food"],
        "budget_plan": result["budget_plan"],
        "itinerary": result["itinerary"],
    }
