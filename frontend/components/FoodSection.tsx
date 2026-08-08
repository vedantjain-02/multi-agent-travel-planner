import { IndianRupee, UtensilsCrossed } from "lucide-react";

import AIText from "@/components/AIText";
import PlaceImage from "@/components/PlaceImage";
import SectionCard from "@/components/SectionCard";
import { parseFood } from "@/lib/parsers";

type FoodSectionProps = {
  content: string;
  city: string;
};

export default function FoodSection({ content, city }: FoodSectionProps) {
  const { intro, sections, items } = parseFood(content);

  if (items.length === 0) {
    return (
      <SectionCard
        icon={UtensilsCrossed}
        iconClassName="bg-amber-50 text-amber-600"
        title="Food & Local Experiences"
        subtitle="Dishes, street food and eateries picked by the Food Agent"
      >
        <AIText content={content} />
      </SectionCard>
    );
  }

  return (
    <SectionCard
      icon={UtensilsCrossed}
      iconClassName="bg-amber-50 text-amber-600"
      title="Food & Local Experiences"
      subtitle="Dishes, street food and eateries picked by the Food Agent"
    >
      {intro ? <AIText content={intro} className="mb-6" /> : null}

      <div className="space-y-8">
        {sections.map((section) => (
          <div key={section.name || "items"}>
            {section.name ? (
              <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-stone-500">
                <span className="h-px w-5 bg-stone-300" aria-hidden="true" />
                {section.name}
              </h4>
            ) : null}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 sm:gap-6">
              {section.items.map((item) => (
                <article
                  key={`${section.name}-${item.name}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <PlaceImage
                    placeName={item.name}
                    city={city}
                    alt={item.name}
                    className="aspect-[4/3]"
                  />
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="text-[15px] font-semibold tracking-tight text-stone-900">
                        {item.name}
                      </h4>
                      {item.price ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                          <IndianRupee
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                          {item.price}
                        </span>
                      ) : null}
                    </div>

                    {item.description ? (
                      <p className="text-sm leading-relaxed text-stone-600">
                        {item.description}
                      </p>
                    ) : null}

                    {item.knownFor ? (
                      <p className="mt-auto text-xs font-medium italic leading-relaxed text-stone-400">
                        Known for {item.knownFor}
                      </p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
