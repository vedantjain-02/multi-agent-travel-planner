import {
  CalendarDays,
  Compass,
  Globe2,
  Landmark,
  Mountain,
  Palmtree,
  Plane,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";

import TripPlanner from "@/components/TripPlanner";

const AGENTS = [
  {
    label: "Destination",
    icon: Landmark,
    className: "bg-sky-50 text-sky-600 border-sky-100",
  },
  {
    label: "Food",
    icon: UtensilsCrossed,
    className: "bg-amber-50 text-amber-600 border-amber-100",
  },
  {
    label: "Budget",
    icon: Wallet,
    className: "bg-emerald-50 text-emerald-600 border-emerald-100",
  },
  {
    label: "Itinerary",
    icon: CalendarDays,
    className: "bg-indigo-50 text-indigo-600 border-indigo-100",
  },
];

export default function Hero() {
  return (
    <section id="plan-trip" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-24 right-[-10%] h-96 w-96 rounded-full bg-indigo-100/70 blur-3xl" />
        <div className="absolute top-40 left-[-12%] h-80 w-80 rounded-full bg-teal-100/60 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.05)_1px,transparent_0)] bg-[size:28px_28px] opacity-40" />

        <div className="absolute left-[6%] top-24 hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/60 bg-white/70 shadow-lg backdrop-blur lg:flex animate-[float_7s_ease-in-out_infinite]">
          <Plane className="h-7 w-7 text-indigo-500" aria-hidden="true" />
        </div>
        <div className="absolute right-[7%] top-40 hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/60 bg-white/70 shadow-lg backdrop-blur lg:flex animate-[float_8s_ease-in-out_infinite] [animation-delay:1.2s]">
          <Compass className="h-6 w-6 text-teal-500" aria-hidden="true" />
        </div>
        <div className="absolute bottom-12 left-[11%] hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/60 bg-white/70 shadow-lg backdrop-blur lg:flex animate-[float_9s_ease-in-out_infinite] [animation-delay:2.4s]">
          <Mountain className="h-6 w-6 text-emerald-500" aria-hidden="true" />
        </div>
        <div className="absolute bottom-20 right-[13%] hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/60 bg-white/70 shadow-lg backdrop-blur lg:flex animate-[float_7.5s_ease-in-out_infinite] [animation-delay:0.6s]">
          <Palmtree className="h-5 w-5 text-amber-500" aria-hidden="true" />
        </div>
      </div>

      <div className="app-container pb-16 pt-14 sm:pb-20 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-4 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm">
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            AI-powered multi-agent travel planning
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
            Plan Your Perfect Trip{" "}
            <span className="text-indigo-600">With AI</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
            One destination. Four AI agents. One perfect itinerary.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {AGENTS.map((agent) => {
              const AgentIcon = agent.icon;

              return (
                <span
                  key={agent.label}
                  className={`inline-flex items-center gap-1.5 rounded-full border bg-white px-3.5 py-1.5 text-xs font-semibold shadow-sm ${agent.className}`}
                >
                  <AgentIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {agent.label}
                </span>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-10 w-full sm:mt-12">
          <TripPlanner />
        </div>
      </div>
    </section>
  );
}
