import { Clock, MapPin, Sparkles } from "lucide-react";

import AIText from "@/components/AIText";
import PlaceImage from "@/components/PlaceImage";
import SectionCard from "@/components/SectionCard";
import { parseDestinations } from "@/lib/parsers";

type DestinationSectionProps = {
  content: string;
  city: string;
};

export default function DestinationSection({
  content,
  city,
}: DestinationSectionProps) {
  const { intro, destinations } = parseDestinations(content);

  if (destinations.length === 0) {
    return (
      <SectionCard
        icon={MapPin}
        iconClassName="bg-sky-50 text-sky-600"
        title="Places to Visit"
        subtitle="Top attractions and experiences recommended by the Destination Agent"
      >
        <AIText content={content} />
      </SectionCard>
    );
  }

  return (
    <SectionCard
      icon={MapPin}
      iconClassName="bg-sky-50 text-sky-600"
      title="Places to Visit"
      subtitle="Top attractions and experiences recommended by the Destination Agent"
    >
      {intro ? <AIText content={intro} className="mb-6" /> : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 sm:gap-6">
        {destinations.map((destination) => (
          <article
            key={destination.name}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <PlaceImage
              placeName={destination.name}
              city={city}
              alt={destination.name}
              className="aspect-[4/3]"
            />
            <div className="flex flex-1 flex-col gap-2.5 p-5">
              <h4 className="flex items-center gap-1.5 text-[15px] font-semibold tracking-tight text-stone-900">
                <MapPin
                  className="h-4 w-4 shrink-0 text-sky-500"
                  aria-hidden="true"
                />
                {destination.name}
              </h4>

              {destination.shortDescription ? (
                <p className="text-sm leading-relaxed text-stone-600">
                  {destination.shortDescription}
                </p>
              ) : null}

              {destination.whyVisit ? (
                <p className="flex items-start gap-1.5 text-sm leading-relaxed text-stone-500">
                  <Sparkles
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                  {destination.whyVisit}
                </p>
              ) : null}

              {destination.visitingTime ? (
                <p className="mt-auto flex items-start gap-1.5 border-t border-stone-100 pt-3 text-xs font-medium text-stone-500">
                  <Clock
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-400"
                    aria-hidden="true"
                  />
                  {destination.visitingTime}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </SectionCard>
  );
}
