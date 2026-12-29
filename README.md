# Sycamore DECA

Next.js chapter website for Sycamore High School in Cincinnati. Use Node 22 or 24 and npm. Run `npm ci` and `npm run dev` for local development.

## How the site works

- The chapter links, officers, photos, FAQs and role-play tips live in `src/data/chapter.ts`. Review the roster, registration instructions and membership year each season.
- The homepage and calendar fetch the public Google Calendar feed on the server. Pages revalidate every five minutes. Times display in Eastern time. An empty calendar and a failed request show different messages. The season overview intentionally omits dates.
- The five unofficial question banks in `src/data/questions` use stable numeric IDs. Keep IDs unique and preserve them when correcting a question. The quiz shuffles choices, scores in the browser and stores past mistakes in local storage on that browser. A refresh ends the current session. There is no account or server-side score history.
- The role-play guide includes event time limits, six preparation steps and workshop resources. Some chapter resources require a Google account. Confirm permissions with a student account before distributing them.

## Release checks

The practice page uses the district and chartered association (state) topic counts in the [2026–27 DECA Guide](https://cdn3.sportngin.com/attachments/document/be65-3592634/DECA-26-HS-Guide.pdf#page=41). Review `src/data/questions/blueprints.ts` when the guide changes. Full 100-question sets with All difficulties match the counts exactly. Short sets draw a sample of the same mix. Difficulty filters can exhaust an area, so the quiz fills any gaps with other matching questions. State sets favor more challenging items. The difficulty labels and questions are unofficial. Keep the existing question IDs when revising an item and use fresh IDs for new items so saved mistakes stay meaningful.

Run these commands from the repository root, with the development server stopped.

```sh
npm run lint
npm run typecheck
npm test
npm audit
npm run build
npm start -- -H 127.0.0.1 -p 3188
```

In another terminal run `npm run qa:browser`. Use `npx playwright install chromium` once if Chromium is missing, or set `$env:QA_BROWSER="msedge"` in PowerShell to use installed Edge. Set `QA_URL` to override the local URL.

Run `node scripts/controls-qa.mjs` for mobile and desktop checks of the photo dialogs, FAQ, subject links, quiz settings, retakes, filters and submission. Set `QA_LINKS=1` to report status codes for outbound destinations. Restricted chapter files require school sign-in.

The browser suite checks eight routes, image decoding, internal links, responsive widths, keyboard navigation, the FAQ and photo dialog, quiz scores, saved mistakes and exam expiry. It reports accessibility findings from Google's external calendar frame separately. Test keyboard access to the direct calendar link as well.

The question audit checks structure, duplicate IDs and prompts, choice validity and selected answer regressions. Have an advisor review new answer keys and explanations. Passing a structural check cannot establish subject accuracy.

The calendar suite covers empty and failed feeds, Eastern time, all-day events, daylight saving time, recurring exceptions, cancellations and limits. Run with `$env:TZ="UTC"` to simulate a UTC host.
