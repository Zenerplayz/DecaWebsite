import { ArrowUpRight, CalendarDays } from "lucide-react";
import { CHAPTER_LINKS, SEASON_MILESTONES } from "@/data/chapter";
import { getUpcomingEvents } from "@/lib/calendar";
import { PageHeader } from "@/components/PageHeader";

export const revalidate = 300;

export default async function CalendarPage() {
  const { events: liveEvents, synced } = await getUpcomingEvents(8);
  const hasLiveEvents = liveEvents.length > 0;
  const displayRows = hasLiveEvents
    ? liveEvents.map((e) => ({
        id: e.id,
        badge: e.badge,
        title: e.title,
        detail: e.location ? `${e.timeLabel} · ${e.location}` : e.timeLabel,
      }))
    : SEASON_MILESTONES;

  return (
    <div>
      <PageHeader
        eyebrow="Chapter Schedule"
        title="Calendar & Competition Season"
        description="Check the chapter calendar for meetings, workshops, trips and competition deadlines. Times are Eastern."
      />

      <section className="bg-stone-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap gap-3 items-center justify-between">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink-900">
                  {hasLiveEvents ? "Upcoming Events" : "Competition season"}
                </h2>
                {hasLiveEvents && (
                  <span className="rounded-sm bg-pine-50 px-2 py-0.5 font-mono-label text-[10px] font-bold uppercase text-pine-900">
                    Google Calendar
                  </span>
                )}
              </div>
              <a
                href={CHAPTER_LINKS.googleCalendarUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-pine-900 hover:text-gold-600"
              >
                Open Google Calendar
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {!hasLiveEvents && (
              <p className="mb-3 text-sm text-ink-700">
                {synced
                  ? "No upcoming events are listed. Check back for dates."
                  : "We couldn’t load upcoming events. Check Google Calendar for dates."}
              </p>
            )}
            <div className="divide-y divide-ink-900/15 border border-ink-900/15 bg-white">
              {displayRows.map((item) => (
                <div
                  key={"id" in item ? String(item.id) : item.badge}
                  className="flex items-center gap-3.5 p-4"
                >
                  <span className="inline-flex w-24 shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-gold-500 px-2 py-1.5 font-mono-label text-[11px] font-bold uppercase text-pine-950">
                    {item.badge}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink-900">{item.title}</p>
                    <p className="text-xs text-ink-700">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-ink-900/15 bg-white p-5">
              <div className="flex items-start gap-3">
                <CalendarDays className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-ink-900">
                    Subscribe to Chapter Updates
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-700">
                    Add the official Google Calendar to stay synced with event
                    registration deadlines, practice sessions, and travel dates.
                  </p>
                  <a
                    href={CHAPTER_LINKS.googleCalendarUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 rounded-sm bg-pine-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-pine-800 transition-colors"
                  >
                    View in Google Calendar
                    <ArrowUpRight className="h-3.5 w-3.5 text-gold-400" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border border-ink-900/15 bg-white p-3">
            <iframe
              title="Sycamore DECA Google Calendar"
              src={CHAPTER_LINKS.googleCalendarUrl}
              className="h-[540px] w-full border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
