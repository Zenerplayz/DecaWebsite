export interface ChapterPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: "Competition" | "Chapter Life" | "Travel & Speakers" | "Leadership";
  date: string;
  instagramUrl?: string;
  objectPosition?: string;
}

export interface ClusterTrack {
  num: string;
  slug: string;
  name: string;
  shortName: string;
  summary: string;
}

export interface Officer {
  name: string;
  role: string;
  tier: "Executive" | "Vice President" | "Associate";
}

export const CHAPTER_LINKS = {
  email: "steedlym@sycamoreschools.org",
  instagramHandle: "@sycamore.deca",
  instagramUrl: "https://www.instagram.com/sycamore.deca/",
  sponsorFormUrl:
    "https://docs.google.com/forms/d/11PadbmuAMaLJX_ocdckvgBq91qoEWoWJkLbkTEHepfQ/viewform",
  googleCalendarUrl:
    "https://calendar.google.com/calendar/embed?src=ae898793d0b05de6b58f1f66d3a310fe3971304fcf43eb5c8b534488fade9400%40group.calendar.google.com&ctz=America%2FNew_York",
  decaPlusLogin: "https://decaplus.org/login",
  decaCompete: "https://www.deca.org/compete",
  roleplaySlidesUrl:
    "https://docs.google.com/presentation/d/1bAxmFu66hm7qFux0iGjk-Pn9RgFpfZoTovS8yh4NKoQ/edit?usp=sharing",
  eliRoleplayVideoUrl:
    "https://drive.google.com/file/d/1gS7DO_D3k33qXiFfe8JwpTW5DuutLulb/view?usp=sharing",
  alpRoleplayVideoUrl:
    "https://drive.google.com/file/d/1NfyqZazMM68wk3Owc1_V85nmJZ_873YM/view?usp=sharing",
  laurenRoleplayVideoUrl:
    "https://drive.google.com/file/d/13puJgaYfgxv-KUnx0eSEQpCrQOsbdIDK/view",
  testWorkshopSlidesUrl:
    "https://docs.google.com/presentation/d/1c_Xbf2Z6ZHlc7Sby5iShcIZ5OJpWW6hO9Pl6PhZCRqo/edit?usp=sharing",
};

export const CHAPTER_STATS = [
  { value: "300+", label: "Active Members" },
  { value: "125", label: "2025 State Qualifiers" },
  { value: "40+", label: "ICDC Qualifiers" },
];

export const CLUSTER_TRACKS: ClusterTrack[] = [
  {
    num: "01",
    slug: "marketing",
    name: "Marketing",
    shortName: "Marketing",
    summary:
      "Choose a target audience, set a price or compare the results of two ads.",
  },
  {
    num: "02",
    slug: "finance",
    name: "Finance",
    shortName: "Finance",
    summary:
      "Read financial statements, compare costs and work out a budget.",
  },
  {
    num: "03",
    slug: "hospitality-tourism",
    name: "Hospitality and Tourism",
    shortName: "Hospitality",
    summary:
      "Handle a guest complaint, manage bookings or plan a restaurant shift.",
  },
  {
    num: "04",
    slug: "entrepreneurship",
    name: "Entrepreneurship",
    shortName: "Entrepreneurship",
    summary:
      "Test a business idea, estimate startup costs and find the break-even point.",
  },
  {
    num: "05",
    slug: "business-management",
    name: "Business Management and Administration",
    shortName: "Management",
    summary:
      "Work through staffing decisions, business ethics and supply chain problems.",
  },
];

