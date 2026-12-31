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
    tag: "WEB • MOBILE • INFRASTRUCTURE",
    cadence: "Weekly architecture clinics and build sprints",
    summary:
      "Web, mobile, and product engineering. Members design, build, and maintain production software serving the university and wider community.",
    responsibilities:
      "Architects and maintains campus web applications, shared interface libraries, and open-source club repositories with peer code review.",
    activities:
      "Code review clinics, systems architecture workshops, and semester-long team build sprints.",
    contribution:
      "Engineered colleges.astu.edu.et and student-facing digital tools relied on across academic departments.",
    image: "/images/hackfest-award.jpg",
    alt: "Award presentation in front of a CSEC ASTU hackfest banner",
    caption: "Award presentation at a CSEC ASTU HackFest",
    position: "50% 32%",
  },
  {
    id: "competitive-programming",
    title: "Competitive Programming",
    tag: "ALGORITHMS • ETCPC • ICPC",
    cadence: "Twice-weekly contest drills and review",
    summary:
      "Algorithmic problem-solving under pressure. This division anchors our ETCPC regional hosting and prepares teams for ICPC advancement.",
    responsibilities:
      "Trains ASTU contest teams in data structures, graph and dynamic programming techniques, and disciplined problem analysis under time constraints.",
    activities:
      "Structured algorithm clinics, mock ICPC qualifiers, problem-setting workshops, and national contest simulations.",
    contribution:
      "Hosts the Ethiopian Collegiate Programming Contest at ASTU and prepares student teams for regional and international stages.",
    image: "/images/etcpc-contest.jpg",
    alt: "University teams competing at workstations in the ETCPC contest hall at ASTU",
    caption: "ETCPC programming contest hall at ASTU",
    position: "50% 45%",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    tag: "CTF • SYSTEMS • DEFENSE",
    cadence: "Weekly CTF labs and security reviews",
    summary:
      "Capture-the-flag training, systems analysis, and practical application defense. Club teams regularly represent ASTU on national security stages.",
    responsibilities:
      "Builds secure engineering habits across cohorts, conducts peer reviews of web services, and prepares competitive CTF rosters.",
    activities:
      "Web exploitation and cryptography labs, Linux hardening workshops, and timed team defense exercises.",
    contribution:
      "Earned a third-place finish at the Ethio telecom CTF and raises security awareness across every club software project.",
    image: "/images/club-collage.jpg",
    alt: "Collage of CSEC ASTU club activities and sessions",
    caption: "Club sessions, labs, and competition snapshots",
    position: "32% 30%",
  },
  {
    id: "ai-and-data",
    title: "AI and Data",
    tag: "ML • DATA • APPLIED RESEARCH",
    cadence: "Weekly reading groups and lab sessions",
    summary:
      "Machine learning, data engineering, and applied research—connecting academic foundations with practical campus and national problem sets.",
    responsibilities:
      "Evaluates practical machine learning workflows, data pipelines, and responsible AI integration inside student-built platforms.",
    activities:
      "Model evaluation clinics, technical paper discussions, dataset curation, and rapid prototyping for hackathons.",
    contribution:
      "Drives applied AI initiatives across campus, including student guidance systems and structured event-scoring tools.",
    image: "/images/club-session.jpg",
    alt: "CSEC ASTU member speaking to seated members during a club session",
    caption: "CSEC ASTU members in technical session on campus",
    position: "62% 42%",
  },
  {
    id: "design-and-media",
    title: "Design and Media",
    tag: "UI/UX • BRAND • EDITORIAL",
    cadence: "Weekly design critiques and event coverage",
    summary:
      "Product interfaces, visual identity, and documentation—ensuring the club's engineering work is clear, accessible, and credibly presented.",
    responsibilities:
      "Establishes interface systems, accessibility standards, event visual identity, and archival documentation of club milestones.",
    activities:
      "Design critiques, usability walkthroughs, photography, and post-event publication archives.",
    contribution:
      "Gives CSEC ASTU a cohesive public presence for industry partners, sponsors, faculty, and incoming student cohorts.",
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
    tag: "MILESTONE • VERIFIED",
    subtitle: "Adama Science and Technology University",
    title: "ETCPC Regional Host",
    summary:
      "We host the Ethiopian Collegiate Programming Contest at ASTU—Ethiopia's official pathway toward the ICPC. Running a national contest demands reliable systems, rigorous judging, and student-led operational discipline.",
    image: "/images/etcpc-contest.jpg",
    alt: "University teams competing at workstations in the ETCPC contest hall at ASTU",
    caption: "University teams competing in the ETCPC hall at ASTU",
    position: "50% 45%",
  },
  {
    id: "hackathons-ctfs",
    tag: "NATIONAL PODIUM • CTF & HACKFEST",
    subtitle: "Ethio telecom CTF and Campus HackFest",
    title: "Hackathons and CTFs",
    summary:
      "From hosting HackFest on our own campus to securing third place at the Ethio telecom CTF, CSEC ASTU teams compete publicly under strict deadlines and deliver verifiable engineering results.",
    image: "/images/hackfest-award.jpg",
    alt: "Award presentation in front of a CSEC ASTU hackfest banner",
    caption: "Award presentation at a CSEC ASTU HackFest",
    position: "50% 32%",
  },
  {
    id: "real-projects",
    tag: "PRODUCTION • CAMPUS SOFTWARE",
    subtitle: "University Portals and Open Club Projects",
    title: "Real Projects, Real Users",
    summary:
      "Members deliver software the university relies on daily—including engineering behind colleges.astu.edu.et—alongside open initiatives built collaboratively across our technical divisions.",
    image: "/images/club-collage.jpg",
    alt: "Collage of CSEC ASTU club activities and sessions",
    caption: "Highlights from CSEC ASTU build sessions and community gatherings",
    position: "32% 30%",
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
    track: "SPONSORSHIP • ETCPC & HACKATHONS",
    body: "Back the national contests and campus hackathons where ASTU engineers prove their skills in public, including ETCPC hosting in Adama.",
    get: "Prominent recognition with competing teams, on-campus presence, and a direct view of how students solve problems under pressure.",
  },
  {
    title: "Mentor a division",
    track: "ADVISORY • FIVE DIVISIONS",
    body: "Pair your engineering leads with one of our five divisions for recurring technical clinics, code reviews, and career guidance.",
    get: "Early relationships with high-potential candidates and direct influence on the engineering practices they carry into industry.",
  },
  {
    title: "Judge a hackathon",
    track: "EVENTS • LIVE PROTOTYPES",
    body: "Join the evaluation panel for a campus hackathon and review working software prototypes built by student teams under a 48-hour deadline.",
    get: "First-hand assessment of strong builders in action, with your team's feedback guiding final project awards.",
  },
  {
    title: "Recruit members and graduates",
    track: "TALENT • 140+ ACTIVE MEMBERS",
    body: "Connect directly with over 140 active members trained across software engineering, competitive programming, cybersecurity, AI, and design.",
    get: "Curated introductions to students and graduates with demonstrated experience shipping collaborative software.",
  },
  {
    title: "Offer a real project or internship",
    track: "COLLABORATION • APPLIED BUILDS",
    body: "Bring a scoped engineering problem from your organization. A student team designs, builds, and presents the solution with mentor oversight.",
    get: "A working deliverable, a practical evaluation of prospective hires, and a lasting university partnership.",
  },
];

export const PARTNER_HEADING =
  "Work directly with ASTU’s strongest student engineers.";

export const PARTNER_SUMMARY =
  "Recruit across five technical divisions, sponsor national programming contests, mentor semester cohorts, or scope an applied engineering project with 140+ active builders in Adama.";

export const VISIT = {
  heading: "Find us in Adama at ASTU.",
  place: "Computer Science and Engineering Department, Deka Adi, Adama, Ethiopia",
  plusCode: "H77Q+MQ",
  mapsUrl: "https://maps.app.goo.gl/gAnTcDb6vccwua6p8",
};
