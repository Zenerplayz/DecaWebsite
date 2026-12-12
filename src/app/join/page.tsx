"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { JOIN_FAQS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";

export default function JoinPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div>
      <PageHeader
        eyebrow="2026–27 Chapter Membership"
        title="Join Sycamore DECA"
        description="Open to any Sycamore High School student in grades 9–12 who is currently taking a marketing class."
      />

      <section className="bg-stone-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="border border-ink-900/15 bg-white p-6 space-y-4">
              <span className="font-mono-label text-xs font-semibold uppercase tracking-wider text-gold-600">
                Step 01
              </span>
              <h2 className="text-xl font-bold text-ink-900">
                Visit Mr. Steedly in Room 1243
              </h2>
              <p className="text-sm leading-relaxed text-ink-700">
                Stop by the marketing wing to register. If you’re unsure which
                class counts or whether you can still join this year, ask Mr. Steedly.
              </p>
            </div>

            <div className="border border-ink-900/15 bg-white p-6 space-y-4">
              <span className="font-mono-label text-xs font-semibold uppercase tracking-wider text-gold-600">
                Step 02
              </span>
              <h2 className="text-xl font-bold text-ink-900">
                Check your email
              </h2>
              <p className="text-sm leading-relaxed text-ink-700">
                Watch your school inbox for upcoming meetings, workshops and competition deadlines.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink-900 mb-5">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-ink-900/15 border border-ink-900/15 bg-white">
              {JOIN_FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-stone-50 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm font-bold text-ink-900">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-ink-700 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-relaxed text-ink-700">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
