"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { CalendarDays, Loader2, MapPin, Sparkles, Wallet } from "lucide-react";

import type { TravelRequest } from "@/types/travel";

type TravelFormProps = {
  onSubmit: (request: TravelRequest) => void;
  isLoading: boolean;
  disabled?: boolean;
};

type FieldErrors = {
  city?: string;
  budget?: string;
  days?: string;
};

const inputBase =
  "w-full rounded-xl border bg-white px-3.5 py-3 text-[15px] text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:ring-2";

function errorClass(hasError: boolean) {
  return hasError
    ? "border-red-300 focus:border-red-400 focus:ring-red-100"
    : "border-stone-200 focus:border-indigo-400 focus:ring-indigo-100";
}

export default function TravelForm({
  onSubmit,
  isLoading,
  disabled,
}: TravelFormProps) {
  const [city, setCity] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (!city.trim()) {
      nextErrors.city = "Please enter a destination city.";
    } else if (city.trim().length < 2) {
      nextErrors.city = "City name must be at least 2 characters.";
    }

    const parsedBudget = Number(budget);
    if (!budget.trim()) {
      nextErrors.budget = "Please enter a budget.";
    } else if (Number.isNaN(parsedBudget) || parsedBudget <= 0) {
      nextErrors.budget = "Budget must be greater than 0.";
    }

    const parsedDays = Number(days);
    if (!days.trim()) {
      nextErrors.days = "Please enter the number of days.";
    } else if (
      Number.isNaN(parsedDays) ||
      !Number.isInteger(parsedDays) ||
      parsedDays <= 0
    ) {
      nextErrors.days = "Days must be a whole number greater than 0.";
    } else if (parsedDays > 30) {
      nextErrors.days = "Days cannot exceed 30.";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isLoading) return;

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      city: city.trim(),
      budget: Number(budget),
      days: Number(days),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)] sm:p-8"
    >
      <div className="mb-6 flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-base font-semibold tracking-tight text-stone-900">
            Plan your trip
          </h2>
          <p className="text-sm text-stone-500">
            Answer these three questions to get started
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="city"
            className="mb-1.5 block text-sm font-medium text-stone-700"
          >
            Destination / City
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
              <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <input
              id="city"
              name="city"
              type="text"
              autoComplete="off"
              placeholder="e.g. Jaipur, Udaipur, Goa"
              value={city}
              onChange={(event) => {
                setCity(event.target.value);
                if (errors.city) {
                  setErrors((prev) => ({ ...prev, city: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? "city-error" : undefined}
              className={`${inputBase} ${errorClass(Boolean(errors.city))} pl-11`}
            />
          </div>
          {errors.city ? (
            <p id="city-error" role="alert" className="mt-1.5 text-sm text-red-600">
              {errors.city}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="budget"
            className="mb-1.5 block text-sm font-medium text-stone-700"
          >
            Budget in INR
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
              <Wallet className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <input
              id="budget"
              name="budget"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              placeholder="e.g. 15000"
              value={budget}
              onChange={(event) => {
                setBudget(event.target.value);
                if (errors.budget) {
                  setErrors((prev) => ({ ...prev, budget: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={errors.budget ? "budget-error" : undefined}
              className={`${inputBase} ${errorClass(Boolean(errors.budget))} pl-11`}
            />
          </div>
          {errors.budget ? (
            <p id="budget-error" role="alert" className="mt-1.5 text-sm text-red-600">
              {errors.budget}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="days"
            className="mb-1.5 block text-sm font-medium text-stone-700"
          >
            Number of Days
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
              <CalendarDays className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <input
              id="days"
              name="days"
              type="number"
              inputMode="numeric"
              min={1}
              max={30}
              step={1}
              placeholder="e.g. 3"
              value={days}
              onChange={(event) => {
                setDays(event.target.value);
                if (errors.days) {
                  setErrors((prev) => ({ ...prev, days: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.days)}
              aria-describedby={errors.days ? "days-error" : undefined}
              className={`${inputBase} ${errorClass(Boolean(errors.days))} pl-11`}
            />
          </div>
          {errors.days ? (
            <p id="days-error" role="alert" className="mt-1.5 text-sm text-red-600">
              {errors.days}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || disabled}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-300"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
            Planning your trip...
          </>
        ) : (
          <>
            <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
            Generate Travel Plan
          </>
        )}
      </button>
    </form>
  );
}
