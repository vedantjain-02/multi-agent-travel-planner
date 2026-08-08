import { Compass, Sparkles } from "lucide-react";

const NAV_LINKS = [
  { href: "#plan-trip", label: "Plan Trip" },
  { href: "#how-it-works", label: "How It Works" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-stone-50/80 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="app-container flex h-16 items-center justify-between"
      >
        <a
          href="#"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-stone-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          TripAI
        </a>

        <div className="flex items-center gap-2 sm:gap-6">
          <ul className="flex items-center gap-1 sm:gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition hover:bg-stone-200/60 hover:text-stone-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <span className="hidden items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 sm:inline-flex">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            AI Powered
          </span>
        </div>
      </nav>
    </header>
  );
}
