/**
 * Core institutional content for CSEC ASTU.
 * Five divisions, verified achievements, partnership tracks, and campus visit details.
 */

export interface Division {
  id: string;
  title: string;
  tag: string;
  cadence: string;
  summary: string;
  responsibilities: string;
  activities: string;
  contribution: string;
  image: string;
  alt: string;
  caption: string;
  position: string;
}

export const DIVISIONS: Division[] = [
  {
    id: "development",
    title: "Development",
    tag: "WEB // MOBILE // INFRA",
    cadence: "Weekly code clinics & build sprints",
    summary:
      "Web, mobile, and product engineering. Members design, build, and ship real software for the campus and beyond.",
    responsibilities:
      "Architects and maintains campus web applications, shared design systems, and open-source club repositories.",
    activities:
      "Code review clinics, architecture workshops, and semester-long team build sprints.",
    contribution:
      "Engineered colleges.astu.edu.et and student-facing digital tooling used across departments.",
    image: "/images/hackfest-award.jpg",
    alt: "Award presentation in front of a CSEC ASTU hackfest banner",
    caption: "Award presentation at a CSEC ASTU hackfest",
    position: "50% 32%",
  },
  {
    id: "competitive-programming",
    title: "Competitive Programming",
    tag: "ALGORITHMS // ETCPC // ICPC",
    cadence: "Twice-weekly contest drills",
    summary:
      "Algorithms under pressure. The division behind our ETCPC hosting and the road toward the ICPC.",
    responsibilities:
      "Trains ASTU contest teams in algorithms, data structures, and rigorous problem-solving under time constraints.",
    activities:
      "Weekly algorithm clinics, mock ICPC qualifiers, problem-setting workshops, and national contest preparation.",
    contribution:
      "Hosts ETCPC at ASTU and prepares student teams qualifying for ICPC regional and global stages.",
    image: "/images/etcpc-contest.jpg",
    alt: "University teams competing at workstations in the ETCPC contest hall at ASTU",
    caption: "ETCPC programming contest hall at ASTU",
    position: "50% 45%",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    tag: "CTF // SYSTEMS // DEFENSE",
    cadence: "Weekly CTF labs & security reviews",
    summary:
      "Capture the flag, systems thinking, and practical defense. Members actively place on national CTF stages.",
    responsibilities:
      "Develops security engineering habits, conducts responsible peer reviews, and represents ASTU in national CTF competitions.",
    activities:
      "Web exploitation and cryptography labs, Linux hardening sessions, and live CTF simulations.",
    contribution:
      "Secured a 3rd place finish at the Ethio telecom CTF and raises security standards across club projects.",
    image: "/images/club-collage.jpg",
    alt: "Collage of CSEC ASTU club activities and sessions",
    caption: "Club sessions, labs, and competition snapshots",
    position: "32% 30%",
  },
  {
    id: "ai-and-data",
    title: "AI and Data",
    tag: "ML // DATA // APPLIED RESEARCH",
    cadence: "Weekly paper & notebook sessions",
    summary:
      "Machine learning, data pipelines, and applied research—from campus challenges to national competitions.",
    responsibilities:
      "Explores practical machine learning, data evaluation, and responsible AI integration inside member initiatives.",
    activities:
      "Model evaluation workshops, reading groups, dataset curation, and hackathon prototyping.",
    contribution:
      "Supports applied AI student builds including campus assistants and evaluation prototypes.",
    image: "/images/club-session.jpg",
    alt: "CSEC ASTU member speaking to seated members during a club session",
    caption: "CSEC ASTU members in technical session on campus",
    position: "62% 42%",
  },
  {
    id: "design-and-media",
    title: "Design and Media",
    tag: "UI/UX // BRAND // STORY",
    cadence: "Weekly design critiques & event coverage",
    summary:
      "Interfaces, visual identity, and editorial storytelling—the team that makes engineering work clear and visible.",
    responsibilities:
      "Crafts product interfaces, accessibility standards, event branding, and documentation of club milestones.",
    activities:
      "Figma component critiques, usability testing, photography, and post-event visual archives.",
    contribution:
      "Gives CSEC ASTU a recognizable editorial voice for partners, sponsors, and incoming cohorts.",
    image: "/images/club-group.jpg",
    alt: "CSEC ASTU members gathered for a group photo",
    caption: "CSEC ASTU members gathered on campus in Adama",
    position: "50% 38%",
  },
];

