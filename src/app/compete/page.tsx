import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CHAPTER_LINKS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";
import { SubjectIndex } from "@/components/SubjectIndex";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/compete");

export default function CompetePage() {
  return <>
    <PageHeader title="Competition prep" description="Choose a practice test or prepare to present your solution to a judge." />
    <div className="wrap prep-paths">
      <Link href="/compete/practice" className="dark">
        <h2>Practice tests <ArrowRight /></h2>
        <p>Study with instant feedback or try a 60-minute exam.</p>
      </Link>
      <Link href="/compete/roleplay" className="wash">
        <h2>Role-play guide <ArrowRight /></h2>
        <p>Check your time limits, plan your pitch and watch student examples.</p>
      </Link>
    </div>
    <SubjectIndex>
      <p>Check your event’s exam first. Principles of Marketing uses Business Administration Core, which differs from the Marketing exam.</p>
      <a className="text-link" href={CHAPTER_LINKS.decaCompete} target="_blank" rel="noreferrer">Official DECA event list <ArrowUpRight /></a>
    </SubjectIndex>
  </>;
}
