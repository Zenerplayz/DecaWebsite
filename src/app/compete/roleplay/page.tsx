import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText, PlayCircle } from "lucide-react";
import { CHAPTER_LINKS, ROLEPLAY_SECTIONS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";

const CHAPTER_RESOURCES = [
  {
    title: "Role-Play Workshop Slides (Lauren & Polina)",
    access: "Public Link",
    href: CHAPTER_LINKS.roleplaySlidesUrl,
    type: "slides",
  },
  {
    title: "Eli’s Sample Role-Play Video",
    access: "Public Link",
    href: CHAPTER_LINKS.eliRoleplayVideoUrl,
    type: "video",
  },
  {
    title: "Alp: How to Prepare a Role-Play",
    access: "School Account",
    href: CHAPTER_LINKS.alpRoleplayVideoUrl,
    type: "video",
  },
  {
    title: "Lauren’s Role-Play Video",
    access: "School Account",
    href: CHAPTER_LINKS.laurenRoleplayVideoUrl,
    type: "video",
  },
  {
    title: "Test Workshop Slides",
    access: "School Account",
    href: CHAPTER_LINKS.testWorkshopSlidesUrl,
    type: "slides",
  },
  {
    title: "Official DECA+ Portal",
    access: "Member Login",
    href: CHAPTER_LINKS.decaPlusLogin,
    type: "slides",
  },
];

export default function RoleplayPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Competition Playbook"
        title="Role-Play Guide"
        description="Everything Sycamore DECA competitors need for the 10-minute prep room, six-box outline, visuals, and 100-point judge scoring rubric."
      />

      <section className="bg-stone-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Link
            href="/compete"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-pine-900 hover:text-gold-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Compete
          </Link>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ROLEPLAY_SECTIONS.map((sec) => (
              <div
                key={sec.num}
                className="border border-ink-900/15 bg-white p-6 space-y-2.5"
              >
                <span className="font-mono-label text-xs font-semibold text-gold-600">
                  {sec.num}
                </span>
                <h2 className="text-lg font-bold text-ink-900">{sec.title}</h2>
                <p className="text-sm leading-relaxed text-ink-700">
                  {sec.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-stone-200 pt-10">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink-900 mb-6">
              07 · Officer Workshops &amp; Sample Videos
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CHAPTER_RESOURCES.map((res) => (
                <a
                  key={res.title}
                  href={res.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-3 border border-ink-900/15 bg-white p-4 hover:border-pine-900 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    {res.type === "video" ? (
                      <PlayCircle className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                    ) : (
                      <FileText className="h-5 w-5 text-pine-700 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm font-bold text-ink-900 group-hover:text-pine-900">
                        {res.title}
                      </p>
                      <span className="font-mono-label text-[11px] text-ink-500">
                        {res.access}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-500 group-hover:text-pine-900 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