export const CHAPTER_PHOTOS: ChapterPhoto[] = [
  {
    id: "icdc-winners",
    src: "/images/icdc-winners.jpg",
    alt: "Sycamore DECA award winners holding ICDC trophies in Atlanta",
    title: "ICDC Winners · Atlanta",
    caption:
      "Eight Sycamore students came home from Atlanta with honors, including second place finishes and medals for role-plays and exams.",
    category: "Competition",
    date: "ICDC · Atlanta",
    instagramUrl: "https://www.instagram.com/p/DX1snQkFglV/",
  },
  {
    id: "mini-springs-winners",
    src: "/images/ig-mini-springs-winners.jpg",
    alt: "Sycamore DECA competitors on stage holding plaques at the Mini Spring Competition",
    title: "Mini Spring Competition Winners",
    caption:
      "Sycamore students won awards at Harrison DECA’s Mini Spring Competition.",
    category: "Competition",
    date: "Nov 13, 2026",
    instagramUrl: "https://www.instagram.com/sycamore.deca/p/DftNxtGlp3x/",
  },
  {
    id: "blue-jackets",
    src: "/images/ig-blue-jackets.jpg",
    alt: "Sycamore DECA students on the Columbus Blue Jackets ice rink forming the DECA diamond",
    title: "Columbus Blue Jackets Field Trip",
    caption:
      "We made a DECA diamond on the ice at Nationwide Arena during the Blue Jackets’ sports marketing day.",
    category: "Travel & Speakers",
    date: "Nov 09, 2026",
    instagramUrl: "https://www.instagram.com/sycamore.deca/p/DfhdaMOFn28/",
  },
  {
    id: "swag-day",
    src: "/images/ig-swag-day.jpg",
    alt: "Sycamore DECA students in chapter hoodies inside Room 1243",
    title: "DECA Swag Day · Room 1243",
    caption:
      "Our chapter wore Sycamore DECA hoodies in Room 1243 before Districts.",
    category: "Chapter Life",
    date: "Dec 04, 2026",
    instagramUrl: "https://www.instagram.com/sycamore.deca/p/DgijZJ_Ivul/",
  },
  {
    id: "icdc-portrait-1",
    src: "/images/icdc-portrait-1.jpg",
    alt: "Sam Xiao and Omkar Seth holding 2nd Place ICDC glass trophies with Mr. Steedly",
    title: "ICDC 2nd Place · Business Law & Ethics",
    caption:
      "Sam Xiao and Omkar Seth took second place in Business Law and Ethics Team Decision Making.",
    category: "Competition",
    date: "ICDC · Atlanta",
    instagramUrl: "https://www.instagram.com/p/DX1snQkFglV/",
    objectPosition: "object-top",
  },
  {
    id: "seniors-2026",
    src: "/images/seniors-2026.jpg",
    alt: "Sycamore DECA graduating seniors gathered in front of the green and gold Sycamore emblem",
    title: "Sycamore DECA Seniors",
    caption:
      "The class of 2026 gathered for a final chapter photo.",
    category: "Chapter Life",
    date: "Senior Spotlight",
    instagramUrl: "https://www.instagram.com/p/DXzFC2-iCum/",
    objectPosition: "object-top",
  },
  {
    id: "deca-camp-2",
    src: "/images/deca-camp-2.jpg",
    alt: "Sycamore DECA officers and advisors outdoors at Ohio DECA Leadership Camp",
    title: "Ohio DECA Leadership Camp",
    caption:
      "Officers and advisors joined other Ohio chapters at leadership camp.",
    category: "Leadership",
    date: "Leadership Camp",
    instagramUrl: "https://www.instagram.com/p/Da0dUOlltAs/",
    objectPosition: "object-top",
  },
  {
    id: "speaker-molly",
    src: "/images/ig-speaker-molly.jpg",
    alt: "Guest speaker Molly Rizkallah smiling with Sycamore DECA officers",
    title: "Guest Speaker · Molly Rizkallah",
    caption:
      "Molly Rizkallah told us how she started Cincy Carbon.",
    category: "Travel & Speakers",
    date: "Oct 28, 2026",
    instagramUrl: "https://www.instagram.com/sycamore.deca/p/DfCxmaslLZO/",
    objectPosition: "object-top",
  },
  {
    id: "districts-prep",
    src: "/images/ig-districts-prep.jpg",
    alt: "Packed Sycamore High School presentation room during DECA Districts prep",
    title: "Districts Prep Session",
    caption:
      "Members met to go over the schedule and practice for Districts.",
    category: "Chapter Life",
    date: "Dec 01, 2026",
    instagramUrl: "https://www.instagram.com/sycamore.deca/p/DgbtcfKgOx7/",
  },
  {
    id: "officers-board",
    src: "/images/ig-officers-board.jpg",
    alt: "Sycamore DECA President Alp presenting to the advisory board",
    title: "Advisory Board Showcase",
    caption:
      "Alp shared news about Aviators & Innovators with the chapter’s advisory board.",
    category: "Leadership",
    date: "Oct 12, 2026",
    instagramUrl: "https://www.instagram.com/sycamore.deca/p/DealmUrIHkQ/",
  },
  {
    id: "icdc-portrait-2",
    src: "/images/icdc-portrait-2.jpg",
    alt: "Elijah Korach holding a 2nd place ICDC glass trophy at Mercedes-Benz Stadium in Atlanta",
    title: "ICDC Stage · Food Marketing",
    caption:
      "Elijah Korach took second place in Food Marketing and earned a role-play medal.",
    category: "Competition",
    date: "ICDC · Atlanta",
    objectPosition: "object-[center_42%]",
  },
  {
    id: "deca-camp-1",
    src: "/images/deca-camp-1.jpg",
    alt: "Sycamore DECA members with guest speaker and Mr. Steedly at Ohio DECA camp",
    title: "Fall Leadership Conference",
    caption:
      "We met Ohio DECA leaders and heard from alumni at camp.",
    category: "Leadership",
    date: "Ohio DECA Camp",
    instagramUrl: "https://www.instagram.com/p/Da0dUOlltAs/",
    objectPosition: "object-top",
  },
  {
    id: "awards-stage",
    src: "/images/awards-stage.jpg",
    alt: "Sycamore DECA members lined up on the auditorium stage holding award plaques",
    title: "Chapter Awards Ceremony",
    caption:
      "We recognized state qualifiers, award winners and graduating seniors in the Sycamore auditorium.",
    category: "Competition",
    date: "Chapter Ceremony",
  },
  {
    id: "mini-springs-interviews",
    src: "/images/ig-mini-springs-interviews.jpg",
    alt: "Sycamore DECA members interviewing in blazers at Mini Springs",
    title: "Mini Springs Interviews",
    caption:
      "New and returning competitors talked about their events at Mini Springs.",
    category: "Chapter Life",
    date: "Nov 20, 2026",
    instagramUrl: "https://www.instagram.com/sycamore.deca/reel/Df_Gl7RoKRf/",
    objectPosition: "object-top",
  },
];

