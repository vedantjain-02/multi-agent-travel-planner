import { ArrowDown, ArrowRight, CalendarDays, Map, UtensilsCrossed, Wallet } from "lucide-react";

const AGENTS = [
  {
    name: "Destination Agent",
    description: "Finds the best places and attractions.",
    icon: Map,
    iconClassName: "bg-sky-50 text-sky-600",
  },
  {
    name: "Food Agent",
    description: "Recommends local dishes and food experiences.",
    icon: UtensilsCrossed,
    iconClassName: "bg-amber-50 text-amber-600",
  },
  {
    name: "Budget Agent",
    description: "Creates a realistic spending plan.",
    icon: Wallet,
    iconClassName: "bg-emerald-50 text-emerald-600",
  },
  {
    name: "Itinerary Agent",
    description: "Combines everything into a day-wise itinerary.",
    icon: CalendarDays,
    iconClassName: "bg-indigo-50 text-indigo-600",
  },
] as const;

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-t border-stone-200/70 bg-white"
    >
      <div className="app-container py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-indigo-600">
            How it works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Four specialized AI agents, one perfect plan
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600">
            Each agent focuses on one part of your trip, then the results are
            combined into a single personalized travel plan.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AGENTS.map((agent, index) => {
            const AgentIcon = agent.icon;
            const isLast = index === AGENTS.length - 1;

            return (
              <li key={agent.name} className="relative">
                <div className="flex h-full flex-col rounded-3xl border border-stone-200/80 bg-stone-50/60 p-6">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${agent.iconClassName}`}
                  >
                    <AgentIcon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-stone-400">
                    Agent {index + 1}
                  </p>
                  <h3 className="mt-1 text-base font-semibold tracking-tight text-stone-900">
                    {agent.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {agent.description}
                  </p>
                </div>

                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-5 top-1/2 hidden -translate-y-1/2 text-stone-300 lg:block"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </span>
                ) : null}

                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none mt-3 flex justify-center text-stone-300 lg:hidden"
                  >
                    <ArrowDown className="h-5 w-5" />
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
