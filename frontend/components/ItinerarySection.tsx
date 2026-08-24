import { CalendarDays, Moon, Sunrise, Sunset, Sun } from "lucide-react";

import SectionCard from "@/components/SectionCard";
import AIText from "@/components/AIText";

type ItinerarySectionProps = {
  content: string;
};

type Day = {
  dayNumber: number;
  title: string;
  content: string;
};

type Phase = {
  label: "morning" | "afternoon" | "evening" | "night" | null;
  detail: string;
  text: string;
};

const PHASE_ICONS = {
  morning: Sunrise,
  afternoon: Sun,
  evening: Sunset,
  night: Moon,
} as const;

const PHASE_LABELS = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
  night: "Night",
} as const;

const PHASE_STYLES = {
  morning: "bg-amber-50 text-amber-600",
  afternoon: "bg-orange-50 text-orange-500",
  evening: "bg-fuchsia-50 text-fuchsia-600",
  night: "bg-indigo-50 text-indigo-600",
} as const;

const PHASE_PATTERN =
  /^(morning|afternoon|evening|night)(?:\s+activities?)?\s*(\([^)]*\))?\s*[:.\-]\s*(.*)$/i;

type SplitResult = {
  days: Day[] | null;
  summary: string;
};

function stripMarkdown(line: string): string {
  return line
    .replace(/^#+\s*/, "")
    .replace(/\*\*/g, "")
    .replace(/^\s*[-*•]\s+/, "")
    .trim();
}

function splitIntoDays(content: string): SplitResult {
  const lines = content
    .replace(/\\([|*_])/g, "$1")
    .replace(/<br\s*\/?>(?=\S)/gi, "\n")
    .split(/\r?\n/);
  const days: Day[] = [];
  let summary = "";
  let inSummary = false;

  for (const rawLine of lines) {
    const normalized = stripMarkdown(rawLine);

    if (!inSummary && normalized.match(/^(overall\s+)?(trip|itinerary)\s+summary/i)) {
      inSummary = true;
      summary += `${rawLine}\n`;
      continue;
    }

    if (inSummary) {
      summary += `${rawLine}\n`;
      continue;
    }

    const match = normalized.match(/^day\s+(\d+)/i);

    if (match) {
      const rest = normalized.replace(/^day\s+\d+/i, "").trim();
      const title = rest.replace(/^[:\-–—.]\s*/, "").trim();
      days.push({ dayNumber: parseInt(match[1], 10), title, content: "" });
      continue;
    }

    if (days.length > 0) {
      days[days.length - 1].content += `${rawLine}\n`;
    }
  }

  return { days: days.length > 0 ? days : null, summary: summary.trim() };
}

function stripIndentLine(line: string): string {
  return line.replace(/^[\t ]+/, "");
}

function splitIntoPhases(content: string): Phase[] {
  const lines = content.split(/\r?\n/);
  const phases: Phase[] = [];

  for (const rawLine of lines) {
    const normalized = stripMarkdown(rawLine);
    const match = normalized.match(PHASE_PATTERN);

    if (match) {
      const detail = (match[2] ?? "").replace(/[()]/g, "").trim();

      phases.push({
        label: match[1].toLowerCase() as Phase["label"],
        detail,
        text: match[3] ? `${match[3]}\n` : "",
      });
      continue;
    }

    if (phases.length === 0) {
      phases.push({ label: null, detail: "", text: `${rawLine}\n` });
    } else {
      phases[phases.length - 1].text += `${stripIndentLine(rawLine)}\n`;
    }
  }

  return phases;
}

function DayCard({ day }: { day: Day }) {
  const phases = splitIntoPhases(day.content);
  const labeledPhases = phases.filter(
    (phase): phase is Phase & { label: NonNullable<Phase["label"]> } =>
      phase.label !== null,
  );
  const introPhase = phases[0]?.label === null ? phases[0] : null;
  const hasIntro =
    introPhase !== null && introPhase.text.trim().length > 0;

  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-50/60">
      <header className="flex items-center gap-3 border-b border-stone-200/70 bg-white px-5 py-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white shadow-sm">
          {day.dayNumber}
        </span>
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-indigo-600">
            Day {day.dayNumber}
          </p>
          {day.title ? (
            <h4 className="truncate text-[15px] font-semibold tracking-tight text-stone-900">
              {day.title}
            </h4>
          ) : null}
        </div>
      </header>

      <div className="px-5 py-5">
        {labeledPhases.length === 0 ? (
          <AIText content={day.content} />
        ) : (
          <>
            {hasIntro ? (
              <AIText content={introPhase.text} className="mb-5" />
            ) : null}

            <ol className="relative">
              {labeledPhases.map((phase, index) => {
                const PhaseIcon = PHASE_ICONS[phase.label];
                const isLast = index === labeledPhases.length - 1;

                return (
                  <li
                    key={`${phase.label}-${index}`}
                    className="relative flex gap-4 pb-6 last:pb-0"
                  >
                    {!isLast ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-[22px] top-11 w-px bg-stone-200"
                      />
                    ) : null}
                    <span
                      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${PHASE_STYLES[phase.label]}`}
                    >
                      <PhaseIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <p className="mb-1.5 flex flex-wrap items-baseline gap-x-2 text-sm font-semibold tracking-tight text-stone-900">
                        {PHASE_LABELS[phase.label]}
                        {phase.detail ? (
                          <span className="text-xs font-normal text-stone-500">
                            {phase.detail}
                          </span>
                        ) : null}
                      </p>
                      {phase.text.trim() ? (
                        <AIText content={phase.text} />
                      ) : (
                        <p className="text-sm text-stone-400">—</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </div>
    </article>
  );
}

export default function ItinerarySection({ content }: ItinerarySectionProps) {
  const { days, summary } = splitIntoDays(content);

  return (
    <SectionCard
      icon={CalendarDays}
      iconClassName="bg-indigo-50 text-indigo-600"
      title="Day-wise Itinerary"
      subtitle="A complete day-by-day plan assembled by the Itinerary Agent"
    >
      {days ? (
        <div className="space-y-5">
          {days.map((day) => (
            <DayCard key={day.dayNumber} day={day} />
          ))}
        </div>
      ) : (
        <AIText content={content} />
      )}

      {days && summary ? (
        <div className="mt-6 rounded-2xl border border-indigo-200/70 bg-indigo-50/40 p-5">
          <AIText content={summary} />
        </div>
      ) : null}
    </SectionCard>
  );
}
