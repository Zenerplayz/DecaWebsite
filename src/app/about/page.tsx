import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { CHAPTER_LINKS, CLUSTER_TRACKS, OFFICERS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";

export default function AboutPage() {
  const executives = OFFICERS.filter((o) => o.tier === "Executive");
  const vps = OFFICERS.filter((o) => o.tier === "Vice President");
  const associates = OFFICERS.filter((o) => o.tier === "Associate");

  return (
    <div>
      <PageHeader
        eyebrow="About the Chapter"
        title="Meet Sycamore DECA"
        description="At Sycamore High School, we practice business decisions together. You might pitch a new product one week and play the judge for a teammate the next."
      />

      {/* STAGE FEATURE PHOTO */}
      <section className="bg-stone-50 py-14 sm:py-16 border-b border-stone-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 overflow-hidden border border-ink-900/15 bg-white">
            <Image priority width={1050} height={450} sizes="(min-width: 1024px) 640px, 100vw"
              src="/images/awards-stage.jpg"
              alt="Sycamore DECA members on stage with award plaques at a chapter ceremony"
              className="aspect-[21/9] w-full object-cover object-center"
            />
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
              Sycamore High School · Great Oaks
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-ink-900">
              What we do at meetings
            </h2>
            <p className="text-sm leading-relaxed text-ink-700">
              Our officers run workshops on exams and role-plays. Bring a
              question you missed or a case you want to try. If you’re choosing
              your first event, ask an officer to walk you through theirs.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="border border-ink-900/15 bg-white p-4">
                <p className="font-display text-3xl font-bold text-pine-900">{OFFICERS.length}</p>
                <p className="text-xs font-medium text-ink-700">Student Officers</p>
              </div>
              <div className="border border-ink-900/15 bg-white p-4">
                <p className="font-display text-3xl font-bold text-pine-900">{CLUSTER_TRACKS.length}</p>
                <p className="text-xs font-medium text-ink-700">Practice Subjects</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICER TEAM */}
      <section className="bg-stone-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-ink-900/20 pb-4">
            <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
              Student Leadership
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-ink-900">
              Chapter Officer Team
            </h2>
          </div>

          <div className="mt-8 space-y-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[...executives, ...vps].map((officer) => (
                <div
                  key={officer.name}
                  className="border border-ink-900/15 bg-white p-5"
                >
                  <span className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                    {officer.tier}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-ink-900">
                    {officer.name}
                  </h3>
                  <p className="text-sm text-ink-700">{officer.role}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-mono-label text-xs font-bold uppercase tracking-[0.14em] text-ink-700 mb-3">
                Chapter Associates
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {associates.map((officer) => (
                  <div
                    key={officer.name}
                    className="border border-ink-900/15 bg-white px-4 py-3.5"
                  >
                    <p className="text-sm font-bold text-ink-900">{officer.name}</p>
                    <p className="text-xs text-ink-700 mt-0.5">{officer.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ADVISOR SPOTLIGHT */}
      <section className="bg-stone-100 border-t border-stone-200 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-center border border-ink-900/15 bg-white p-6 sm:p-8">
            <div className="md:col-span-4 overflow-hidden bg-pine-950">
              <Image width={360} height={360} sizes="(min-width: 768px) 360px, 100vw"
                src="/images/advisor-steedly.jpg"
                alt="Chapter advisor Mr. Steedly at the Cincinnati Open tennis tournament"
                className="aspect-square w-full object-cover"
              />
            </div>
            <div className="md:col-span-8 space-y-3">
              <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                Chapter Advisor · Room 1243
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-ink-900">
                Mr. Steedly
              </h2>
              <p className="text-sm leading-relaxed text-ink-700">
                Mr. Steedly advises the chapter and helps members prepare for
                competition. Stop by Room 1243 in the marketing wing to ask
                about joining, registering for an event or traveling with the team.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={`mailto:${CHAPTER_LINKS.email}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-pine-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-pine-800 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-gold-400" />
                  {CHAPTER_LINKS.email}
                </a>
                <a
                  href={CHAPTER_LINKS.sponsorFormUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-ink-900/20 px-4 py-2.5 text-xs font-bold text-ink-900 hover:border-pine-900 transition-colors"
                >
                  Sponsorship Inquiry
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
