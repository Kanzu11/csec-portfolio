/**
 * Club content for the Work and Partner pages.
 *
 * Source: the club content seed prepared 2026-12-29. Division names
 * still need club confirmation, and project summaries are still to be
 * written by the team, so projects carry a neutral line only. Nothing
 * here invents project claims, people, or numbers.
 */

export interface Division {
  id: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  caption: string;
  position: string;
}

export const DIVISIONS: Division[] = [
  {
    id: "development",
    title: "Development",
    summary:
      "Web, mobile, and product engineering. Members design, build, and ship real projects for the campus and beyond.",
    image: "/images/hackfest-award.jpg",
    alt: "Award presentation in front of a CSEC ASTU hackfest banner",
    caption: "Award presentation at a CSEC ASTU hackfest",
    position: "50% 32%",
  },
  {
    id: "competitive-programming",
    title: "Competitive Programming",
    summary:
      "Algorithms under pressure. The division behind our ETCPC hosting and the road toward the ICPC.",
    image: "/images/etcpc-contest.jpg",
    alt: "University teams competing at workstations in the ETCPC contest hall at ASTU",
    caption: "Programming contest at ASTU",
    position: "50% 45%",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    summary:
      "Capture the flag, systems thinking, and defense. Our members have placed on national CTF stages.",
    image: "/images/club-collage.jpg",
    alt: "Collage of CSEC ASTU club activities and sessions",
    caption: "Club sessions and activities over the years",
    position: "32% 30%",
  },
  {
    id: "ai-and-data",
    title: "AI and Data",
    summary:
      "Machine learning, data tools, and applied research, from campus problems to national competitions.",
    image: "/images/club-session.jpg",
    alt: "CSEC ASTU member speaking to seated members during a club session",
    caption: "CSEC ASTU members in session on campus",
    position: "62% 42%",
  },
  {
    id: "design-and-media",
    title: "Design and Media",
    summary:
      "Interfaces, identity, and storytelling. The team that makes the club's work visible and usable.",
    image: "/images/club-group.jpg",
    alt: "CSEC ASTU members gathered for a group photo",
    caption: "CSEC ASTU members gathered on campus",
    position: "50% 38%",
  },
];

export interface Achievement {
  id: string;
  title: string;
  summary: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "etcpc-host",
    title: "ETCPC host",
    summary:
      "We host the Ethiopian Collegiate Programming Contest at ASTU, Ethiopia's pathway toward the ICPC. Running a national contest takes problems, judges, systems, and discipline, and our members run it.",
  },
  {
    id: "hackathons-ctfs",
    title: "Hackathons and CTFs",
    summary:
      "From HackFest on our own campus to a third place finish at the Ethio telecom CTF, club teams compete in public and bring results home.",
  },
  {
    id: "real-projects",
    title: "Real projects, real users",
    summary:
      "Members ship software the campus actually uses, including work behind colleges.astu.edu.et, alongside open club projects built in the open.",
  },
];

export interface Project {
  id: string;
  title: string;
  /** Neutral line only until the team writes a verified summary. */
  note: string;
  href?: string;
  linkLabel?: string;
}

const PROJECT_NOTE = "Built by club members. Project details to be confirmed by the team.";

export const PROJECTS: Project[] = [
  { id: "meri-ai", title: "Meri AI", note: PROJECT_NOTE },
  { id: "campusfix", title: "CampusFix", note: PROJECT_NOTE },
  { id: "qesem", title: "Qesem", note: PROJECT_NOTE },
  { id: "hackscore-ai", title: "HackScore-AI", note: PROJECT_NOTE },
  {
    id: "colleges-astu",
    title: "colleges.astu.edu.et",
    note: PROJECT_NOTE,
    href: "https://colleges.astu.edu.et",
    linkLabel: "Visit the live site",
  },
];

export interface PartnerOption {
  title: string;
  body: string;
  get: string;
}

export const PARTNER_OPTIONS: PartnerOption[] = [
  {
    title: "Sponsor a contest or event",
    body: "Put your name behind the contests and gatherings where ASTU engineers test themselves in public, including ETCPC hosting on our campus.",
    get: "Visibility with competing teams, and a front row seat to how our members work under pressure.",
  },
  {
    title: "Mentor a division",
    body: "Pair your engineers with one of our five divisions, from Development to Cybersecurity, for regular sessions and project reviews.",
    get: "A direct relationship with the students you may hire next, and real influence on what they learn.",
  },
  {
    title: "Judge a hackathon",
    body: "Join the judging panel for a campus hackathon and see working prototypes, not slide decks, from teams building under a deadline.",
    get: "First look at strong builders and their projects, with your feedback shaping the results.",
  },
  {
    title: "Recruit members and graduates",
    body: "Meet from 140+ active members trained in competitive programming, software development, security, AI, and design.",
    get: "Introductions to members and graduates who already ship real software for real users.",
  },
  {
    title: "Offer a real project or internship",
    body: "Bring a real problem from your team. Club members scope it, build it, and present it back, with mentors reviewing along the way.",
    get: "A working result, a tested view of future hires, and a story your team can share.",
  },
];

export const PARTNER_HEADING =
  "Partner with the room where Ethiopia's next engineers learn to ship.";

export const PARTNER_SUMMARY =
  "Sponsor a contest, mentor a division, judge a hackathon, or recruit from 140+ active members. One conversation is enough to start.";

export const VISIT = {
  heading: "Find us in Adama at ASTU.",
  place: "Computer Science and Engineering Department, Deka Adi, Adama",
  plusCode: "H77Q+MQ",
  mapsUrl: "https://maps.app.goo.gl/gAnTcDb6vccwua6p8",
};
