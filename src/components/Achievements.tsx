import SectionHead from "./SectionHead";

const ITEMS = [
  {
    title: "ETCPC Hosting",
    body: "Hosted the Ethiopian Collegiate Programming Contest (ETCPC) at ASTU, bringing together university teams nationwide.",
  },
  {
    title: "ICPC Finalists",
    body: "Trained ASTU student teams who qualified for and competed in International Collegiate Programming Contest (ICPC) finals.",
  },
  {
    title: "Hackathon Achievements",
    body: "[Placeholder] Verified podium placements and engineering awards across regional hackathons.",
  },
];

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <SectionHead eyebrow="OUR ACHIEVEMENTS" title="Credibility Earned Through Rigor" />
        <div className="achievements-grid">
          <div className="achievement-list">
            {ITEMS.map((item, i) => (
              <article className={`achievement-item${i === 0 ? " is-first" : ""}`} key={item.title} data-reveal data-reveal-delay={i * 90}>
                <h3>{item.title}</h3>
                <p className="card-body">{item.body}</p>
              </article>
            ))}
          </div>
          <figure className="photo-figure" data-reveal>
            <span className="photo-frame">
              <img
                src="/images/etcpc-contest.jpg"
                alt="University teams competing at workstations in the ETCPC contest hall at ASTU"
                width={960}
                height={720}
                style={{ objectPosition: "50% 45%" }}
                loading="lazy"
                decoding="async"
              />
            </span>
            <figcaption>Programming contest hall at ASTU</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
