import type { TravelRequest, TravelResponse } from "@/types/travel";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function generateTrip(
  request: TravelRequest,
): Promise<TravelResponse> {
  if (!API_URL) {
    throw new Error(
      "NEXT_PUBLIC_API_URL is not configured. Create a .env.local file in the frontend folder.",
    );
  }

  const response = await fetch(`${API_URL}/generate-trip`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(
      `Travel plan request failed with status ${response.status}`,
    );
  }

  return (await response.json()) as TravelResponse;
}
