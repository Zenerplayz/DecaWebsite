import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CHAPTER_LINKS } from "@/data/chapter";
import { DiamondMark } from "./DiamondMark";

export function Footer() {
  return <footer className="site-footer">
    <div className="wrap foot-inner">
      <div className="between">
        <Link href="/" className="brand"><DiamondMark />Sycamore DECA</Link>
        <nav aria-label="Footer navigation" className="footnav">
          <Link href="/about">About</Link>
          <Link href="/calendar">Calendar</Link>
          <Link href="/compete">Compete</Link>
          <Link href="/socials">Gallery</Link>
          <Link href="/join">Join</Link>
          <a href={CHAPTER_LINKS.instagramUrl} target="_blank" rel="noreferrer" className="gap-2">
            {CHAPTER_LINKS.instagramHandle}<ArrowUpRight />
          </a>
        </nav>
      </div>
      <div className="between legal">
        <span>© 2026 Great Oaks Sycamore DECA · Cincinnati, Ohio</span>
        <span>A student-run chapter site. Not affiliated with DECA Inc.</span>
      </div>
    </div>
  </footer>
}
