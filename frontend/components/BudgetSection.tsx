import {
  Bed,
  Bus,
  CalendarDays,
  PiggyBank,
  ShoppingBag,
  Ticket,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import AIText from "@/components/AIText";
import SectionCard from "@/components/SectionCard";
import { parseBudget } from "@/lib/parsers";
import type { BudgetCategory } from "@/lib/parsers";

type BudgetSectionProps = {
  content: string;
};

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(value);

const cleanAmount = (raw: string) => raw.replace(/\.0(?![.\d])/g, "");

function categoryConfig(name: string): {
  icon: LucideIcon;
  iconClassName: string;
} {
  const normalized = name.toLowerCase();

  if (/accommodation|hotel|stay/.test(normalized)) {
    return { icon: Bed, iconClassName: "bg-indigo-50 text-indigo-600" };
  }

  if (/food|dining|restaurant|meal/.test(normalized)) {
    return { icon: UtensilsCrossed, iconClassName: "bg-amber-50 text-amber-600" };
  }

  if (/transport|cab|auto|travel/.test(normalized)) {
    return { icon: Bus, iconClassName: "bg-sky-50 text-sky-600" };
  }

  if (/sight|activit|entrance|ticket/.test(normalized)) {
    return { icon: Ticket, iconClassName: "bg-violet-50 text-violet-600" };
  }

  if (/misc|other|souvenir/.test(normalized)) {
    return { icon: ShoppingBag, iconClassName: "bg-stone-100 text-stone-600" };
  }

  return { icon: Wallet, iconClassName: "bg-emerald-50 text-emerald-600" };
}

function CategoryCard({ category }: { category: BudgetCategory }) {
  const { icon: CategoryIcon, iconClassName } = categoryConfig(category.name);
  const hasAmount =
    category.amount !== null || category.amountRaw.length > 0;

  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
        >
          <CategoryIcon className="h-5 w-5" aria-hidden="true" />
        </span>
        {hasAmount ? (
          <p className="text-lg font-bold tracking-tight text-stone-900">
            ₹
            {category.amount !== null
              ? formatINR(category.amount)
              : cleanAmount(category.amountRaw)}
          </p>
        ) : null}
      </div>
      <div>
        <h4 className="text-sm font-semibold tracking-tight text-stone-900">
          {category.name}
        </h4>
        {category.detail ? (
          <p className="mt-1 text-sm leading-relaxed text-stone-500">
            {category.detail}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export default function BudgetSection({ content }: BudgetSectionProps) {
  const { intro, categories, summary, closing } = parseBudget(content);

  if (categories.length === 0) {
    return (
      <SectionCard
        icon={Wallet}
        iconClassName="bg-emerald-50 text-emerald-600"
        title="Budget Breakdown"
        subtitle="Estimated spending plan created by the Budget Agent"
      >
        <AIText content={content} />
      </SectionCard>
    );
  }

  const summaryStats = [
    {
      label: "Total Estimated Expenditure",
      value: summary.totalExpenditure,
      icon: Wallet,
      iconClassName: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Remaining Budget",
      value: summary.remainingBudget,
      icon: PiggyBank,
      iconClassName: "bg-teal-50 text-teal-600",
    },
    {
      label: "Approximate Daily Spending",
      value: summary.dailySpending,
      icon: CalendarDays,
      iconClassName: "bg-sky-50 text-sky-600",
    },
  ];

  const hasSummary = summaryStats.some((stat) => stat.value !== null);

  return (
    <SectionCard
      icon={Wallet}
      iconClassName="bg-emerald-50 text-emerald-600"
      title="Budget Breakdown"
      subtitle="Estimated spending plan created by the Budget Agent"
    >
      {intro ? <AIText content={intro} className="mb-6" /> : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {categories.map((category) => (
          <CategoryCard key={category.name} category={category} />
        ))}
      </div>

      {hasSummary ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {summaryStats.map((stat) => {
            if (!stat.value) return null;

            const StatIcon = stat.icon;

            return (
              <div
                key={stat.label}
                className="flex items-center gap-3 rounded-2xl border border-stone-200/80 bg-stone-50/60 p-4"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.iconClassName}`}
                >
                  <StatIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                    {stat.label}
                  </p>
                  <p className="truncate text-sm font-semibold text-stone-900">
                    {cleanAmount(stat.value)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      {closing ? <AIText content={closing} className="mt-6" /> : null}
    </SectionCard>
  );
}
