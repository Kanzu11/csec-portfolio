import CountUp from "../hooks/CountUp";
import SectionHead from "./SectionHead";
import {
  AlumniRippleIcon,
  CohortNetworkIcon,
  ContestHostIcon,
  CtfShieldIcon,
  GlobalStageIcon,
  HistoryDialIcon,
} from "./MotionIcons";

const STATS = [
  {
    label: "CONTINUITY • EST. 2014",
    value: 12,
    suffix: "",
    title: "Years of History",
    body: "Unbroken student-led technical leadership at Adama Science and Technology University.",
    bronze: false,
    icon: "dial",
  },
  {
    label: "CURRENT COHORT • ASTU",
    value: 140,
    suffix: "+",
    title: "Active Members",
    body: "Engineers, competitive programmers, security researchers, and designers building today.",
    bronze: false,
    icon: "network",
  },
  {
    label: "CUMULATIVE REACH • ALUMNI",
    value: 500,
    suffix: "+",
    title: "Members Over the Years",
    body: "Graduates and builders contributing across software industry, research, and startups.",
    bronze: true,
    icon: "ripple",
  },
];

const PROOF = [
  {
    label: "NATIONAL HOST • VERIFIED",
    title: "ETCPC Regional Host",
    body: "Organizing the Ethiopian Collegiate Programming Contest at ASTU with student-run judging and systems.",
    icon: "podium",
  },
  {
    label: "GLOBAL STAGE • ICPC",
    title: "ICPC Finalists",
    body: "CSEC ASTU teams advancing along Ethiopia's pathway to International Collegiate Programming Contest finals.",
    icon: "globe",
  },
  {
    label: "PODIUM FINISHES • PUBLIC",
    title: "Hackathons & CTF Results",
    body: "Recognized campus engineering teams including HackFest and 3rd place at the Ethio telecom CTF.",
    icon: "shield",
  },
];

export default function Impact() {
  return (
    <section className="section" id="impact">
      <div className="container">
        <SectionHead
          eyebrow="OUR IMPACT"
          title="Twelve Years in Numbers"
          note="A sustained record of community growth, competitive rigor, and university-wide engineering delivery."
        />
        <div className="stat-grid">
          {STATS.map((stat, i) => (
            <article className="stat-card" key={stat.label} data-reveal data-reveal-delay={i * 80}>
              <div className="stat-card-top">
                <p className="card-label" style={{ margin: 0 }}>{stat.label}</p>
                <span className="motion-icon-badge">
                  {stat.icon === "dial" && <HistoryDialIcon />}
                  {stat.icon === "network" && <CohortNetworkIcon />}
                  {stat.icon === "ripple" && <AlumniRippleIcon />}
                </span>
              </div>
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
            <article className="proof-item" key={item.label} data-reveal data-reveal-delay={i * 80}>
              <div className="proof-head">
                <span className="motion-icon-badge motion-icon-badge-sm">
                  {item.icon === "podium" && <ContestHostIcon />}
                  {item.icon === "globe" && <GlobalStageIcon />}
                  {item.icon === "shield" && <CtfShieldIcon />}
                </span>
                <p className="card-label" style={{ margin: 0 }}>{item.label}</p>
              </div>
              <h3>{item.title}</h3>
              <p className="card-body">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
