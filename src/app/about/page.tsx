import { ArrowUpRight, Mail } from "lucide-react";
import { CHAPTER_LINKS, OFFICERS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";

export default function AboutPage() {
  const executives = OFFICERS.filter((o) => o.tier === "Executive");
  const vps = OFFICERS.filter((o) => o.tier === "Vice President");
  const associates = OFFICERS.filter((o) => o.tier === "Associate");

  return (
    <div>
      <PageHeader
        eyebrow="About the Chapter"
        title="Ohio’s Largest DECA Chapter"
        description="We prepare emerging leaders and entrepreneurs in marketing, finance, hospitality, and management — through competition, connection, and community."
      />

      {/* STAGE FEATURE PHOTO */}
      <section className="bg-stone-50 py-14 sm:py-16 border-b border-stone-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 overflow-hidden border border-ink-900/15 bg-white">
            <img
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
              Built by Students, Backed by Tradition
            </h2>
            <p className="text-sm leading-relaxed text-ink-700">
              With 300+ active members, 125 State Qualifiers, and 40+ ICDC
              Qualifiers, Sycamore DECA pairs peer mentorship with intensive
              case-study and exam preparation across five career clusters.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="border border-ink-900/15 bg-white p-4">
                <p className="font-display text-3xl font-bold text-pine-900">13</p>
                <p className="text-xs font-medium text-ink-700">Student Officers</p>
              </div>
              <div className="border border-ink-900/15 bg-white p-4">
                <p className="font-display text-3xl font-bold text-pine-900">5</p>
                <p className="text-xs font-medium text-ink-700">DECA Career Clusters</p>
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
              <img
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
                Every meeting, fundraiser, and competition entry passes through
                Room 1243 in the marketing wing. Mr. Steedly teaches the
                chapter’s business courses and helps members prepare for exams,
                role-plays, and competition travel.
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
