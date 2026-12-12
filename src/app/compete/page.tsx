import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, FileCheck2 } from "lucide-react";
import { CHAPTER_LINKS, CLUSTER_TRACKS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";

export default function CompetePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Competition Hub"
        title="Compete Across Five Clusters"
        description="Explore Sycamore DECA’s competitive tracks, run practice exam drills, and study the chapter’s six-box role-play framework."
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
                Filter sample cluster questions by Marketing, Finance,
                Hospitality, Entrepreneurship, or Business Management and get
                instant explanations.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
                Launch Practice Builder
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
                Master the one-page, six-box outline, 100-point judge rubric,
                visuals, and real officer workshop slides &amp; sample videos.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pine-900">
                Read the 6-Step Guide
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>

          <div>
            <div className="flex items-end justify-between border-b border-ink-900/20 pb-3 mb-6">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-ink-900">
                DECA Career Clusters
              </h2>
              <a
                href={CHAPTER_LINKS.decaCompete}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-pine-900 hover:text-gold-600"
              >
                Official DECA.org Events
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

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
                    <span>{cluster.events}</span>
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
