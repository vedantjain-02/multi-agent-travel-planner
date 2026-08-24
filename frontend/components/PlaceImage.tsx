"use client";

import { ImageOff } from "lucide-react";
import { useEffect, useState } from "react";

import { searchImage } from "@/lib/imageSearch";

type PlaceImageProps = {
  placeName: string;
  city?: string;
  alt?: string;
  className?: string;
};

type ImageStatus = "loading" | "loaded" | "error";

export default function PlaceImage({
  placeName,
  city,
  alt,
  className = "",
}: PlaceImageProps) {
  const [src, setSrc] = useState<string | null>(null);
  const [status, setStatus] = useState<ImageStatus>("loading");

  useEffect(() => {
    let cancelled = false;

    void searchImage(placeName, city).then((result) => {
      if (cancelled) return;

      if (result) {
        setSrc(result);
        setStatus("loaded");
      } else {
        setSrc(null);
        setStatus("error");
      }
    });

    return () => {
      cancelled = true;
    };
  }, [placeName, city]);

  return (
    <div className={`relative overflow-hidden bg-stone-100 ${className}`}>
      {status === "loading" ? (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-stone-200 via-stone-100 to-stone-200" />
      ) : status === "loaded" && src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? placeName}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          onError={() => {
            setSrc(null);
            setStatus("error");
          }}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-stone-100 to-indigo-50 p-4 text-center">
          <ImageOff className="h-6 w-6 text-stone-400" aria-hidden="true" />
          <p className="text-xs font-medium text-stone-500">{placeName}</p>
        </div>
      )}
    </div>
  );
}
