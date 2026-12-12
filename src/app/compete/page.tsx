import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, FileCheck2 } from "lucide-react";
import { CHAPTER_LINKS, CLUSTER_TRACKS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";

export default function CompetePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Competition practice"
        title="Prepare for Your Event"
        description="Look up your event’s exam and time limits, then try a practice set or work through a case with a partner."
      />

      <section className="bg-stone-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link
              href="/compete/practice"
              className="group border border-ink-900/15 bg-pine-900 p-7 text-white transition-colors hover:border-gold-500"
            >
              <FileCheck2 className="h-6 w-6 text-gold-400" />
              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight">
                Practice Tests
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-100/80">
                Choose a subject and try a few questions with instant feedback.
                Once you know what to review, try a timed round.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
                Choose a Practice Test
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              href="/compete/roleplay"
              className="group border border-ink-900/15 bg-white p-7 transition-colors hover:border-pine-900"
            >
              <BookOpen className="h-6 w-6 text-gold-600" />
              <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-ink-900">
                Role-Play Guide
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">
                Plan a response to a customer complaint, take turns playing
                the judge and compare your answer with an example.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pine-900">
                Try the Practice Case
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>

          <div>
            <div className="flex items-end justify-between border-b border-ink-900/20 pb-3 mb-6">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-ink-900">
                Practice by Subject
              </h2>
              <a
                href={CHAPTER_LINKS.decaCompete}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-pine-900 hover:text-gold-600"
              >
                Official DECA Event List
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="mb-6 max-w-3xl text-sm leading-relaxed text-ink-700">
              Check the exam listed for your event before picking a subject. For example,
              Principles of Marketing uses the Business Administration Core exam,
              which has a different focus from the Marketing exam. Use the official
              event list for sample exams and guidelines.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CLUSTER_TRACKS.map((cluster) => (
                <Link
                  key={cluster.slug}
                  href={`/compete/practice?cluster=${cluster.slug}`}
                  className="group flex flex-col justify-between border border-ink-900/15 bg-white p-6 hover:border-pine-900 transition-colors"
                >
                  <div>
                    <span className="font-mono-label text-xs font-semibold text-gold-600">
                      {cluster.num}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-ink-900">
                      {cluster.name}
                    </h3>
                    <p className="mt-2 text-sm text-ink-700 leading-relaxed">
                      {cluster.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-stone-200 pt-3 text-xs font-semibold text-pine-900">
                    <span>Practice {cluster.shortName}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
