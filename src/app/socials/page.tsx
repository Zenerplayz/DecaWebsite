import { ArrowUpRight, Instagram } from "lucide-react";
import { CHAPTER_LINKS, CHAPTER_PHOTOS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";
import { PhotoShowcase } from "@/components/PhotoShowcase";

export default function SocialsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="@sycamore.deca · 812 Followers · #decadominate"
        title="Chapter Photo Gallery"
        description="Real competition highlights, field trips, guest speakers, and classroom prep pulled from sycamoredeca.com and @sycamore.deca."
      />

      <section className="bg-stone-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border border-ink-900/15 bg-white p-5">
            <div className="flex items-center gap-4">
              <img
                src="/images/ig-profile-logo.jpg"
                alt="Sycamore DECA Instagram profile badge"
                className="h-12 w-12 rounded-full border border-ink-900/15 object-cover"
              />
              <div>
                <p className="text-sm font-bold text-ink-900">
                  Sycamore DECA ({CHAPTER_LINKS.instagramHandle})
                </p>
                <p className="text-xs text-ink-700">
                  The official Instagram for Sycamore DECA · Home to Ohio’s
                  largest chapter
                </p>
              </div>
            </div>
            <a
              href={CHAPTER_LINKS.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-pine-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-pine-800 transition-colors"
            >
              <Instagram className="h-4 w-4 text-gold-400" />
              Follow on Instagram
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <PhotoShowcase photos={CHAPTER_PHOTOS} enableFilter />
        </div>
      </section>
    </div>
  );
}
