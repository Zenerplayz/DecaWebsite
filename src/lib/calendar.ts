import { TZDate } from "@date-fns/tz";
import ICAL from "ical.js";
import { CHAPTER_LINKS } from "@/data/chapter";

export type ChapterEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  allDay: boolean;
  location: string;
  badge: string;
  timeLabel: string;
};

function formatEventDisplay(start: string, allDay: boolean) {
  const date = new Date(allDay ? `${start}T12:00:00Z` : start);
  const options = { timeZone: "America/New_York" } as const;
  const month = date
    .toLocaleDateString("en-US", { ...options, month: "short" })
    .toUpperCase();
  const day = date.toLocaleDateString("en-US", { ...options, day: "2-digit" });
  const timeLabel = allDay
    ? "All day"
    : date.toLocaleTimeString("en-US", {
        ...options,
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
      });
  return { badge: `${month} ${day}`, timeLabel };
}

export function parseUpcomingEvents(
  ics: string,
  now = new Date(),
  limit = 6
): ChapterEvent[] {
  const calendar = new ICAL.Component(ICAL.parse(ics));
  if (calendar.name !== "vcalendar") throw new Error("Invalid calendar feed");

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

  const horizon = now.getTime() + 366 * 86400000;
  const results = new Map<string, ChapterEvent>();
  const components = calendar.getAllSubcomponents("vevent");

  // Unzoned chapter events must display the same on a UTC host and in Ohio.
  function instant(time: ICAL.Time, event: ICAL.Event) {
    if (time.zone !== ICAL.Timezone.localTimezone) return time.toJSDate();
    const zone = event.component.getFirstProperty("dtstart")?.getParameter("tzid");
    return new Date(TZDate.tz(
      typeof zone === "string" ? zone : "America/New_York",
      time.year, time.month - 1, time.day, time.hour, time.minute, time.second
    ).getTime());
  }

  function add(event: ICAL.Event, start: ICAL.Time, end: ICAL.Time) {
    if (event.component.getFirstPropertyValue("status") === "CANCELLED") return;
    const allDay = start.isDate;
    const startValue = allDay
      ? start.toString()
      : instant(start, event).toISOString();
    const endValue = allDay ? end.toString() : instant(end, event).toISOString();

    if (allDay ? endValue <= today : Date.parse(endValue) <= now.getTime()) {
      return;
    }
    if (Date.parse(startValue) > horizon) return;

    const id = `${event.uid}:${startValue}`;
    const { badge, timeLabel } = formatEventDisplay(startValue, allDay);
    results.set(id, {
      id,
      title: event.summary || "Chapter event",
      start: startValue,
      end: endValue,
      allDay,
      location: event.location || "",
      badge,
      timeLabel,
    });
  }

  for (const component of components) {
    const event = new ICAL.Event(component);
    if (event.isRecurrenceException()) continue;
    if (!event.isRecurring()) {
      add(event, event.startDate, event.endDate);
      continue;
    }
    const iterator = event.iterator();
    let exhausted = false;
    for (let count = 0; count < 50000; count++) {
      const next = iterator.next();
      if (!next || instant(next, event).getTime() > horizon) {
        exhausted = true;
        break;
      }
      const occurrence = event.getOccurrenceDetails(next);
      add(occurrence.item, occurrence.startDate, occurrence.endDate);
    }
    if (!exhausted) throw new Error("Calendar recurrence limit exceeded");
  }

  for (const component of components) {
    const event = new ICAL.Event(component);
    if (event.isRecurrenceException()) {
      add(event, event.startDate, event.endDate);
    }
  }

  return [...results.values()]
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
    .slice(0, limit);
}

export async function getUpcomingEvents(
  limit = 6
): Promise<{ events: ChapterEvent[]; synced: boolean }> {
  try {
    const calendarId = new URL(CHAPTER_LINKS.googleCalendarUrl).searchParams.get(
      "src"
    );
    if (!calendarId) throw new Error("Missing chapter calendar");
    const response = await fetch(
      `https://calendar.google.com/calendar/ical/${encodeURIComponent(calendarId)}/public/basic.ics`,
      { next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) }
    );
    if (!response.ok) throw new Error("Calendar unavailable");
    return {
      events: parseUpcomingEvents(await response.text(), new Date(), limit),
      synced: true,
    };
  } catch {
    return { events: [], synced: false };
  }
}
