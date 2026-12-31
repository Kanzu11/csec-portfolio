import { useEffect, useState } from "react";

const DEFAULT_INTERESTS = ["Recruitment", "Research", "Mentorship", "Sponsorship", "Workshops"];

/**
 * Partnership inquiry dialog shared by the homepage footer and the
 * Partner page. It copies the inquiry to the clipboard or opens an
 * email. Connect a real inbox or form service before launch.
 */
export default function PartnerDialog({
  open,
  onClose,
  interests = DEFAULT_INTERESTS,
}: {
  open: boolean;
  onClose: () => void;
  interests?: string[];
}) {
  const [interest, setInterest] = useState(interests[0]);
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const inquiry =
    interests === DEFAULT_INTERESTS
      ? `Hello CSEC ASTU, I am ${name || "[name]"} from ${org || "[organization]"}. We are interested in ${interest.toLowerCase()} partnership.`
      : `Hello CSEC ASTU, I am ${name || "[name]"} from ${org || "[organization]"}. We would like to talk about this partnership option: ${interest}.`;

  const copyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(inquiry);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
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
        <button type="button" className="dialog-close" aria-label="Close" onClick={onClose}>
          ×
        </button>
        <p className="eyebrow">PARTNER WITH US</p>
        <h3 id="partner-dialog-title">Start a partnership inquiry</h3>
        <label>
          Your name
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </label>
        <label>
          Organization
          <input value={org} onChange={(e) => setOrg(e.target.value)} autoComplete="organization" />
        </label>
        <label>
          Interest
          <select value={interest} onChange={(e) => setInterest(e.target.value)}>
            {interests.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <p className="dialog-preview">{inquiry}</p>
        <div className="dialog-actions">
          <button type="button" className="btn btn-dark" onClick={copyInquiry}>
            {copied ? "Copied" : "Copy inquiry"}
          </button>
          <a
            className="btn btn-outline"
            href={`mailto:partnerships@csec-astu.org?subject=${encodeURIComponent("Partnership inquiry: " + interest)}&body=${encodeURIComponent(inquiry)}`}
          >
            Email instead
          </a>
        </div>
      </div>
    </div>
  );
}
