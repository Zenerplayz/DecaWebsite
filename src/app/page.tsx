import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Instagram } from "lucide-react";
import {
  CHAPTER_LINKS,
  CHAPTER_PHOTOS,
  CHAPTER_STATS,
  CLUSTER_TRACKS,
  SEASON_MILESTONES,
} from "@/data/chapter";
import { getUpcomingEvents } from "@/lib/calendar";
import { PhotoShowcase } from "@/components/PhotoShowcase";

export const revalidate = 300;

export default async function HomePage() {
  const featuredActionPhotos = [
    CHAPTER_PHOTOS.find((p) => p.id === "mini-springs-winners")!,
    CHAPTER_PHOTOS.find((p) => p.id === "blue-jackets")!,
  ];

  const galleryPreviewPhotos = CHAPTER_PHOTOS.filter((p) =>
    ["swag-day", "icdc-portrait-2", "seniors-2026", "deca-camp-2", "speaker-molly"].includes(
      p.id
    )
  );

  const primaryClusters = CLUSTER_TRACKS.slice(0, 4);
  const fifthCluster = CLUSTER_TRACKS[4];

  const { events: liveEvents, synced } = await getUpcomingEvents(4);
  const hasLiveEvents = liveEvents.length > 0;
  const scheduleRows = hasLiveEvents
    ? liveEvents.map((e) => ({
        id: e.id,
        badge: e.badge,
        title: e.title,
        detail: e.location ? `${e.timeLabel} · ${e.location}` : e.timeLabel,
      }))
    : SEASON_MILESTONES;

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-pine-900 text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 lg:grid-cols-12 items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="relative z-10 lg:col-span-5 flex flex-col justify-center">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Great Oaks · Sycamore High School · Cincinnati
            </p>
            <h1 className="mt-3 font-display text-6xl sm:text-7xl lg:text-[5.25rem] font-extrabold uppercase leading-[0.9] tracking-tight text-white">
              Sycamore{" "}
              <br />
              DECA
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-stone-100/85">
              We’re Sycamore High School’s student-run business chapter.
              We practice sales pitches, work through cases and compete
              at district, state and international events.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/join"
                className="inline-flex items-center gap-2 rounded-sm bg-gold-500 px-5 py-3 text-sm font-bold text-pine-950 transition-colors hover:bg-gold-400"
              >
                Join the Chapter
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/compete"
                className="inline-flex items-center gap-2 rounded-sm border border-white/35 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-gold-400 hover:text-gold-400"
              >
                Competition Prep
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-pine-950">
              <Image priority fill sizes="(min-width: 1024px) 640px, 100vw"
                src="/images/icdc-winners.jpg"
                alt="Sycamore DECA award winners holding ICDC trophies in Atlanta"
                className="h-full w-full object-cover object-[center_84%]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-pine-950/80 to-transparent" />
              <a
                href="https://www.instagram.com/p/DX1snQkFglV/"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-sm bg-pine-950/90 px-3 py-1.5 text-xs font-medium text-stone-100 backdrop-blur-sm border border-white/20 hover:border-gold-400 transition-colors"
              >
                ICDC · Atlanta Finalists &amp; Winners
                <ArrowUpRight className="h-3.5 w-3.5 text-gold-400" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-pine-950 border-y border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {CHAPTER_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center py-6 sm:py-7 text-center"
              >
                <dd className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-gold-500">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-stone-200/80">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* WHAT WE COMPETE IN */}
      <section className="bg-stone-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-ink-900/20 pb-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-ink-900">
                Practice by Subject
              </h2>
              <p className="mt-1 text-sm text-ink-700">
                Pick a subject to start a practice test and review each answer.
              </p>
            </div>
            <Link
              href="/compete"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-pine-900 hover:text-gold-600 transition-colors"
            >
              All competition prep
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {primaryClusters.map((cluster) => (
              <Link
                key={cluster.slug}
                href={`/compete/practice?cluster=${cluster.slug}`}
                className="group flex flex-col justify-between border border-ink-900/15 bg-white p-6 transition-colors hover:border-pine-900"
              >
                <div>
                  <span className="font-mono-label text-xs font-semibold text-gold-600">
                    {cluster.num}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold tracking-tight text-ink-900 group-hover:text-pine-900">
                    {cluster.shortName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">
                    {cluster.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-stone-200 pt-3.5 text-xs font-semibold text-ink-700 group-hover:text-pine-900">
                  <span>Practice questions</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>

          <Link
            href={`/compete/practice?cluster=${fifthCluster.slug}`}
            className="mt-4 group flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border border-ink-900/15 bg-white px-6 py-4 transition-colors hover:border-pine-900"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="font-mono-label text-xs font-semibold text-gold-600">
                {fifthCluster.num}
              </span>
              <span className="text-base font-bold text-ink-900">
                {fifthCluster.name}
              </span>
              <span className="text-sm text-ink-700">{fifthCluster.summary}</span>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-pine-900">
              Practice questions
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* CHAPTER IN ACTION & LIVE GOOGLE CALENDAR */}
      <section className="bg-stone-50 pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 border-t border-stone-200 pt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Chapter in Action photos */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-mono-label text-xs font-bold uppercase tracking-[0.16em] text-ink-700">
                  Chapter in Action
                </h2>
                <Link
                  href="/socials"
                  className="inline-flex items-center gap-1 text-xs font-bold text-pine-900 hover:text-gold-600 transition-colors"
                >
                  More photos
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 flex-1">
                {featuredActionPhotos.map((photo) => (
                  <a
                    key={photo.id}
                    href={photo.instagramUrl ?? CHAPTER_LINKS.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative flex flex-col overflow-hidden border border-ink-900/15 bg-white hover:border-pine-900 transition-colors"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-pine-950">
                      <Image fill sizes="(min-width: 768px) 360px, 100vw"
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                          {photo.date}
                        </p>
                        <h3 className="mt-1 text-sm font-bold text-ink-900">
                          {photo.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-700 line-clamp-2">
                        {photo.caption}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Live Calendar Events with Season Milestones fallback */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-mono-label text-xs font-bold uppercase tracking-[0.16em] text-ink-700">
                    {hasLiveEvents
                      ? "Upcoming events"
                      : "Competition season"}
                  </h2>
                  {hasLiveEvents && (
                    <span className="rounded-sm bg-pine-50 px-2 py-0.5 font-mono-label text-[10px] font-bold uppercase text-pine-900">
                      Google Calendar
                    </span>
                  )}
                </div>

                {!hasLiveEvents && (
                  <p className="mb-3 text-sm text-ink-700">
                    {synced
                      ? "No upcoming events are listed. Check back for dates."
                      : "We couldn’t load upcoming events. Check Google Calendar for dates."}
                  </p>
                )}
                <div className="divide-y divide-ink-900/15 border border-ink-900/15 bg-white">
                  {scheduleRows.map((item) => (
                    <div
                      key={"id" in item ? String(item.id) : item.badge}
                      className="flex items-center gap-3.5 px-4 py-3.5"
                    >
                      <span className="inline-flex w-24 shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-gold-500 px-2 py-1.5 font-mono-label text-[11px] font-bold uppercase tracking-wide text-pine-950">
                        {item.badge}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-ink-900 truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-ink-700 truncate">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                <Link
                  href="/calendar"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-900 underline decoration-ink-900/30 underline-offset-4 hover:text-pine-900 hover:decoration-pine-900"
                >
                  Full Calendar
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={CHAPTER_LINKS.googleCalendarUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-ink-700 hover:text-pine-900"
                >
                  Open Google Calendar
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSIDE @SYCAMORE.DECA PHOTO GALLERY */}
      <section className="bg-stone-100 border-t border-stone-200 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                From the Chapter &amp; Instagram
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-ink-900">
                Inside @sycamore.deca
              </h2>
              <p className="mt-1 text-sm text-ink-700">
                Open a photo to see who was there and what happened.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/socials"
                className="inline-flex items-center gap-1.5 rounded-sm border border-ink-900/20 bg-white px-4 py-2 text-xs font-bold text-ink-900 hover:border-pine-900 transition-colors"
              >
                All Chapter Photos ({CHAPTER_PHOTOS.length})
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={CHAPTER_LINKS.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm bg-pine-900 px-4 py-2 text-xs font-bold text-white hover:bg-pine-800 transition-colors"
              >
                <Instagram className="h-3.5 w-3.5 text-gold-400" />
                @sycamore.deca
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <PhotoShowcase photos={galleryPreviewPhotos} />
        </div>
      </section>

      {/* BOTTOM DUAL PREP & SPONSOR BANNER */}
      <section className="bg-pine-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Practice Tests &amp; Role-Plays
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-100/80">
                Review questions you missed or grab a partner and practice
                handling a customer complaint.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  href="/compete/practice"
                  className="inline-flex items-center gap-2 rounded-sm bg-gold-500 px-4 py-2.5 text-sm font-bold text-pine-950 hover:bg-gold-400 transition-colors"
                >
                  Practice Tests
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/compete/roleplay"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-gold-400 transition-colors"
                >
                  Role-Play Guide
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="md:border-l md:border-white/15 md:pl-12">
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Sponsor Sycamore DECA
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-100/80">
                Interested in helping students cover competition costs?
                Ask about sponsoring our chapter.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a
                  href={CHAPTER_LINKS.sponsorFormUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-gold-500 px-4 py-2.5 text-sm font-bold text-pine-950 hover:bg-gold-400 transition-colors"
                >
                  Ask About Sponsorship
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${CHAPTER_LINKS.email}`}
                  className="text-sm font-medium text-gold-400 hover:underline underline-offset-4"
                >
                  {CHAPTER_LINKS.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
