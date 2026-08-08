"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Check,
  Loader2,
  Map,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";

const AGENT_STEPS = [
  { label: "Destination Agent", description: "Finding the best places to visit", icon: Map },
  { label: "Food Agent", description: "Discovering local dishes", icon: UtensilsCrossed },
  { label: "Budget Agent", description: "Planning your spending", icon: Wallet },
  { label: "Itinerary Agent", description: "Building your day-wise plan", icon: CalendarDays },
] as const;

const STEP_INTERVAL_MS = 1600;

export default function LoadingState() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((current) => (current + 1) % AGENT_STEPS.length);
    }, STEP_INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-3xl border border-stone-200/80 bg-white p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] sm:p-10"
    >
      <div className="mx-auto mb-8 flex max-w-md flex-col items-center text-center">
        <span className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <span className="absolute inset-0 animate-ping rounded-2xl bg-indigo-200/60" />
          <Loader2 className="relative h-6 w-6 animate-spin" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-semibold tracking-tight text-stone-900">
          Our AI travel agents are planning your trip...
        </h3>
        <p className="mt-1.5 text-sm text-stone-500">
          This usually takes a few seconds. Please keep this tab open.
        </p>
      </div>

      <ol className="mx-auto max-w-lg space-y-3">
        {AGENT_STEPS.map((step, index) => {
          const StepIcon = step.icon;
          const isActive = index === activeStep;
          const isDone = !isActive && index < activeStep;

          return (
            <li
              key={step.label}
              className={`flex items-center gap-3.5 rounded-2xl border px-4 py-3 transition-colors duration-300 ${
                isActive
                  ? "border-indigo-200 bg-indigo-50/60"
                  : "border-stone-200/80 bg-white"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : isDone
                      ? "bg-emerald-100 text-emerald-600"
                      : "bg-stone-100 text-stone-400"
                }`}
              >
                {isDone ? (
                  <Check className="h-4.5 w-4.5" aria-hidden="true" />
                ) : (
                  <StepIcon className="h-4.5 w-4.5" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={`text-sm font-semibold ${
                    isActive ? "text-indigo-700" : "text-stone-800"
                  }`}
                >
                  {step.label}
                </p>
                <p className="truncate text-xs text-stone-500">
                  {step.description}
                </p>
              </div>
              {isActive ? (
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-indigo-500" />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
