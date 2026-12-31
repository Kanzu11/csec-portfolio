import SectionHead from "./SectionHead";

const PEOPLE = [
  {
    label: "ACTIVE LEADERSHIP (PLACEHOLDER)",
    title: "Division Lead, Name TBD",
    body: "[Placeholder] Leads weekly software engineering workshops, coordinates code reviews, and mentors incoming first-year developers.",
    meta: "CONTRIBUTION: Campus Web Systems & Peer Mentorship",
    image: "/images/club-session.jpg",
    alt: "CSEC ASTU member speaking during a club session",
    position: "66% 40%",
    width: 1280,
    height: 960,
  },
  {
    label: "ALUMNI JOURNEY (PLACEHOLDER)",
    title: "Club Alumnus, Name TBD",
    body: "[Placeholder] Former competitive programming coordinator at ASTU, now working as a software engineer in industry while advising current teams.",
    meta: "ROLE: Software Engineer (Verified Details Pending)",
    image: "/images/hackfest-award.jpg",
    alt: "Member smiling during an award presentation at a CSEC ASTU hackfest",
    position: "76% 28%",
    width: 1280,
    height: 960,
  },
];

export default function People() {
  return (
    <section className="section" id="people">
      <div className="container">
        <SectionHead
          eyebrow="OUR PEOPLE"
          title="The People Behind the Legacy"
          note="PLACEHOLDER PROFILES • AWAITING VERIFIED BIOS"
          noteMono
        />
        <div className="people-grid">
          {PEOPLE.map((person, i) => (
            <article className="person-card" key={person.label} data-reveal data-reveal-delay={i * 90}>
              <span className="photo-frame person-photo">
                <img src={person.image} alt={person.alt} width={person.width} height={person.height} loading="lazy" decoding="async" style={{ objectPosition: person.position }} />
              </span>
              <div className="person-copy">
                <p className="card-label">{person.label}</p>
                <h3>{person.title}</h3>
                <p className="card-body">{person.body}</p>
                <p className="mono-line">{person.meta}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
