import { SEASON_MILESTONES } from "@/data/chapter";
import { getUpcomingEvents } from "@/lib/calendar";

export async function Season({limit}: {limit: number}) {
  const { events, synced } = await getUpcomingEvents(limit);
  const items = events.length ? events.map(e => ({
    id: e.id, badge: e.badge, title: e.title,
    detail: [e.timeLabel, e.location].filter(Boolean).join(" · ")
  })) : SEASON_MILESTONES.map(m => ({
    ...m, id: m.badge, badge: m.badge === "ICDC" ? m.badge : m.badge[0] + m.badge.slice(1).toLowerCase()
  }));
  return <>
    <h2>{events.length ? "Upcoming events" : "Competition season"}</h2>
    {!events.length && <p className="meta">{synced
      ? "No upcoming events are listed. Check back for dates."
      : "We couldn’t load upcoming events. Check Google Calendar for dates."}</p>}
    <ul className="agenda">
      {items.map(item => <li key={item.id}>
        <span>{item.badge}</span>
        <div><strong>{item.title}</strong><p>{item.detail}</p></div>
      </li>)}
    </ul>
  </>;
}
