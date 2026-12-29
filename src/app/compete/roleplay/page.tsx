import { ArrowUpRight, FileText, PlayCircle } from "lucide-react";
import { CHAPTER_LINKS, ROLEPLAY_SECTIONS } from "@/data/chapter";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/compete/roleplay");

const CHAPTER_RESOURCES = [
  {
    title: "Role-Play Workshop Slides (Lauren & Polina)",
    access: "Public",
    href: CHAPTER_LINKS.roleplaySlidesUrl,
    type: "slides",
  },
  {
    title: "Eli’s Sample Role-Play Video",
    access: "Public",
    href: CHAPTER_LINKS.eliRoleplayVideoUrl,
    type: "video",
  },
  {
    title: "How Alp Prepares for a Role-Play",
    access: "School sign-in",
    href: CHAPTER_LINKS.alpRoleplayVideoUrl,
    type: "video",
  },
  {
    title: "Lauren’s Role-Play Video",
    access: "School sign-in",
    href: CHAPTER_LINKS.laurenRoleplayVideoUrl,
    type: "video",
  },
  {
    title: "Test Workshop Slides",
    access: "School sign-in",
    href: CHAPTER_LINKS.testWorkshopSlidesUrl,
    type: "slides",
  },
  {
    title: "Official DECA+ Portal",
    access: "Member login",
    href: CHAPTER_LINKS.decaPlusLogin,
    type: "slides",
  },
];

export default function RoleplayPage() {
  return <>
    <PageHeader back title="Role-play guide" description="Check your time limit, then follow the six steps to prepare and present your solution."/>
    <div className="wrap guide">
      <table>
        <caption>Role-play time limits</caption>
        <thead><tr><th scope="col">Event</th><th scope="col">Prep time</th><th scope="col">With judge</th></tr></thead>
        <tbody>
          <tr><th scope="row">Individual Series and Principles</th><td>10 min</td><td>10 min</td></tr>
          <tr><th scope="row">Team Decision Making (two partners)</th><td>30 min</td><td>15 min</td></tr>
          <tr><th scope="row">Team Decision Making · Districts only</th><td>20 min</td><td>10 min</td></tr>
        </tbody>
      </table>
      <p>Find guidelines and sample score sheets in <a className="inline-link" href={CHAPTER_LINKS.decaCompete}>DECA’s event list</a>.</p>
      <section className="split section">
        <h2>Prepare your role-play</h2>
        <ol>{ROLEPLAY_SECTIONS.map(step => <li key={step.num}>
          <span className="display">{Number(step.num)}</span>
          <div><h3>{step.title}</h3><p>{step.summary}</p></div>
        </li>)}</ol>
      </section>
      <section className="split section resources">
        <div><h2>Workshops and videos</h2>
          <p>Use your school Google account for restricted files. For help, email <a className="inline-link" href={`mailto:${CHAPTER_LINKS.email}`}>Mr. Steedly</a>.</p>
        </div>
        <div>
          {CHAPTER_RESOURCES.map(res => <a key={res.title} href={res.href} target="_blank" rel="noreferrer">
            {res.type === "video" ? <PlayCircle /> : <FileText />}
            <span>{res.title}</span><small>{res.access}</small><ArrowUpRight />
          </a>)}
        </div>
      </section>
    </div>
  </>;
}
