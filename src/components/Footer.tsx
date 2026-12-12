import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CHAPTER_LINKS } from "@/data/chapter";
import { DiamondMark } from "./DiamondMark";

export function Footer() {
  return (
    <footer className="bg-pine-950 text-stone-100 border-t border-gold-500/70">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-8">
          <div className="flex items-start gap-3">
            <DiamondMark className="h-6 w-6 mt-0.5 shrink-0 text-gold-400" />
            <div>
              <p className="font-display text-lg font-bold tracking-wide uppercase text-white">
                Sycamore DECA · Cincinnati, OH
              </p>
              <p className="text-xs text-stone-200/70 mt-0.5">
                Great Oaks · Sycamore High School · Marketing Wing (Room 1243)
              </p>
            </div>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-stone-200/80"
            aria-label="Footer navigation"
          >
            <Link href="/about" className="hover:text-gold-400 transition-colors">
              About
            </Link>
            <Link href="/calendar" className="hover:text-gold-400 transition-colors">
              Calendar
            </Link>
            <Link href="/compete" className="hover:text-gold-400 transition-colors">
              Compete
            </Link>
            <Link href="/socials" className="hover:text-gold-400 transition-colors">
              Gallery
            </Link>
            <Link href="/join" className="hover:text-gold-400 transition-colors">
              Join
            </Link>
            <a
              href={CHAPTER_LINKS.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-gold-400 hover:text-gold-500 transition-colors"
            >
              {CHAPTER_LINKS.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[11px] text-stone-200/60">
          <p>© 2026 Great Oaks Sycamore DECA. Home to Ohio’s largest chapter.</p>
          <p>A student-run chapter site. Not affiliated with DECA Inc.</p>
        </div>
      </div>
    </footer>
  );
}
