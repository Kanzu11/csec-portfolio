import { useEffect, useRef, useState } from "react";

const DEFAULT_INTERESTS = ["Recruitment", "Research", "Mentorship", "Sponsorship", "Workshops"];

/**
 * Shared partnership inquiry modal used on Home and the Partner page.
 * Pre-selects the clicked partnership track, builds a clean formatted
 * inquiry message, and offers 1-click Copy or Email launch.
 */
export default function PartnerDialog({
  open,
  onClose,
  interests = DEFAULT_INTERESTS,
  initialInterest,
}: {
  open: boolean;
  onClose: () => void;
  interests?: string[];
  initialInterest?: string;
}) {
  const [interest, setInterest] = useState(initialInterest ?? interests[0]);
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setInterest(initialInterest && interests.includes(initialInterest) ? initialInterest : interests[0]);
    setCopied(false);
    const id = window.setTimeout(() => nameRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, initialInterest, interests, onClose]);

  if (!open) return null;

  const parts = [
    `Dear CSEC ASTU Leadership,`,
    `My name is ${name.trim() || "[Your Name]"} with ${org.trim() || "[Organization]"}.`,
    `We would like to discuss: ${interest}.`,
  ];
  if (email.trim()) parts.push(`Reply-to: ${email.trim()}`);
  if (note.trim()) parts.push(`Context: ${note.trim()}`);

  const inquiry = parts.join("\n");

  const copyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(inquiry);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="partner-dialog-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="dialog-close" aria-label="Close dialog" onClick={onClose}>
          ×
        </button>
        <p className="eyebrow">PARTNER WITH US • INQUIRY</p>
        <h3 id="partner-dialog-title">Start a partnership conversation</h3>

        <div className="dialog-row">
          <label>
            Your name
            <input
              ref={nameRef}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Abebe Kebede"
              autoComplete="name"
            />
          </label>
          <label>
            Organization
            <input
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              placeholder="e.g. Acme Labs"
              autoComplete="organization"
            />
          </label>
        </div>

        <div className="dialog-row">
          <label>
            Partnership track
            <select value={interest} onChange={(e) => setInterest(e.target.value)}>
              {interests.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            Work email (optional)
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              autoComplete="email"
            />
          </label>
        </div>

        <label>
          Short note or timeline (optional)
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Share a quick goal, event window, or role you are hiring for."
            rows={2}
          />
        </label>

        <p className="dialog-preview">{inquiry}</p>

        <div className="dialog-actions">
          <button type="button" className="btn btn-dark" onClick={copyInquiry}>
            {copied ? "Copied to clipboard ✓" : "Copy inquiry"}
          </button>
          <a
            className="btn btn-outline"
            href={`mailto:partnerships@csec-astu.org?subject=${encodeURIComponent(
              "Partnership inquiry: " + interest,
            )}&body=${encodeURIComponent(inquiry)}`}
          >
            Open in Email <span className="btn-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
