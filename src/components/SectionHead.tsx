export default function SectionHead({
  eyebrow,
  title,
  note,
  noteMono = false,
}: {
  eyebrow: string;
  title: string;
  note?: string;
  noteMono?: boolean;
}) {
  const words = title.split(" ");
  return (
    <div className="section-head" data-reveal>
      <div>
        <p className="eyebrow eyebrow-rule">
          <span className="eyebrow-text">{eyebrow}</span>
          <span className="eyebrow-line" aria-hidden="true" />
        </p>
        <h2 aria-label={title}>
          {words.map((word, i) => (
            <span className="title-word" key={i} aria-hidden="true" style={{ transitionDelay: `${120 + i * 70}ms` }}>
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </h2>
      </div>
      {note && <p className={noteMono ? "section-note mono-note" : "section-note"}>{note}</p>}
    </div>
  );
}
