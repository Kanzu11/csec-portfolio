/**
 * Custom monoline SVG motion icons for CSEC ASTU.
 * Styled with currentColor + var(--bronze) accents and driven by pure CSS
 * animations (hover response + gentle scroll-reveal draw) in styles.css.
 */

export function LiveBeacon({ label }: { label?: string }) {
  return (
    <span className="live-beacon" aria-label={label || "Live"}>
      <span className="live-beacon-ring" aria-hidden="true" />
      <span className="live-beacon-core" aria-hidden="true" />
    </span>
  );
}

/* ---------- Impact Stats ---------- */

export function HistoryDialIcon() {
  return (
    <svg className="motion-icon mi-dial" viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="10.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 6.5v2M14 19.5v2M6.5 14h2M19.5 14h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <g className="mi-dial-hand">
        <line x1="14" y1="14" x2="14" y2="8" stroke="var(--bronze)" strokeWidth="2" strokeLinecap="round" />
      </g>
      <circle cx="14" cy="14" r="1.8" fill="var(--bronze)" />
    </svg>
  );
}

export function CohortNetworkIcon() {
  return (
    <svg className="motion-icon mi-network" viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
      <path className="mi-edge" d="M6.5 19.5 14 7.5l7.5 12H6.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" opacity="0.65" />
      <circle className="mi-node mi-n1" cx="14" cy="7.5" r="2.7" fill="var(--white)" stroke="var(--bronze)" strokeWidth="1.8" />
      <circle className="mi-node mi-n2" cx="6.5" cy="19.5" r="2.7" fill="var(--white)" stroke="currentColor" strokeWidth="1.7" />
      <circle className="mi-node mi-n3" cx="21.5" cy="19.5" r="2.7" fill="var(--white)" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function AlumniRippleIcon() {
  return (
    <svg className="motion-icon mi-ripple" viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
      <circle className="mi-ring mi-r1" cx="14" cy="14" r="10.5" stroke="currentColor" strokeWidth="1.35" opacity="0.45" />
      <circle className="mi-ring mi-r2" cx="14" cy="14" r="6.8" stroke="var(--bronze)" strokeWidth="1.5" opacity="0.8" />
      <circle cx="14" cy="14" r="2.8" fill="var(--bronze)" />
    </svg>
  );
}

/* ---------- Proofs & Achievements ---------- */

export function ContestHostIcon() {
  return (
    <svg className="motion-icon mi-podium" viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
      <rect className="mi-bar mi-b1" x="4" y="14" width="5.5" height="9.5" rx="1" stroke="currentColor" strokeWidth="1.6" />
      <rect className="mi-bar mi-b2" x="11.25" y="7.5" width="5.5" height="16" rx="1" stroke="var(--bronze)" strokeWidth="1.8" />
      <rect className="mi-bar mi-b3" x="18.5" y="11" width="5.5" height="12.5" rx="1" stroke="currentColor" strokeWidth="1.6" />
      <line x1="3" y1="23.5" x2="25" y2="23.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function GlobalStageIcon() {
  return (
    <svg className="motion-icon mi-globe" viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="1.55" />
      <ellipse cx="14" cy="14" rx="4.5" ry="9.5" stroke="currentColor" strokeWidth="1.3" opacity="0.65" />
      <line x1="4.8" y1="14" x2="23.2" y2="14" stroke="currentColor" strokeWidth="1.3" opacity="0.65" />
      <g className="mi-orbit">
        <circle cx="23.5" cy="14" r="2.2" fill="var(--bronze)" />
      </g>
    </svg>
  );
}

export function CtfShieldIcon() {
  return (
    <svg className="motion-icon mi-shield" viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
      <path d="M14 3.5 22.5 7v7.2c0 5.3-3.6 8.9-8.5 10.6-4.9-1.7-8.5-5.3-8.5-10.6V7L14 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <line className="mi-scan" x1="8.5" y1="13" x2="19.5" y2="13" stroke="var(--bronze)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="m10.5 14 2.4 2.4 4.8-4.8" stroke="var(--bronze)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- Five Technical Divisions ---------- */

export function DivisionMotionIcon({ id, size = 20 }: { id: string; size?: number }) {
  if (id === "development") {
    return (
      <svg className="motion-icon mi-dev" viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <rect x="2.5" y="4" width="19" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path className="mi-bracket-l" d="m8.8 9.8-2.6 2.5 2.6 2.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        <path className="mi-bracket-r" d="m15.2 9.8 2.6 2.5-2.6 2.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        <line className="mi-cursor" x1="12.7" y1="9" x2="11.3" y2="15.5" stroke="var(--bronze)" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "competitive-programming") {
    return (
      <svg className="motion-icon mi-graph" viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <path className="mi-path-flow" d="M5 17 10 8l5 7 4-9" stroke="var(--bronze)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="17" r="2.2" fill="var(--cream)" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="10" cy="8" r="2.2" fill="var(--cream)" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="15" cy="15" r="2.2" fill="var(--cream)" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="19" cy="6" r="2.2" fill="var(--bronze)" />
      </svg>
    );
  }
  if (id === "cybersecurity") {
    return (
      <svg className="motion-icon mi-lock" viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <rect x="4.5" y="10.5" width="15" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path className="mi-shackle" d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle className="mi-keyhole" cx="12" cy="15.5" r="1.7" fill="var(--bronze)" />
      </svg>
    );
  }
  if (id === "ai-and-data") {
    return (
      <svg className="motion-icon mi-neural" viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <path d="M5.5 7 12 12l6.5-5M5.5 17 12 12l6.5 5M12 4.5v15" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
        <circle className="mi-dot mi-d1" cx="5.5" cy="7" r="2" fill="currentColor" />
        <circle className="mi-dot mi-d2" cx="18.5" cy="7" r="2" fill="currentColor" />
        <circle className="mi-dot mi-d3" cx="5.5" cy="17" r="2" fill="currentColor" />
        <circle className="mi-dot mi-d4" cx="18.5" cy="17" r="2" fill="currentColor" />
        <circle className="mi-dot mi-dc" cx="12" cy="12" r="2.8" fill="var(--bronze)" />
      </svg>
    );
  }
  return (
    <svg className="motion-icon mi-bezier" viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
      <path className="mi-curve" d="M4.5 18C6.5 8 17.5 16 19.5 6" stroke="var(--bronze)" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="4.5" y1="6.5" x2="11" y2="6.5" stroke="currentColor" strokeWidth="1.3" opacity="0.55" />
      <circle cx="4.5" cy="18" r="2" fill="var(--cream)" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="19.5" cy="6" r="2" fill="var(--bronze)" />
      <circle className="mi-handle" cx="11.5" cy="6.5" r="1.7" fill="currentColor" />
    </svg>
  );
}

/* ---------- Five Partnership Tracks ---------- */

export function PartnerMotionIcon({ index, size = 22 }: { index: number; size?: number }) {
  const kind = index % 5;
  if (kind === 0) {
    // Recruitment / People
    return (
      <svg className="motion-icon mi-partner" viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <circle cx="9.5" cy="8.5" r="3.2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3.5 19.2c0-3 2.7-5.2 6-5.2s6 2.2 6 5.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path className="mi-accent-stroke" d="M16.5 7.5a2.6 2.6 0 0 1 0 5M18 14.5c2 .6 3.2 2 3.2 4.2" stroke="var(--bronze-light)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 1) {
    // Technical Collab / Layers
    return (
      <svg className="motion-icon mi-partner" viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <path className="mi-layer-top" d="M12 3.5 21 8l-9 4.5L3 8l9-4.5Z" stroke="var(--bronze-light)" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="m3 12.5 9 4.5 9-4.5" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m3 16.5 9 4.5 9-4.5" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
      </svg>
    );
  }
  if (kind === 2) {
    // Mentorship / Compass
    return (
      <svg className="motion-icon mi-partner" viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <polygon className="mi-needle" points="10.2,10.2 16,8 13.8,13.8 8,16" stroke="var(--bronze-light)" strokeWidth="1.6" fill="none" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="1.2" fill="var(--bronze-light)" />
      </svg>
    );
  }
  if (kind === 3) {
    // Sponsorship / Trophy / Star
    return (
      <svg className="motion-icon mi-partner" viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <path d="M7 4.5h10v5a5 5 0 0 1-10 0v-5Z" stroke="var(--bronze-light)" strokeWidth="1.7" />
        <path d="M7 6.5H4.5v1.5A3 3 0 0 0 7.5 11M17 6.5h2.5v1.5a3 3 0 0 1-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 14.5v4.5M8.5 19.5h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  // Workshops / Terminal
  return (
    <svg className="motion-icon mi-partner" viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="m7.5 10 3 2.5-3 2.5" stroke="var(--bronze-light)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <line className="mi-cursor" x1="12.5" y1="15" x2="16.5" y2="15" stroke="var(--bronze-light)" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}
