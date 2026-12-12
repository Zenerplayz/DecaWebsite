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
    title: "How Alp Prepares for a Role-Play",
    access: "Sign-in required",
    href: CHAPTER_LINKS.alpRoleplayVideoUrl,
    type: "video",
  },
  {
    title: "Lauren’s Role-Play Video",
    access: "Sign-in required",
    href: CHAPTER_LINKS.laurenRoleplayVideoUrl,
    type: "video",
  },
  {
    title: "Test Workshop Slides",
    access: "Sign-in required",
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
        eyebrow="Competition practice"
        title="Role-Play Guide"
        description="Check how much time you have for your event, then follow these six steps to prepare and present your solution."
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

          <div>
            <table className="w-full table-fixed bg-white text-left text-sm text-ink-900 sm:text-base">
              <caption className="mb-3 text-left text-xl font-bold">Role-play time limits</caption>
              <thead className="bg-pine-900 text-white">
                <tr>
                  <th scope="col" className="w-1/2 p-3 sm:p-4">Event</th>
                  <th scope="col" className="p-2 sm:p-4">Prep time</th>
                  <th scope="col" className="p-2 sm:p-4">With the judge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                <tr>
                  <th scope="row" className="p-3 sm:p-4">Individual Series and Principles events</th>
                  <td className="p-2 sm:p-4">10 min</td>
                  <td className="p-2 sm:p-4">10 min</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3 sm:p-4">Team Decision Making (two partners)</th>
                  <td className="p-2 sm:p-4">30 min</td>
                  <td className="p-2 sm:p-4">15 min</td>
                </tr>
                <tr className="bg-pine-50">
                  <th scope="row" className="p-3 sm:p-4">Team Decision Making at districts only</th>
                  <td className="p-2 sm:p-4">20 min</td>
                  <td className="p-2 sm:p-4">10 min</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-3 text-sm text-ink-700">
              Find your event’s guidelines and sample score sheet in{" "}
              <a className="underline" href={CHAPTER_LINKS.decaCompete}>DECA’s event list</a>.
            </p>
          </div>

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
              Workshops &amp; Sample Videos
            </h2>
            <p className="mb-4 text-sm text-ink-700">
              For restricted files, try your school Google account. If you still need
              access, email <a className="underline" href={`mailto:${CHAPTER_LINKS.email}`}>Mr. Steedly</a>.
            </p>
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
