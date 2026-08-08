import { Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200/70 bg-white">
      <div className="app-container flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <div className="flex items-center gap-2 text-stone-700">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Compass className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold">TripAI</span>
          <span className="text-stone-400">—</span>
          <span className="text-sm text-stone-500">
            Your AI-powered travel planning assistant.
          </span>
        </div>
      </div>
    </footer>
  );
}
