import PartnerDialog from "./PartnerDialog";
import CsecLogo from "./CsecLogo";
import { PartnerMotionIcon } from "./MotionIcons";

const CARDS = [
  {
    label: "RECRUITMENT",
    title: "Emerging Talent",
    body: "Direct access to 140+ active builders and ICPC-trained engineers.",
  },
  {
    label: "RESEARCH",
    title: "Technical Collab",
    body: "Co-develop applied research and campus engineering initiatives.",
  },
  {
    label: "ADVISORY",
    title: "Mentorship",
    body: "Pair senior engineers with student project and contest cohorts.",
  },
  {
    label: "EVENTS",
    title: "Sponsorship",
    body: "Support ETCPC hosting, hackathons, and student travel grants.",
  },
  {
    label: "TRAINING",
    title: "Workshops",
    body: "Host guest sessions and knowledge-sharing clinics on campus.",
  },
];

export default function Partner({
  dialogOpen,
  onOpenDialog,
  onCloseDialog,
}: {
  dialogOpen: boolean;
  onOpenDialog: () => void;
  onCloseDialog: () => void;
}) {
  return (
    <footer className="partner" id="partner">
      <div className="container">
        <div className="partner-head" data-reveal>
          <div>
            <p className="eyebrow eyebrow-light">PARTNER WITH US • ASTU</p>
            <h2>Build the Next Chapter With Us</h2>
            <p className="partner-lede">
              Collaborate with CSEC ASTU to connect with emerging engineering talent, co-host
              technical workshops, mentor student divisions, and sponsor flagship contests.
            </p>
          </div>
          <button type="button" className="btn btn-light" onClick={onOpenDialog}>
            Let&apos;s Build What Comes Next{" "}
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>

        <div className="partner-grid">
          {CARDS.map((card, i) => (
            <article className="partner-card" key={card.label} data-reveal data-reveal-delay={i * 65}>
              <div className="partner-card-top">
                <p className="card-label card-label-light" style={{ margin: 0 }}>{card.label}</p>
                <span className="motion-icon-badge motion-icon-badge-dark">
                  <PartnerMotionIcon index={i} size={20} />
                </span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>

        <div className="footer-row">
          <p className="footer-brand">
            <CsecLogo variant="badge" size={28} />
            <span>CSEC ASTU • Deka Adi, Adama, Ethiopia</span>
          </p>
          <p className="footer-links">
            <a href="#/work">Work &amp; Divisions</a>
            <span aria-hidden="true">•</span>
            <a href="#/partner">Partner</a>
            <span aria-hidden="true">•</span>
            <a href="#/admin">Admin Studio</a>
          </p>
          <p>
            Built by{" "}
            <a href="https://github.com/Kanzu11/csec-portfolio" target="_blank" rel="noreferrer">
              A2K team
            </a>{" "}
            •{" "}
            <a href="mailto:partnerships@csec-astu.org">partnerships@csec-astu.org</a>
          </p>
        </div>
      </div>

      <PartnerDialog open={dialogOpen} onClose={onCloseDialog} />
    </footer>
  );
}
