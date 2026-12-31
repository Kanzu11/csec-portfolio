import { useEffect, useRef, useState, type KeyboardEvent } from "react";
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
    label: "CHAPTER 01 • 2014",
    title: "Founding Circle in ASTU Computing Labs",
    body: "A focused cohort of Computer Science and Engineering undergraduates began meeting after lectures to practice algorithms, share systems knowledge, and formalize peer mentorship.",
    shift: "KEY SHIFT — Peer-led study sessions formalized into a university club.",
    image: "/images/club-session.jpg",
    alt: "CSEC ASTU member speaking to seated members during a club session",
    caption: "CSEC ASTU members gathered in technical session on campus",
    position: "62% 42%",
    width: 1280,
    height: 960,
  },
  {
    name: "EXPANSION",
    year: "2017",
    label: "CHAPTER 02 • 2017",
    title: "Specialized Divisions Take Shape",
    body: "Weekly gatherings evolved into structured technical divisions—giving members dedicated tracks, leads, code reviews, and a repeatable semester training calendar.",
    shift: "KEY SHIFT — One study circle matured into a multi-division institution.",
    image: "/images/club-group.jpg",
    alt: "CSEC ASTU members gathered for a group photo",
    caption: "CSEC ASTU members gathered on campus in Adama",
    position: "50% 38%",
    width: 867,
    height: 648,
  },
  {
    name: "COMPETITION",
    year: "2020",
    label: "CHAPTER 03 • 2020",
    title: "Contest Culture Becomes Core Discipline",
    body: "Mock contests, algorithm clinics, and team selection trials established a weekly rhythm preparing ASTU teams for ETCPC hosting and international ICPC pathways.",
    shift: "KEY SHIFT — Competitive programming moved from side interest to discipline.",
    image: "/images/etcpc-contest.jpg",
    alt: "Students competing in a collegiate programming contest hall",
    caption: "University teams competing in the ETCPC hall at ASTU",
    position: "50% 45%",
    width: 960,
    height: 720,
  },
  {
    name: "INFRASTRUCTURE",
    year: "2023",
    label: "CHAPTER 04 • 2023",
    title: "Shipping Software for the Whole Campus",
    body: "Club teams began maintaining real production software serving the university community—most notably digital portals connecting colleges, departments, and students.",
    shift: "KEY SHIFT — Club builds crossed into university infrastructure.",
    image: "/images/club-collage.jpg",
    alt: "Collage of CSEC ASTU club activities and sessions",
    caption: "Archive collage of CSEC ASTU sessions and community events",
    position: "32% 30%",
    width: 1280,
    height: 1280,
  },
  {
    name: "PRESENT",
    year: "2026",
    label: "CHAPTER 05 • 2026",
    title: "140+ Builders, Five Divisions, One Legacy",
    body: "Today CSEC ASTU runs contests, hackathons, CTF labs, and production builds with an active community of 140+ builders and alumni mentoring from industry.",
    shift: "KEY SHIFT — Alumni return as mentors, reviewers, and hiring partners.",
    image: "/images/hackfest-award.jpg",
    alt: "Award presentation in front of a CSEC ASTU hackfest banner",
    caption: "Award presentation at a CSEC ASTU HackFest",
    position: "50% 32%",
    width: 1280,
    height: 960,
  },
];

export default function Legacy() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document !== "undefined" ? !document.hidden : true,
  );
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0].isIntersecting),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!autoPlay || !inView || !tabVisible) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % ERAS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay, inView, tabVisible]);

  const selectEra = (index: number) => {
    setAutoPlay(false);
    setActive(index);
  };

  const era = ERAS[active];
  const progressPct = ((active + 1) / ERAS.length) * 100;

  const onTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectEra((active + 1) % ERAS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectEra((active - 1 + ERAS.length) % ERAS.length);
    }
  };

  return (
    <section className="section" id="legacy" ref={sectionRef}>
      <div className="container">
        <SectionHead
          eyebrow="OUR LEGACY"
          title="Twelve Years in the Making"
          note="Move across each chapter to see how CSEC ASTU grew from an after-lecture study circle into a five-division engineering club."
        />

        <div className="era-track-wrap" aria-hidden="true">
          <div className="era-progress-rail">
            <div className="era-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div
          className="era-tabs"
          role="tablist"
          aria-label="Club eras"
          onKeyDown={onTabKeyDown}
        >
          {ERAS.map((item, i) => (
            <button
              key={item.year}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`era-tab${i === active ? " is-active" : ""}`}
              data-reveal
              data-reveal-delay={i * 60}
              onClick={() => selectEra(i)}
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
            <div className="era-controls">
              <button
                type="button"
                className="btn btn-outline btn-small"
                disabled={active === 0}
                onClick={() => selectEra(Math.max(0, active - 1))}
              >
                ← Prev
              </button>
              <button
                type="button"
                className="btn btn-outline btn-small"
                disabled={active === ERAS.length - 1}
                onClick={() => selectEra(Math.min(ERAS.length - 1, active + 1))}
              >
                Next →
              </button>
              <span className="era-step-label">
                {String(active + 1).padStart(2, "0")} / {String(ERAS.length).padStart(2, "0")}
              </span>
            </div>
          </div>
          <figure className="photo-figure">
            <span className="photo-frame">
              <img
                key={era.image}
                className="era-photo"
                src={era.image}
                alt={era.alt}
                width={era.width}
                height={era.height}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: era.position }}
              />
            </span>
            <figcaption>{era.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
