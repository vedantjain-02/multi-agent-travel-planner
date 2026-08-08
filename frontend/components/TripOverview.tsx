import { CalendarDays, MapPin, Wallet } from "lucide-react";

import type { TravelResponse } from "@/types/travel";

type TripOverviewProps = {
  trip: TravelResponse;
};

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function TripOverview({ trip }: TripOverviewProps) {
  const stats = [
    {
      label: "Destination",
      value: trip.city,
      icon: MapPin,
      iconClassName: "bg-teal-50 text-teal-600",
    },
    {
      label: "Total Budget",
      value: formatINR(trip.budget),
      icon: Wallet,
      iconClassName: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Duration",
      value: `${trip.days} day${trip.days === 1 ? "" : "s"}`,
      icon: CalendarDays,
      iconClassName: "bg-indigo-50 text-indigo-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
      {stats.map((stat) => {
        const StatIcon = stat.icon;

        return (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
          >
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ring-black/5 ${stat.iconClassName}`}
            >
              <StatIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-stone-400">
                {stat.label}
              </p>
              <p className="truncate text-lg font-bold tracking-tight text-stone-900">
                {stat.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
