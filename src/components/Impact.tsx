import CountUp from "../hooks/CountUp";
import SectionHead from "./SectionHead";

const STATS = [
  {
    label: "CONTINUITY",
    value: 12,
    suffix: "",
    title: "Years of History",
    body: "Unbroken student-led technical leadership at ASTU.",
    bronze: false,
  },
  {
    label: "CURRENT COHORT",
    value: 140,
    suffix: "+",
    title: "Active Members",
    body: "Engineers, competitive programmers, and researchers active today.",
    bronze: false,
  },
  {
    label: "CUMULATIVE REACH",
    value: 500,
    suffix: "+",
    title: "Members Over the Years",
    body: "Alumni and builders contributing across industry and academia.",
    bronze: true,
  },
];

const PROOF = [
  {
    label: "NATIONAL HOST",
    title: "ETCPC Hosting",
    body: "Organizing the Ethiopian Collegiate Programming Contest at ASTU.",
  },
  {
    label: "GLOBAL STAGE",
    title: "ICPC Finalists",
    body: "CSEC ASTU teams advancing to International Collegiate Programming Contest finals.",
  },
  {
    label: "APPLIED INNOVATION",
    title: "Hackathon Achievements",
    body: "Recognized student engineering teams across regional and national hackathons.",
  },
];

export default function Impact() {
  return (
    <section className="section" id="impact">
      <div className="container">
        <SectionHead
          eyebrow="OUR IMPACT"
          title="Twelve Years in Numbers"
          note="A sustained record of community growth, competitive excellence, and university-wide engineering delivery."
        />
        <div className="stat-grid">
          {STATS.map((stat, i) => (
            <article className="stat-card" key={stat.label} data-reveal data-reveal-delay={i * 90}>
              <p className="card-label">{stat.label}</p>
              <p className={`stat-value${stat.bronze ? " is-bronze" : ""}`}>
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <h3>{stat.title}</h3>
              <p className="card-body">{stat.body}</p>
            </article>
          ))}
        </div>
        <div className="proof-grid">
          {PROOF.map((item, i) => (
            <article className="proof-item" key={item.label} data-reveal data-reveal-delay={i * 90}>
              <p className="card-label">{item.label}</p>
              <h3>{item.title}</h3>
              <p className="card-body">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
