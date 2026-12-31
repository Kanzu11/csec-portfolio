import SectionHead from "./SectionHead";

const PEOPLE = [
  {
    label: "STUDENT LEADERSHIP • FIVE DIVISIONS",
    title: "Division Leads & Technical Coordinators",
    body: "Each semester, elected student leads run weekly workshops, coordinate code reviews, onboard first-year builders, and keep five divisions shipping in sync.",
    meta: "FOCUS: Campus Web Systems & Peer Mentorship",
    image: "/images/club-session.jpg",
    alt: "CSEC ASTU member speaking during a club session on campus",
    position: "64% 40%",
    width: 1280,
    height: 960,
  },
  {
    label: "ALUMNI NETWORK • TWELVE COHORTS",
    title: "Twelve Cohorts of ASTU Engineers",
    body: "More than 500 members have passed through our labs since 2014. Alumni stay connected as guest speakers, architecture mentors, contest judges, and hiring contacts.",
    meta: "REACH: Software Industry, Research & Startups",
    image: "/images/hackfest-award.jpg",
    alt: "Members presenting an award at a CSEC ASTU HackFest",
    position: "66% 30%",
    width: 1280,
    height: 960,
  },
  {
    label: "CONTEST OPERATIONS • ETCPC HOST",
    title: "Problem Setters, Systems & Event Crew",
    body: "Hosting ETCPC at ASTU demands disciplined logistics—configuring contest workstations, testing problem sets, coordinating judges, and supporting visiting university teams.",
    meta: "TRACK: ETCPC Operations & Campus HackFest",
    image: "/images/etcpc-contest.jpg",
    alt: "University teams competing at workstations during ETCPC at ASTU",
    position: "50% 44%",
    width: 960,
    height: 720,
  },
];

export default function People() {
  return (
    <section className="section" id="people">
      <div className="container">
        <SectionHead
          eyebrow="OUR PEOPLE"
          title="The People Behind the Legacy"
          note="Student division leads, national contest organizers, and twelve cohorts of alumni mentoring incoming engineers."
        />
        <div className="people-grid">
          {PEOPLE.map((person, i) => (
            <article className="person-card" key={person.label} data-reveal data-reveal-delay={i * 80}>
              <span className="photo-frame person-photo">
                <img
                  src={person.image}
                  alt={person.alt}
                  width={person.width}
                  height={person.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: person.position }}
                />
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
