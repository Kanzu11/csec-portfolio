import { useState } from "react";
import SectionHead from "./SectionHead";

type Era = {
  name: string;
  year: string;
  label: string;
  title: string;
  body: string;
  shift: string;
  image: string;
  alt: string;
  caption: string;
  position: string;
  width: number;
  height: number;
};

const ERAS: Era[] = [
  {
    name: "FOUNDATION",
    year: "2014",
    label: "PLACEHOLDER MILESTONE",
    title: "Founding Circle in ASTU Computing Labs",
    body: "[Placeholder] A small cohort of Computer Science and Engineering undergraduates began meeting after lectures to practice algorithms, share systems knowledge, and build peer mentorship.",
    shift: "KEY SHIFT: Peer-led study sessions formalized into a university club.",
    image: "/images/club-session.jpg",
    alt: "CSEC ASTU member speaking to seated members during a club session",
    caption: "CSEC ASTU members in session on campus",
    position: "62% 42%",
    width: 1280,
    height: 960,
  },
  {
    name: "EXPANSION",
    year: "2017",
    label: "PLACEHOLDER MILESTONE",
    title: "Divisions Take Shape Across the Club",
    body: "[Placeholder] Weekly sessions grew into structured divisions for software development, competitive programming, and systems, each with its own leads and training calendar.",
    shift: "KEY SHIFT: One study circle became a multi-division institution.",
    image: "/images/club-group.jpg",
    alt: "CSEC ASTU members gathered for a group photo",
    caption: "CSEC ASTU members gathered on campus",
    position: "50% 38%",
    width: 867,
    height: 648,
  },
  {
    name: "COMPETITION",
    year: "2020",
    label: "PLACEHOLDER MILESTONE",
    title: "Contest Culture Becomes the Core",
    body: "[Placeholder] Mock contests, algorithm clinics, and team selection trials became a weekly rhythm, preparing ASTU teams for national and international competition.",
    shift: "KEY SHIFT: Competitive programming moved from hobby to discipline.",
    image: "/images/etcpc-contest.jpg",
    alt: "Students competing in a collegiate programming contest hall",
    caption: "Programming contest at ASTU",
    position: "50% 45%",
    width: 960,
    height: 720,
  },
  {
    name: "INFRASTRUCTURE",
    year: "2023",
    label: "PLACEHOLDER MILESTONE",
    title: "Building for the Whole University",
    body: "[Placeholder] The development division began shipping production software for the university itself, starting with public web platforms serving colleges and students.",
    shift: "KEY SHIFT: Club projects became university infrastructure.",
    image: "/images/club-collage.jpg",
    alt: "Collage of CSEC ASTU club activities and sessions",
    caption: "Club sessions and activities over the years",
    position: "32% 30%",
    width: 1280,
    height: 1280,
  },
  {
    name: "PRESENT",
    year: "2026",
    label: "PLACEHOLDER MILESTONE",
    title: "140+ Builders, One Living Legacy",
    body: "[Placeholder] Today CSEC ASTU runs contests, workshops, and production systems with the largest active cohort in its history, and alumni mentoring from industry.",
    shift: "KEY SHIFT: Alumni return as mentors, sponsors, and collaborators.",
    image: "/images/hackfest-award.jpg",
    alt: "Award presentation in front of a CSEC ASTU hackfest banner",
    caption: "Award presentation at a CSEC ASTU hackfest",
    position: "50% 32%",
    width: 1280,
    height: 960,
  },
];

export default function Legacy() {
  const [active, setActive] = useState(0);
  const era = ERAS[active];

  return (
    <section className="section" id="legacy">
      <div className="container">
        <SectionHead
          eyebrow="OUR LEGACY"
          title="Twelve Years in the Making"
          note="Select an era below to explore how CSEC ASTU evolved from a student study circle into a multi-division engineering institution."
        />

        <div className="era-tabs" role="tablist" aria-label="Club eras">
          {ERAS.map((item, i) => (
            <button
              key={item.year}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`era-tab${i === active ? " is-active" : ""}`}
              data-reveal
              data-reveal-delay={i * 70}
              onClick={() => setActive(i)}
            >
              <span>{item.name}</span>
              <strong>{item.year}</strong>
            </button>
          ))}
        </div>

        <div className="era-panel" key={era.year} role="tabpanel">
          <div className="era-copy">
            <p className="card-label">{era.label}</p>
            <h3>{era.title}</h3>
            <p className="card-body era-body">{era.body}</p>
            <p className="mono-line">{era.shift}</p>
          </div>
          <figure className="photo-figure">
            <span className="photo-frame">
              <img key={era.image} className="era-photo" src={era.image} alt={era.alt} width={era.width} height={era.height} loading="lazy" decoding="async" style={{ objectPosition: era.position }} />
            </span>
            <figcaption>{era.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
