"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PlusCircle } from "lucide-react";

import TravelForm from "@/components/TravelForm";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import TripOverview from "@/components/TripOverview";
import DestinationSection from "@/components/DestinationSection";
import FoodSection from "@/components/FoodSection";
import BudgetSection from "@/components/BudgetSection";
import ItinerarySection from "@/components/ItinerarySection";
import { generateTrip } from "@/lib/api";
import type { RequestStatus, TravelRequest, TravelResponse } from "@/types/travel";

export default function TripPlanner() {
  const [status, setStatus] = useState<RequestStatus>("idle");
  const [trip, setTrip] = useState<TravelResponse | null>(null);
  const [lastRequest, setLastRequest] = useState<TravelRequest | null>(null);

  const formRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const runRequest = useCallback(async (request: TravelRequest) => {
    setStatus("loading");
    setLastRequest(request);
    setTrip(null);

    try {
      const response = await generateTrip(request);
      setTrip(response);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }, []);

  const handleSubmit = useCallback(
    (request: TravelRequest) => {
      if (status === "loading") return;
      void runRequest(request);
    },
    [runRequest, status],
  );

  const handleRetry = useCallback(() => {
    if (lastRequest) {
      void runRequest(lastRequest);
    }
  }, [lastRequest, runRequest]);

  const handleReset = useCallback(() => {
    setStatus("idle");
    setTrip(null);
    setLastRequest(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    if (status === "success" && trip) {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [status, trip]);

  return (
    <div className="flex flex-col gap-6">
      <div ref={formRef} className="mx-auto w-full max-w-2xl">
        <TravelForm
          onSubmit={handleSubmit}
          isLoading={status === "loading"}
        />
      </div>

      {status === "loading" ? <LoadingState /> : null}

      {status === "error" ? (
        <ErrorState
          onRetry={handleRetry}
        />
      ) : null}

      {status === "success" && trip ? (
        <div ref={resultsRef} className="scroll-mt-24">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-indigo-600">
                Your personalized plan
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
                {trip.city} in {trip.days} day{trip.days === 1 ? "" : "s"}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 shadow-sm transition hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              Plan Another Trip
            </button>
          </div>

          <div className="space-y-6">
            <TripOverview trip={trip} />
            <DestinationSection content={trip.destinations} city={trip.city} />
            <FoodSection content={trip.food} city={trip.city} />
            <BudgetSection content={trip.budget_plan} />
            <ItinerarySection content={trip.itinerary} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
