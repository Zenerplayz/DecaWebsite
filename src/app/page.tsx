import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CHAPTER_LINKS as links, CHAPTER_PHOTOS as photos, CHAPTER_STATS } from "@/data/chapter";
import { PhotoShowcase } from "@/components/PhotoShowcase";
import { SubjectIndex } from "@/components/SubjectIndex";
import { Season } from "@/components/Season";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/");

export const revalidate = 300;

export default function HomePage() {
  const cover = photos.find(p => p.id === "icdc-qualifiers")!;
  const action = photos.filter(p => ["mini-springs-winners","blue-jackets"].includes(p.id));
  const preview = photos.filter(p => ["swag-day","icdc-portrait-2","seniors-2026","deca-camp-2","speaker-molly"].includes(p.id));
  return <>
    <section className="dark" id="cover">
      <div className="wrap cover-layout">
        <div className="cover-intro">
          <p className="kicker">Great Oaks <span aria-hidden="true">·</span> Cincinnati, Ohio</p>
          <h1>Sycamore DECA</h1>
          <p className="cover-copy">We’re Sycamore High School’s student-run business chapter. We compete at the district, state, and international levels.</p>
          <div className="flow">
            <Link href="/join" className="btn gold">Join the chapter <ArrowRight /></Link>
            <Link href="/compete" className="underlink">Competition prep</Link>
          </div>
        </div>
        <figure>
          <div className="cover-image">
            <Image fill priority sizes="(min-width: 1380px) 720px, (min-width: 960px) 54vw, 100vw" src={cover.src} alt={cover.alt} />
          </div>
          <figcaption>
            <a target="_blank" rel="noreferrer" href={cover.instagramUrl}>
              <span>{cover.title}</span><ArrowUpRight />
            </a>
          </figcaption>
        </figure>
      </div>
      <dl className="wrap stats" aria-label="Chapter at a glance">
        {CHAPTER_STATS.map((stat) => <div key={stat.label}>
          <dt>{stat.label}</dt>
          <dd className="figure-number">{stat.value}</dd>
        </div>)}
      </dl>
    </section>
    <SubjectIndex>
      <p>Pick a subject to start a practice test and review each answer.</p>
      <Link className="text-link" href="/compete">All competition prep <ArrowRight /></Link>
    </SubjectIndex>
    <section className="wrap chapter-action section">
      <div>
        <div className="section-head"><h2>Chapter in action</h2><Link href="/socials" className="text-link">More photos <ArrowRight /></Link></div>
        <div className="action-pair">
          {action.map(p => <a key={p.id} href={p.instagramUrl} target="_blank" rel="noreferrer">
            <div className="action-photo"><Image fill sizes="(min-width: 960px) 360px, 100vw" src={p.src} alt={p.alt}/></div>
            <div className="photo-line"><strong>{p.title}</strong><ArrowUpRight /></div>
            <small>{p.date}</small>
            <p>{p.caption}</p>
          </a>)}
        </div>
      </div>
      <div className="season">
        <Season limit={4}/>
        <div className="flow">
          <Link href="/calendar" className="text-link">Full calendar <ArrowRight /></Link>
          <a className="text-link" href={links.googleCalendarUrl} rel="noreferrer" target="_blank">Google Calendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
    <section className="section wash">
      <div className="wrap">
        <div className="section-head">
          <h2>Inside <a href={links.instagramUrl} target="_blank" rel="noreferrer">{links.instagramHandle}</a></h2>
          <Link className="text-link" href="/socials">All {photos.length} photos <ArrowRight /></Link>
        </div>
        <PhotoShowcase photos={preview} featuredLayout />
      </div>
    </section>
    <section className="dark">
      <div className="wrap end-links section">
        <div>
          <h2>Practice tests &amp; role-plays</h2>
          <p>Review questions you missed or plan your next presentation.</p>
          <div className="flow">
            <Link href="/compete/practice" className="underlink">Practice tests <ArrowRight /></Link>
            <Link href="/compete/roleplay" className="underlink">Role-play guide <ArrowRight /></Link>
          </div>
        </div>
        <div>
          <h2>Sponsor Sycamore DECA</h2>
          <p>Help students cover the costs of competing.</p>
          <div className="flow">
            <a className="btn gold" href={links.sponsorFormUrl} target="_blank" rel="noreferrer">Ask about sponsorship <ArrowUpRight /></a>
            <a className="underlink" href={`mailto:${links.email}`}>{links.email}</a>
          </div>
        </div>
      </div>
    </section>
  </>;
}
