"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { JOIN_FAQS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";

export default function JoinPage() {
  const [open, setOpen] = useState<number | null>(0);
  return <>
    <PageHeader title="Join Sycamore DECA" label="2026–27 chapter membership"
      description="Open to Sycamore High School students in grades 9–12 who are currently taking a marketing class." />
    <div className="wrap join section">
      <section>
        <div className="registration dark">
          <p className="kicker">Step 1 · Register in person</p>
          <h2>Room 1243</h2>
          <h3>Mr. Steedly · Marketing wing</h3>
          <p>Stop by to register. Mr. Steedly can confirm which classes count and whether you can still join this year.</p>
        </div>
        <div className="mail-step">
          <h3>Step 2 · Check your email</h3>
          <p>Watch your school inbox for meetings, workshops and competition deadlines.</p>
        </div>
      </section>
      <section className="faq">
        <h2>Frequently asked questions</h2>
        {JOIN_FAQS.map(({q,a},i) => <div key={q}>
          <h3><button aria-expanded={open === i} aria-controls={`answer-${i}`} onClick={() => setOpen(open === i ? null : i)}>
            {q}<ChevronDown />
          </button></h3>
          <p id={`answer-${i}`} hidden={open !== i}>{a}</p>
        </div>)}
      </section>
    </div>
  </>;
}
