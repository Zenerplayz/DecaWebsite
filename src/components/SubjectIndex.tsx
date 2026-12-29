import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CLUSTER_TRACKS } from "@/data/chapter";
import { getClusterQuestions } from "@/data/questions";
import type { ReactNode } from "react";

export function SubjectIndex({children}:{children: ReactNode}) {
  return <section className="wrap section split subject-index">
    <div className="intro-column">
      <h2>Practice by subject</h2>
      {children}
    </div>
    <div className="subjects">
      {CLUSTER_TRACKS.map(track =>
        <Link key={track.slug} href={`/compete/practice?cluster=${track.slug}`}>
          <span className="subject-name">{track.name}</span>
          <span className="meta">{getClusterQuestions(track.slug).length} <span className="hidden sm:inline">questions</span></span>
          <ArrowRight />
        </Link>
      )}
    </div>
  </section>;
}
