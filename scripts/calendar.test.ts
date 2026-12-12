import { test } from "node:test";
import assert from "node:assert/strict";
import { parseUpcomingEvents, getUpcomingEvents } from "../src/lib/calendar";

const now = new Date("2026-12-12T02:00:00Z"); // Dec 11, 9 pm Eastern
const feed = (...events: string[]) =>
  ["BEGIN:VCALENDAR", "VERSION:2.0", ...events.map((data,i) =>
    ["BEGIN:VEVENT", "SUMMARY:Meeting", data.includes("UID:") ? data : "UID:" + i + "\n" + data, "END:VEVENT"].join("\n")
  ), "END:VCALENDAR"].join("\n").replaceAll("\n","\r\n");

test("uses Eastern dates, excludes finished and cancelled events, respects limits", () => {
  const data = feed("DTSTART;VALUE=DATE:20261211", "DTSTART:20261212T010000Z\nDTEND:20261212T030000Z",
    "DTSTART:20261210T150000Z", "DTSTART:20261214T150000Z\nSTATUS:CANCELLED", "DTSTART:20290101T150000Z");
  const events = parseUpcomingEvents(data, now);
  assert.deepEqual(events.map(e=>e.badge), ["DEC 11","DEC 11"]);
  assert.equal(events[1].timeLabel, "8:00 PM EST");
  assert.equal(parseUpcomingEvents(data, now, 1).length, 1);
});

test("floating chapter times follow Eastern DST regardless of server location", () => {
  const events = parseUpcomingEvents(feed("DTSTART:20261215T150000", "DTSTART;TZID=America/New_York:20270610T150000"), now);
  assert.deepEqual(events.map(e=>e.start), ["2026-12-15T20:00:00.000Z","2027-06-10T19:00:00.000Z"]);
});

test("recurrences honor exclusions, cancellations and moved meetings", () => {
  const events = parseUpcomingEvents(feed(
    "UID:test\nDTSTART:20261215T160000Z\nRRULE:FREQ=DAILY;COUNT=4\nEXDATE:20261216T160000Z",
    "UID:test\nRECURRENCE-ID:20261217T160000Z\nDTSTART:20261217T180000Z",
    "UID:test\nRECURRENCE-ID:20261218T160000Z\nDTSTART:20261218T160000Z\nSTATUS:CANCELLED"
  ), now);
  assert.deepEqual(events.map(e=>e.start),["2026-12-15T16:00:00.000Z","2026-12-17T18:00:00.000Z"]);
});

test("distinguishes empty feeds from failed requests and invalid calendars", async t => {
  const request = t.mock.method(globalThis,"fetch",async()=>new Response(feed()));
  assert.deepEqual(await getUpcomingEvents(), {events:[], synced:true});
  request.mock.mockImplementation(async()=>new Response("not calendar data"));
  assert.deepEqual(await getUpcomingEvents(), {events:[], synced:false});
  request.mock.mockImplementation(async()=>new Response("", {status:503}));
  assert.deepEqual(await getUpcomingEvents(), {events:[], synced:false});
});