export interface Achievement {
  id: string;
  tag: string;
  subtitle: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  caption: string;
  position: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "etcpc-host",
    tag: "MILESTONE // VERIFIED",
    subtitle: "Adama Science and Technology University",
    title: "ETCPC Regional Host",
    summary:
      "We host the Ethiopian Collegiate Programming Contest at ASTU—Ethiopia's pathway toward the ICPC. Coordinating national algorithmic contests requires judges, systems infrastructure, and disciplined execution run by our members.",
    image: "/images/etcpc-contest.jpg",
    alt: "University teams competing at workstations in the ETCPC contest hall at ASTU",
    caption: "University teams competing in the ETCPC hall at ASTU",
    position: "50% 45%",
  },
  {
    id: "hackathons-ctfs",
    tag: "PODIUM // NATIONAL STAGES",
    subtitle: "Ethio telecom CTF & Campus HackFest",
    title: "Hackathons and CTFs",
    summary:
      "From HackFest hosted on our own campus to a 3rd place finish at the Ethio telecom CTF, CSEC ASTU teams compete in public under strict deadlines and bring verified results home.",
    image: "/images/hackfest-award.jpg",
    alt: "Award presentation in front of a CSEC ASTU hackfest banner",
    caption: "Award presentation at a CSEC ASTU HackFest",
    position: "50% 32%",
  },
  {
    id: "real-projects",
    tag: "DELIVERY // PRODUCTION",
    subtitle: "Campus & Open Club Infrastructure",
    title: "Real Projects, Real Users",
    summary:
      "Members ship software the university actually relies on—including work behind colleges.astu.edu.et—alongside open club initiatives built transparently in team repositories.",
    image: "/images/club-collage.jpg",
    alt: "Collage of CSEC ASTU club activities and sessions",
    caption: "Highlights from CSEC ASTU build sessions and community gatherings",
    position: "32% 30%",
  },
];

export interface Project {
  id: string;
  title: string;
  note: string;
  href?: string;
  linkLabel?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "colleges-astu",
    title: "colleges.astu.edu.et",
    note: "Unified web directory serving academic colleges and students across ASTU.",
    href: "https://colleges.astu.edu.et",
    linkLabel: "Visit the live site",
  },
  {
    id: "meri-ai",
    title: "Meri AI",
    note: "Member-built initiative at CSEC ASTU. Detailed summary awaiting team publication.",
  },
  {
    id: "campusfix",
    title: "CampusFix",
    note: "Member-built initiative at CSEC ASTU. Detailed summary awaiting team publication.",
  },
  {
    id: "qesem",
    title: "Qesem",
    note: "Member-built initiative at CSEC ASTU. Detailed summary awaiting team publication.",
  },
  {
    id: "hackscore-ai",
    title: "HackScore-AI",
    note: "Member-built initiative at CSEC ASTU. Detailed summary awaiting team publication.",
  },
];

export interface PartnerOption {
  title: string;
  track: string;
  body: string;
  get: string;
}

export const PARTNER_OPTIONS: PartnerOption[] = [
  {
    title: "Sponsor a contest or event",
    track: "SPONSORSHIP // ETCPC & HACKATHONS",
    body: "Put your name behind the contests and gatherings where ASTU engineers test themselves in public, including ETCPC hosting on our campus.",
    get: "Visibility with competing teams, brand presence in Adama, and a front-row view of how our members perform under pressure.",
  },
  {
    title: "Mentor a division",
    track: "ADVISORY // FIVE DIVISIONS",
    body: "Pair your engineers with one of our five divisions—from Development to Cybersecurity—for regular clinics and architecture reviews.",
    get: "Direct relationships with future hires and meaningful influence on the engineering habits they build before graduation.",
  },
  {
    title: "Judge a hackathon",
    track: "EVENTS // LIVE PROTOTYPES",
    body: "Join the judging panel for a campus hackathon and evaluate working software—not slide decks—built by teams under a 48-hour clock.",
    get: "First look at strong builders in action, with your engineering feedback shaping the final rankings.",
  },
  {
    title: "Recruit members and graduates",
    track: "TALENT // 140+ ACTIVE MEMBERS",
    body: "Connect with 140+ active members trained across competitive programming, software engineering, security, AI, and design.",
    get: "Warm introductions to students and alumni who already collaborate in teams and ship real campus software.",
  },
  {
    title: "Offer a real project or internship",
    track: "COLLABORATION // APPLIED BUILDS",
    body: "Bring a scoped problem from your organization. Club members plan it, build it, and present back with mentors reviewing along the way.",
    get: "A working prototype, a tested evaluation of potential hires, and a meaningful university partnership story.",
  },
];

export const PARTNER_HEADING =
  "Partner with the room where Ethiopia's next engineers learn to ship.";

export const PARTNER_SUMMARY =
  "Sponsor a contest, mentor a division, judge a hackathon, or recruit from 140+ active members at ASTU. One conversation is enough to start.";

export const VISIT = {
  heading: "Find us in Adama at ASTU.",
  place: "Computer Science and Engineering Department, Deka Adi, Adama, Ethiopia",
  plusCode: "H77Q+MQ",
  mapsUrl: "https://maps.app.goo.gl/gAnTcDb6vccwua6p8",
};
