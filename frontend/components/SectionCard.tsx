import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type SectionCardProps = {
  id?: string;
  icon: LucideIcon;
  iconClassName: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export default function SectionCard({
  id,
  icon: Icon,
  iconClassName,
  title,
  subtitle,
  children,
}: SectionCardProps) {
  return (
    <section
      id={id}
      className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-8"
    >
      <header className="mb-6 flex items-start gap-4">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${iconClassName}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-stone-900 sm:text-xl">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-0.5 text-sm text-stone-500">{subtitle}</p>
          ) : null}
        </div>
      </header>
      {children}
    </section>
  );
}
