export interface TravelRequest {
  city: string;
  budget: number;
  days: number;
}

export interface TravelResponse {
  city: string;
  budget: number;
  days: number;
  destinations: string;
  food: string;
  budget_plan: string;
  itinerary: string;
}

export type RequestStatus = "idle" | "loading" | "success" | "error";
