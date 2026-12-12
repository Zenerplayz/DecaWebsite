"use client";

import { useState } from "react";
import { X, ArrowUpRight, Camera } from "lucide-react";
import type { ChapterPhoto } from "@/data/chapter";

interface PhotoShowcaseProps {
  photos: ChapterPhoto[];
  enableFilter?: boolean;
}

const CATEGORIES: Array<"All" | ChapterPhoto["category"]> = [
  "All",
  "Competition",
  "Chapter Life",
  "Travel & Speakers",
  "Leadership",
];

export function PhotoShowcase({ photos, enableFilter = false }: PhotoShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ChapterPhoto["category"]>("All");
  const [activePhoto, setActivePhoto] = useState<ChapterPhoto | null>(null);

  const visiblePhotos =
    selectedCategory === "All"
      ? photos
      : photos.filter((p) => p.category === selectedCategory);

  return (
    <>
      {enableFilter && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-sm border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "border-pine-900 bg-pine-900 text-white"
                    : "border-ink-900/15 bg-white text-ink-700 hover:border-pine-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePhotos.map((photo, index) => {
          const isWideHeroFeature = !enableFilter && index === 0;
          const isTopRowCompanion = !enableFilter && index === 1;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              className={`group relative flex flex-col overflow-hidden border border-ink-900/15 bg-white text-left transition-colors hover:border-pine-900 ${
                isWideHeroFeature ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-pine-950 ${
                  isWideHeroFeature
                    ? "aspect-[16/9] lg:aspect-auto lg:h-[360px]"
                    : isTopRowCompanion
                      ? "aspect-[4/3] lg:aspect-auto lg:h-[360px]"
                      : "aspect-[4/3]"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className={`h-full w-full object-cover ${
                    photo.objectPosition ?? "object-center"
                  } transition-transform duration-500 group-hover:scale-[1.03]`}
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-pine-950/85 via-pine-950/35 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-sm bg-pine-950/85 px-2 py-1 font-mono-label text-[10px] font-semibold uppercase tracking-wider text-gold-400 backdrop-blur-sm">
                    {photo.category}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-white leading-tight">
                      {photo.title}
                    </p>
                    <p className="font-mono-label text-[11px] text-stone-200/85 mt-0.5">
                      {photo.date}
                    </p>
                  </div>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-gold-500 group-hover:text-pine-950">
                    <Camera className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="line-clamp-2 text-xs leading-relaxed text-ink-700">
                  {photo.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-pine-950/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden border border-white/15 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-pine-950/80 text-white hover:bg-gold-500 hover:text-pine-950 transition-colors"
              aria-label="Close photo preview"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="max-h-[70vh] w-full overflow-hidden bg-pine-950 flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between border-t border-stone-200">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                    {activePhoto.category}
                  </span>
                  <span className="text-ink-500">·</span>
                  <span className="font-mono-label text-[11px] text-ink-500">
                    {activePhoto.date}
                  </span>
                </div>
                <h3 className="mt-1 text-lg font-bold text-ink-900">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-ink-700 leading-relaxed">
                  {activePhoto.caption}
                </p>
              </div>

              {activePhoto.instagramUrl && (
                <a
                  href={activePhoto.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-pine-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-pine-800 transition-colors"
                >
                  View on Instagram
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
