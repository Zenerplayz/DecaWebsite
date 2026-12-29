import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { CHAPTER_LINKS, CLUSTER_TRACKS, OFFICERS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  return <>
    <PageHeader title="Meet Sycamore DECA" description="We compete in business events and build skills for careers in marketing, finance, hospitality and management."/>
    <section className="wrap chapter-story">
      <figure>
        <Image priority width={2000} height={563} sizes="(min-width: 1340px) 1240px, 100vw"
          src="/images/awards-stage.jpg" alt="Sycamore DECA members holding award plaques on the auditorium stage"/>
        <figcaption>Sycamore High School · Chapter awards ceremony</figcaption>
      </figure>
      <div className="meeting between">
        <div><h2>What we do at meetings</h2><p>We cover various topics at meetings.</p></div>
        <p>{OFFICERS.length} student officers · {CLUSTER_TRACKS.length} practice subjects</p>
      </div>
    </section>
    <section className="wrap section split roster">
      <h2>Chapter officers</h2>
      <div>
        {(["Executive","Vice President","Associate"] as const).map((tier,i) =>
          <section key={tier}>
            <h3>{["President","Vice presidents","Chapter associates"][i]}</h3>
            <dl>{OFFICERS.filter(person => person.tier === tier).map(person =>
              <div key={person.name}><dt>{person.name}</dt><dd>{person.role}</dd></div>)}</dl>
          </section>
        )}
      </div>
    </section>
    <section className="wash">
      <div className="wrap advisor section">
        <Image width={360} height={360} sizes="(min-width: 768px) 300px, 80vw"
          src="/images/advisor-steedly.jpg" alt="Mr. Steedly at the Cincinnati Open tennis tournament"/>
        <div>
          <p className="kicker">Chapter advisor</p>
          <h2>Mr. Steedly · Room 1243</h2>
          <p>Stop by the marketing wing to ask Mr. Steedly about joining, registering for an event or traveling with the team.</p>
          <div className="flow">
            <a className="btn" href={`mailto:${CHAPTER_LINKS.email}`}><Mail /><span>{CHAPTER_LINKS.email}</span></a>
            <a className="text-link" href={CHAPTER_LINKS.sponsorFormUrl} target="_blank" rel="noreferrer">Sponsorship inquiry <ArrowUpRight /></a>
          </div>
        </div>
      </div>
    </section>
  </>;
}
