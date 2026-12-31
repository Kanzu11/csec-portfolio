import PartnerDialog from "./PartnerDialog";

const CARDS = [
  { label: "RECRUITMENT", title: "Emerging Talent", body: "Direct access to 140+ active builders and ICPC-trained engineers." },
  { label: "RESEARCH", title: "Technical Collab", body: "Co-develop applied research and campus engineering initiatives." },
  { label: "ADVISORY", title: "Mentorship", body: "Pair senior engineers with student project and contest cohorts." },
  { label: "EVENTS", title: "Sponsorship", body: "Support ETCPC hosting, hackathons, and student travel grants." },
  { label: "TRAINING", title: "Workshops", body: "Host guest sessions and knowledge-sharing clinics on campus." },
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
            <p className="eyebrow eyebrow-light">PARTNER WITH US</p>
            <h2>Build the Next Chapter With Us</h2>
            <p className="partner-lede">
              Collaborate with CSEC ASTU to connect with emerging engineering talent, co-host
              technical workshops, mentor student teams, and sponsor flagship contests.
            </p>
          </div>
          <button type="button" className="btn btn-light" onClick={onOpenDialog}>
            Let&apos;s Build What Comes Next <span className="btn-arrow" aria-hidden="true">→</span>
          </button>
        </div>

        <div className="partner-grid">
          {CARDS.map((card, i) => (
            <article className="partner-card" key={card.label} data-reveal data-reveal-delay={i * 70}>
              <p className="card-label card-label-light">{card.label}</p>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>

        <div className="footer-row">
          <p>CSEC ASTU • Adama Science and Technology University</p>
          <p>
            <a href="#/work">Work and Divisions</a> <span aria-hidden="true">•</span>{" "}
            <a href="#/partner">Partner</a> <span aria-hidden="true">•</span>{" "}
            <a href="#/admin">Admin demo</a>
          </p>
          <p>
            Contact (Placeholder):{" "}
            <a href="mailto:partnerships@csec-astu.org">partnerships@csec-astu.org</a>
          </p>
        </div>
      </div>

      <PartnerDialog open={dialogOpen} onClose={onCloseDialog} />
    </footer>
  );
}
