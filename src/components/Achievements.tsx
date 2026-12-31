import { useState } from "react";
import SectionHead from "./SectionHead";
import { ACHIEVEMENTS } from "../data/content";
import { ContestHostIcon, CtfShieldIcon, GlobalStageIcon } from "./MotionIcons";

function AchievementIcon({ id }: { id: string }) {
  if (id === "etcpc-host") return <ContestHostIcon />;
  if (id === "hackathons-ctfs") return <CtfShieldIcon />;
  return <GlobalStageIcon />;
}

export default function Achievements() {
  const [active, setActive] = useState(0);
  const current = ACHIEVEMENTS[active];

  return (
    <section className="section" id="achievements">
      <div className="container">
        <SectionHead
          eyebrow="OUR ACHIEVEMENTS"
          title="Credibility Earned Through Rigor"
          note="Select a milestone to inspect the verified track record and corresponding campus proof."
        />
        <div className="achievements-grid">
          <div className="achievement-list" role="tablist" aria-label="Club achievements">
            {ACHIEVEMENTS.map((item, i) => (
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`achievement-item${i === active ? " is-active" : ""}`}
                key={item.id}
                data-reveal="slide"
                data-reveal-delay={i * 75}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
              >
                <div className="achievement-head">
                  <span className="motion-icon-badge motion-icon-badge-sm">
                    <AchievementIcon id={item.id} />
                  </span>
                  <p className="achievement-meta" style={{ margin: 0 }}>{item.tag}</p>
                </div>
                <h3>{item.title}</h3>
                <p className="achievement-sub">{item.subtitle}</p>
                <p className="card-body">{item.summary}</p>
              </button>
            ))}
          </div>

          <div className="achievements-media" data-reveal="curtain">
            <figure className="photo-figure">
              <span className="photo-frame">
                <img
                  key={current.image}
                  className="achievement-photo"
                  src={current.image}
                  alt={current.alt}
                  style={{ objectPosition: current.position }}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <figcaption>{current.caption}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
