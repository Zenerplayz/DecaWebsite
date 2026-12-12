# Sycamore DECA Website (Modern Chapter Hub)

Next.js (App Router) + Tailwind CSS rebuild for **Great Oaks · Sycamore High School DECA** (`sycamoredeca.com`).

## Key Features
- **Modern Chapter Hub UI** with official DECA diamond crest, pine-and-gold palette, and 14 real chapter & `@sycamore.deca` photos.
- **Single-Cluster Practice Tests (`/compete/practice`)**: 1,738 State-level DECA-style questions across all 5 career clusters, runtime `A–D` choice shuffling, persistent `localStorage` Past Mistakes queue, `60:00` Exam Mode (`100 Qs`), and **Done Practicing** per-Instructional-Area breakdowns.
- **Live Google Calendar `.ics` Sync** (`src/lib/calendar.ts` via `ical.js`) with graceful fallback to annual season milestones.

## Local Development
```bash
npm install
npm run dev
```
