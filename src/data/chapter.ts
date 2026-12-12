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
  events: string;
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
  joinFormUrl: "https://forms.gle/p5rTeYZC1sTMbNvJA",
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
  { value: "125", label: "State Qualifiers" },
  { value: "40+", label: "ICDC Qualifiers" },
];

export const CLUSTER_TRACKS: ClusterTrack[] = [
  {
    num: "01",
    slug: "marketing",
    name: "Marketing",
    shortName: "Marketing",
    summary:
      "Brand strategy, integrated campaigns, retail merchandising & sports marketing.",
    events: "Role-plays, exams & campaign pitches",
  },
  {
    num: "02",
    slug: "finance",
    name: "Finance",
    shortName: "Finance",
    summary:
      "Corporate finance, accounting, banking services & financial consulting.",
    events: "Individual, team & stock market events",
  },
  {
    num: "03",
    slug: "hospitality-tourism",
    name: "Hospitality + Tourism",
    shortName: "Hospitality",
    summary:
      "Hotel & lodging, travel, restaurant management & guest experience operations.",
    events: "Case scenarios & operations plans",
  },
  {
    num: "04",
    slug: "entrepreneurship",
    name: "Entrepreneurship",
    shortName: "Entrepreneurship",
    summary:
      "Start-up business plans, innovation pitches, franchising & venture growth.",
    events: "Written proposals & venture pitches",
  },
  {
    num: "05",
    slug: "business-management",
    name: "Business Management + Admin",
    shortName: "Management",
    summary:
      "Human resources, business law & ethics, supply chain & executive leadership.",
    events: "Principles, individual & team decision",
  },
];

export const CHAPTER_PHOTOS: ChapterPhoto[] = [
  {
    id: "icdc-winners",
    src: "/images/icdc-winners.jpg",
    alt: "Sycamore DECA award winners holding ICDC trophies in Atlanta",
    title: "ICDC Winners · Atlanta",
    caption:
      "Eight Sycamore DECA competitors returning from ICDC with 2nd place trophies, Top 10 honors, and best role-play/test medals.",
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
      "Sycamore DECA members sweeping plaques on stage at Harrison DECA's Mini Spring Competition to kick off the season.",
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
      "Members on the Nationwide Arena ice rink during the Columbus Blue Jackets DECA Day sports marketing field trip.",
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
      "Repping Sycamore DECA chapter hoodies in Mr. Steedly's classroom right before District 4 competition week.",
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
      "Sam Xiao and Omkar Seth with Mr. Steedly after earning 2nd place internationally in Business Law and Ethics Team Decision Making.",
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
      "Graduating Sycamore DECA seniors representing the chapter in front of the green and gold Aviator crest.",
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
      "Chapter officers and advisors building leadership workshops and competition strategy at annual Ohio DECA camp.",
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
      "Cincy Carbon LLC founder & Forbes 30 Under 30 honoree Molly Rizkallah visiting Sycamore DECA to share her startup journey.",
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
      "A packed house of Sycamore competitors walking through competition strategy and logistics ahead of Districts.",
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
      "Chapter President Alp sharing chapter milestones and Aviators & Innovators updates with the Sycamore DECA advisory board.",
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
      "2nd place in Food Marketing and best role-play recognition on the ICDC stage in Atlanta.",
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
      "Sycamore members connecting with Southwest Ohio DECA leadership and alumni speakers at fall conference.",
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
      "Ohio's largest chapter celebrating state qualifiers, trophy winners, and senior leaders on the Sycamore auditorium stage.",
    category: "Competition",
    date: "Chapter Ceremony",
  },
  {
    id: "mini-springs-interviews",
    src: "/images/ig-mini-springs-interviews.jpg",
    alt: "Sycamore DECA members interviewing in blazers at Mini Springs",
    title: "Mini Springs Interviews",
    caption:
      "Behind-the-scenes interviews with first-time and returning competitors rocking DECA blazers at Mini Springs.",
    category: "Chapter Life",
    date: "Nov 20, 2026",
    instagramUrl: "https://www.instagram.com/sycamore.deca/reel/Df_Gl7RoKRf/",
    objectPosition: "object-top",
  },
];

export const SEASON_MILESTONES = [
  {
    badge: "DEC 04",
    title: "DECA Swag Day & Send-Off",
    detail: "Sycamore HS · Room 1243",
  },
  {
    badge: "DEC 08–09",
    title: "District 4 Competition",
    detail: "Great Oaks · Cincinnati, OH",
  },
  {
    badge: "STATE",
    title: "Ohio DECA State CDC",
    detail: "Columbus, OH · 125+ Qualifiers",
  },
  {
    badge: "ICDC",
    title: "International CDC",
    detail: "National & International Finals",
  },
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
    a: "Any Sycamore High School student, grades 9–12, who is taking (or has taken) a marketing class.",
  },
  {
    q: "When and where do events and sessions happen?",
    a: "All competition dates, workshops, and deadlines are posted on our Calendar page and synced to the chapter Google Calendar.",
  },
  {
    q: "Do I have to compete?",
    a: "Competition is the heart of DECA, so part of being in DECA is competing — and our officer team mentors every new member through their first event.",
  },
  {
    q: "What is a role-play event?",
    a: "You get a real-world business scenario and ~10 minutes to prepare, then present your solution to a judge using listed performance indicators.",
  },
  {
    q: "How do I sign up?",
    a: "Visit Mr. Steedly in Room 1243 (the marketing wing) or fill out the chapter sign-up form linked from @sycamore.deca.",
  },
];

export const ROLEPLAY_SECTIONS = [
  {
    num: "01",
    title: "Pre-Competition Workflow",
    summary:
      "Build consistency before Districts and State with our officer-led mentoring routine: review cluster PIs, outline one scenario in 10 minutes, and present to a peer or officer for rubric feedback.",
  },
  {
    num: "02",
    title: "The One-Page, Six-Box Outline",
    summary:
      "Lauren's proven scratch-paper grid: Box 1 Greeting & Role, Boxes 2–5 Performance Indicators (one per box with concrete tactics), and Box 6 Visual / Recommendation & Close.",
  },
  {
    num: "03",
    title: "How Judges Score (100-Point Rubric)",
    summary:
      "48 of your 100 points come directly from hitting the 4–5 Performance Indicators clearly. Tie every recommendation back to the prompt's numbers, timeline, and customer persona.",
  },
  {
    num: "04",
    title: "High-Impact Visuals",
    summary:
      "Draw one fast, legible visual during your 10-minute prep: a quick bar/pie chart, Instagram post mock-up, flyer/survey sketch, store map, or memorable framework acronym (e.g. R.A.C.E.).",
  },
  {
    num: "05",
    title: "In the Prep Room (10-Minute Split)",
    summary:
      "Minutes 0–2: read prompt & circle key metrics. Minutes 2–7: map each PI into your 6-box sheet. Minutes 7–9: sketch 1 crisp visual. Minute 9–10: rehearse your opening hook.",
  },
  {
    num: "06",
    title: "Practice Scenario · Northgate Outfitters",
    summary:
      "Walk through a real customer complaint & omnichannel retention scenario using 5 targeted learning targets before testing yourself against a timer.",
  },
];
