from pydantic import BaseModel, Field

class TravelRequest(BaseModel):
    city: str = Field(..., min_length=2)
    budget: float = Field(..., gt=0)
    days: int = Field(..., gt=0, le=30)