export const SEASON_MILESTONES = [
  { badge: "DISTRICT", title: "District competition", detail: "Check your event, test date and travel plans with your advisor." },
  { badge: "STATE", title: "Ohio Career Development Conference", detail: "If you qualify, confirm your registration deadline with your advisor." },
  { badge: "ICDC", title: "International Career Development Conference", detail: "Qualifiers should check travel and permission form deadlines." },
];

export const OFFICERS: Officer[] = [
  { name: "Alp O", role: "Chapter President", tier: "Executive" },
  { name: "Kat S", role: "VP of Marketing", tier: "Vice President" },
  { name: "Myra S", role: "VP of Partnerships", tier: "Vice President" },
  { name: "Brooke R", role: "VP of Community Outreach", tier: "Vice President" },
  { name: "Lauren R", role: "VP of Competition", tier: "Vice President" },
  { name: "Sam X", role: "VP of Leadership Development", tier: "Vice President" },
  { name: "Alex S", role: "Marketing Associate", tier: "Associate" },
  { name: "Eric K", role: "Partnership Associate", tier: "Associate" },
  { name: "Caitlin M", role: "Community Outreach Associate", tier: "Associate" },
  { name: "Polina C", role: "Competition Associate", tier: "Associate" },
  { name: "Maya M", role: "Leadership Development Associate", tier: "Associate" },
  { name: "Vihaan J", role: "Executive Associate", tier: "Associate" },
  { name: "Sebi S", role: "Operations Associate", tier: "Associate" },
];

export const JOIN_FAQS = [
  {
    q: "Who can join Sycamore DECA?",
    a: "You can join in grades 9–12 at Sycamore High School if you’re currently taking a marketing class.",
  },
  {
    q: "When and where do we meet?",
    a: "Check the Calendar page for meeting times, locations and workshop dates.",
  },
  {
    q: "Do I have to compete?",
    a: "Yes. If you’re new, tell an officer what you like about your marketing class. They can help you narrow down the events.",
  },
  {
    q: "What happens in a role-play?",
    a: "You read a short business problem, prepare a plan and present it to a judge. For example, a store manager might ask how you’d handle a late pickup order.",
  },
  {
    q: "How do I sign up?",
    a: "Visit Mr. Steedly in Room 1243 in the marketing wing. He can confirm your registration and tell you what to bring to your first meeting.",
  },
];

export const ROLEPLAY_SECTIONS = [
  {
    num: "01",
    title: "Read the performance indicators first",
    summary:
      "These are the skills the judge scores. Underline the action in each one, such as “explain,” “compare” or “recommend.”",
  },
  {
    num: "02",
    title: "Read and understand the case",
    summary:
      "Identify your role, the judge’s role and the problem you need to solve. Circle details that could change your plan, like a budget or deadline.",
  },
  {
    num: "03",
    title: "Plan your visuals",
    summary:
      "Choose a visual that helps the judge follow your idea. A timeline can show when each step happens, while a chart can compare costs.",
  },
  {
    num: "04",
    title: "Write bullet points on the backs of your tents",
    summary:
      "Fold your paper into standing tents. Put the visual on the side facing the judge and short reminders on the side facing you.",
  },
  {
    num: "05",
    title: "Give a clear, original solution",
    summary:
      "Say what you recommend and why it fits this business. Use a detail from the case to explain what makes your idea different and how you’ll measure success.",
  },
  {
    num: "06",
    title: "Present with confidence",
    summary:
      "Introduce yourself in character, make eye contact with the judge and use your visuals as you speak. Leave time for questions and finish by asking for a decision.",
  },
];
