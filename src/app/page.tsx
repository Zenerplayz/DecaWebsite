import PageSeo from "@/components/page-seo";
import { pageMetadata } from "@/data/seo";
import ChapterAlbum from "@/components/chapter-album";
import "./poster.css";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import Pillars from "@/components/pillars";
import UpcomingEvents from "@/components/upcoming-events";

export const metadata = pageMetadata("/");

export const revalidate = 300;

export default function Home() {
  return (
    <>
      <PageSeo route="/" />
      <section className="poster">
        <div className="container-page poster-layout">
          <header>
            <p className="flight-label">Great Oaks · Sycamore High School</p>
            <h1>Sycamore<br />
              <span>DECA</span>
              <svg aria-hidden="true" viewBox="0 0 210 112" fill="none">
                <path d="M3 88C85 115 123 23 76 43S94 130 160 41" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round"/>
                <path d="M129 28 205 3 175 72 162 40Z" fill="#fff9e9"/>
                <path d="m162 40 43-37-51 32-4 23 14-12" fill="currentColor"/>
              </svg>
            </h1>
            <p className="intro">Pitch a business idea, take the stage at competition, and find your team at Sycamore High School.</p>
            <div className="poster-actions">
              <Link href="/join" className="btn-join">Join the chapter <ArrowRight size={19} aria-hidden /></Link>
              <Link href="/compete">Competition prep <ArrowUpRight size={18} aria-hidden /></Link>
            </div>
          </header>
          <ChapterAlbum />
        </div>
        <div className="scoreboard">
          <dl aria-label="Chapter at a glance" className="container-page">
            {site.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section
        className="container-page chapter-life py-12 sm:py-20"
        aria-labelledby="chapter-life-heading"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="chapter-life-heading" className="section-title">
            Life in the chapter
          </h2>
          <Link href="/about" className="text-link text-sm">
            Meet the chapter{" "}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <Pillars />
      </section>
      <section
        className="container-page py-10 sm:py-12"
        aria-labelledby="home-events-heading"
      >
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4 border-t border-pine-200 pt-8">
          <div>
            <h2 id="home-events-heading" className="section-title">
              Chapter calendar
            </h2>
            <p className="mt-2 text-pine-700">
              Meetings, competitions, and deadlines.
            </p>
          </div>
          <Link href="/calendar" className="text-link text-sm">
            Full calendar <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <UpcomingEvents limit={3} />
      </section>
      <section
        className="bg-pine-950 text-white"
        aria-labelledby="practice-heading"
      >
        <div className="container-page grid gap-6 py-9 sm:py-12 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
          <div className="max-w-xl">
            <h2 id="practice-heading" className="section-title text-white">
              Prepare for your next event.
            </h2>
            <p className="mt-3 leading-relaxed text-pine-100">
              Practice your cluster exam or work through the role-play guide
              before competition.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <Link
              href="/compete/practice"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-white underline decoration-white/40 underline-offset-4"
            >
              Practice tests{" "}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/compete/roleplay"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-white underline decoration-white/40 underline-offset-4"
            >
              Role-play guide{" "}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <section
        id="interest"
        aria-labelledby="interest-heading"
        className="container-page py-10 sm:py-12"
      >
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
          <div className="max-w-xl">
            <h2 id="interest-heading" className="section-title">
              Support the chapter
            </h2>
            <p className="mt-3 leading-relaxed text-pine-700">
              Interested in sponsoring Sycamore DECA? Contact our chapter about
              opportunities to support students and competition.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <a
              href="https://docs.google.com/forms/d/11PadbmuAMaLJX_ocdckvgBq91qoEWoWJkLbkTEHepfQ/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Sponsorship inquiry{" "}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a href={`mailto:${site.advisorEmail}`} className="text-link">
              Email {site.advisorName}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
