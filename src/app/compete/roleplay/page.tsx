import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText, PlayCircle } from "lucide-react";
import { CHAPTER_LINKS, ROLEPLAY_SECTIONS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";

const CHAPTER_RESOURCES = [
  {
    title: "Role-Play Workshop Slides (Lauren & Polina)",
    access: "Public Link",
    href: CHAPTER_LINKS.roleplaySlidesUrl,
    type: "slides",
  },
  {
    title: "Eli’s Sample Role-Play Video",
    access: "Public Link",
    href: CHAPTER_LINKS.eliRoleplayVideoUrl,
    type: "video",
  },
  {
    title: "How Alp Prepares for a Role-Play",
    access: "Sign-in required",
    href: CHAPTER_LINKS.alpRoleplayVideoUrl,
    type: "video",
  },
  {
    title: "Lauren’s Role-Play Video",
    access: "Sign-in required",
    href: CHAPTER_LINKS.laurenRoleplayVideoUrl,
    type: "video",
  },
  {
    title: "Test Workshop Slides",
    access: "Sign-in required",
    href: CHAPTER_LINKS.testWorkshopSlidesUrl,
    type: "slides",
  },
  {
    title: "Official DECA+ Portal",
    access: "Member Login",
    href: CHAPTER_LINKS.decaPlusLogin,
    type: "slides",
  },
];

export default function RoleplayPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Competition practice"
        title="Role-Play Guide"
        description="You’ll get a business problem and a role to play. The judge plays someone you need to help or persuade. Try the practice case below with a classmate."
      />

      <section className="bg-stone-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Link
            href="/compete"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-pine-900 hover:text-gold-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Compete
          </Link>

          <p className="text-base leading-relaxed text-ink-700">
            Check your event’s rules. For example,{" "}
            <a className="underline" href="https://www.deca.org/compete/food-marketing-series">
              Food Marketing
            </a>{" "}
            gives you 10 minutes to prepare and 10 minutes with the judge. In{" "}
            <a className="underline" href="https://www.deca.org/compete/business-law-and-ethics-team-decision-making">
              Business Law and Ethics Team Decision Making
            </a>
            , two partners get 30 minutes to prepare and 15 minutes with the judge.
            Find your time limits and sample scoring sheet in{" "}
            <a className="underline" href={CHAPTER_LINKS.decaCompete}>DECA’s event list</a>.
          </p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ROLEPLAY_SECTIONS.map((sec) => (
              <div
                key={sec.num}
                className="border border-ink-900/15 bg-white p-6 space-y-2.5"
              >
                <span className="font-mono-label text-xs font-semibold text-gold-600">
                  {sec.num}
                </span>
                <h2 className="text-lg font-bold text-ink-900">{sec.title}</h2>
                <p className="text-sm leading-relaxed text-ink-700">
                  {sec.summary}
                </p>
              </div>
            ))}
          </div>

          <section className="border border-ink-900/15 bg-white p-6 sm:p-8 space-y-5 text-ink-700 leading-relaxed">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink-900">
              Practice case · Northgate Outfitters
            </h2>
            <p>
              You supervise online orders at a camping store. Your judge is the store manager.
              Last week, 12 of 60 pickup orders weren’t ready when customers arrived.
              One shopper drove 40 minutes for a tent after getting a “ready” email.
              The tent was still on a delivery truck. The shopper needs it by tomorrow.
            </p>
            <p>
              Another branch has the same tent. A transfer costs $15 and takes two hours.
              You can spend up to $25 on this customer and change when staff send pickup emails.
              You can’t hire anyone or buy new software.
            </p>
            <h3 className="text-lg font-bold text-ink-900">Your assignment</h3>
            <p>
              Take 10 minutes to prepare. In a meeting of up to 10 minutes, including questions,
              ask the manager to approve your plan. Have your partner listen for four things.
            </p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>What would you say to the shopper right now?</li>
              <li>How will you get them a tent within the deadline and budget?</li>
              <li>Who should check the order before the next pickup email goes out?</li>
              <li>What number will you track next week to see if the change worked?</li>
            </ol>
            <details className="border-t border-stone-200 pt-4">
              <summary className="cursor-pointer font-bold text-pine-900">
                Judge’s follow-up and sample answer
              </summary>
              <p className="mt-3">
                Ask, “What if the customer can’t come back today?” Give your partner
                time to respond. Here’s one way to handle the case.
              </p>
              <blockquote className="mt-3 border-l-4 border-gold-500 pl-4">
                “I’d apologize for the wasted trip and call the other branch to confirm the
                tent is on the shelf. With the shopper’s approval, I’d spend $15 to transfer
                it and hold it for pickup tomorrow morning. If that’s too late, I’d offer
                a refund. Can we try a new rule for a week? The pickup clerk checks the
                item against the order, puts it on the pickup shelf and only then sends
                the email. Last week, 12 out of 60 orders were late. That’s 20%. I’d aim
                for 5% or less next week and check the order log on Friday.”
              </blockquote>
              <p className="mt-3">
                Switch roles. Ask your partner to name one detail that made the plan
                convincing and one point they still need explained.
              </p>
            </details>
          </section>

          <div className="border-t border-stone-200 pt-10">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink-900 mb-6">
              Workshops &amp; Sample Videos
            </h2>
            <p className="mb-4 text-sm text-ink-700">
              For restricted files, try your school Google account. If you still need
              access, email <a className="underline" href={`mailto:${CHAPTER_LINKS.email}`}>Mr. Steedly</a>.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CHAPTER_RESOURCES.map((res) => (
                <a
                  key={res.title}
                  href={res.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-3 border border-ink-900/15 bg-white p-4 hover:border-pine-900 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    {res.type === "video" ? (
                      <PlayCircle className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                    ) : (
                      <FileText className="h-5 w-5 text-pine-700 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm font-bold text-ink-900 group-hover:text-pine-900">
                        {res.title}
                      </p>
                      <span className="font-mono-label text-[11px] text-ink-500">
                        {res.access}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-500 group-hover:text-pine-900 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
