import type { Metadata } from "next";

export const SITE_URL = "https://sycamoredeca.com";

const pages = {
  "/": [
    "Sycamore DECA | Sycamore High School, Cincinnati",
    "Find Sycamore High School DECA meetings, learn how to join, and prepare for competition with practice questions and role-play guides.",
  ],
  "/about": [
    "About the chapter",
    "Meet the Sycamore DECA officers and chapter advisor, and find out what happens at meetings.",
  ],
  "/calendar": [
    "Chapter calendar",
    "Check Sycamore DECA meeting dates, workshops, trips and competition deadlines in Eastern time.",
  ],
  "/compete": [
    "Competition prep",
    "Choose a DECA practice exam by subject or prepare a role-play presentation for a judge.",
  ],
  "/compete/practice": [
    "Practice tests",
    "Study with explanations or take a timed exam. Choose from five subjects and review missed questions from the unofficial practice bank.",
  ],
  "/compete/roleplay": [
    "Role-play guide",
    "Check preparation and judging times, follow six steps for planning your presentation and watch student examples.",
  ],
  "/socials": [
    "Chapter gallery",
    "See Sycamore DECA students at competitions, leadership events, workshops and chapter trips.",
  ],
  "/join": [
    "Join the chapter",
    "Check eligibility for Sycamore DECA, find Mr. Steedly in Room 1243 and learn how to register in person.",
  ],
} as const;

export const publicPaths = Object.keys(pages);

export function pageMetadata(path: keyof typeof pages): Metadata {
  const [label, description] = pages[path];
  const title = path === "/" ? label : `${label} | Sycamore DECA`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Sycamore DECA",
      title,
      description,
      url: path,
      images: [{
        url: "/images/awards-stage.jpg",
        alt: "Sycamore DECA students on stage at the chapter awards ceremony",
      }],
    },
  };
}
