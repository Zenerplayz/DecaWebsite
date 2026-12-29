import { ArrowUpRight, ChevronDown } from "lucide-react";
import { CHAPTER_LINKS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";
import { Season } from "@/components/Season";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/calendar");

export const revalidate = 300;

export default function CalendarPage() {
  return <>
    <PageHeader title="Chapter calendar" description="Meetings, workshops, trips and competition deadlines. All times are Eastern." />
    <div className="wrap schedule-page section">
      <div className="season">
        <Season limit={8}/>
        <div className="subscribe">
          <p>Use the plus sign in Google Calendar to add chapter dates to your own calendar.</p>
          <a className="btn" href={CHAPTER_LINKS.googleCalendarUrl} target="_blank" rel="noreferrer">Open Google Calendar <ArrowUpRight /></a>
        </div>
      </div>
      <div className="month">
        <input type="checkbox" id="show-month" aria-controls="month-frame" className="sr-only md:hidden" />
        <label htmlFor="show-month">Full monthly calendar <ChevronDown /></label>
        <iframe id="month-frame" title="Sycamore DECA Google Calendar" src={CHAPTER_LINKS.googleCalendarUrl} />
      </div>
    </div>
  </>;
}
