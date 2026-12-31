import { useRef, useState, type PointerEvent } from "react";
import CsecLogo from "./CsecLogo";

interface CodeLine {
  text: string;
  tone: string;
  indent: number;
}

interface HeroMode {
  id: string;
  label: string;
  file: string;
  note: string;
  lines: CodeLine[];
}

const HERO_MODES: HeroMode[] = [
  {
    id: "algorithms",
    label: "Algorithms",
    file: "dijkstra.cpp",
    note: "ETCPC Regional Host • ICPC Training",
    lines: [
      { text: "for (int i = 0; i < n; ++i) {", tone: "kw", indent: 0 },
      { text: "if (visited[v]) continue;", tone: "fn", indent: 1 },
      { text: "dist[v] = dist[u] + w;", tone: "plain", indent: 1 },
      { text: "pq.push({dist[v], v});", tone: "str", indent: 1 },
      { text: "}", tone: "kw", indent: 0 },
      { text: "while (!pq.empty()) {", tone: "kw", indent: 0 },
      { text: "auto [d, u] = pq.top();", tone: "fn", indent: 1 },
      { text: "// relax every contest edge", tone: "com", indent: 1 },
      { text: "for (auto [v, w] : adj[u])", tone: "plain", indent: 1 },
      { text: "if (d + w < dist[v])", tone: "str", indent: 2 },
      { text: "dist[v] = d + w;", tone: "plain", indent: 3 },
      { text: "}", tone: "kw", indent: 0 },
      { text: "return dist[target];", tone: "fn", indent: 0 },
    ],
  },
  {
    id: "infrastructure",
    label: "Campus Systems",
    file: "colleges_portal.ts",
    note: "Live Campus Software • colleges.astu.edu.et",
    lines: [
      { text: "export async function loadColleges() {", tone: "kw", indent: 0 },
      { text: "const cache = await readIndex();", tone: "fn", indent: 1 },
      { text: "// serve ASTU departments fast", tone: "com", indent: 1 },
      { text: "return cache.map((college) => ({", tone: "plain", indent: 1 },
      { text: "id: college.slug,", tone: "str", indent: 2 },
      { text: "programs: college.departments,", tone: "plain", indent: 2 },
      { text: "verified: true,", tone: "kw", indent: 2 },
      { text: "}));", tone: "plain", indent: 1 },
      { text: "}", tone: "kw", indent: 0 },
      { text: "const status = 'production';", tone: "str", indent: 0 },
      { text: "deploy('colleges.astu.edu.et');", tone: "fn", indent: 0 },
    ],
  },
  {
    id: "security",
    label: "Security",
    file: "ctf_audit.py",
    note: "3rd Place • Ethio telecom CTF",
    lines: [
      { text: "def verify_service(endpoint: str):", tone: "kw", indent: 0 },
      { text: "headers = inspect_tls(endpoint)", tone: "fn", indent: 1 },
      { text: "# harden before national finals", tone: "com", indent: 1 },
      { text: "if not headers.strict_csp:", tone: "kw", indent: 1 },
      { text: "report('missing_csp_policy')", tone: "str", indent: 2 },
      { text: "findings = scan_auth_flows()", tone: "plain", indent: 1 },
      { text: "assert len(findings) == 0", tone: "fn", indent: 1 },
      { text: "return {'status': 'hardened'}", tone: "str", indent: 1 },
      { text: "", tone: "plain", indent: 0 },
      { text: "if __name__ == '__main__':", tone: "kw", indent: 0 },
      { text: "verify_service('csec-astu.org')", tone: "fn", indent: 1 },
    ],
  },
];

const METRICS = [
  { value: "12 YRS", label: "Since 2014" },
  { value: "140+", label: "Active Builders" },
  { value: "5", label: "Tech Divisions" },
  { value: "ETCPC", label: "Regional Host" },
];

function ModeIcon({ id }: { id: string }) {
  if (id === "algorithms") {
    return (
      <svg className="hero-tab-icon" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="3" cy="8" r="1.8" />
        <circle cx="12.5" cy="3.5" r="1.8" />
        <circle cx="12.5" cy="12.5" r="1.8" />
        <path d="M4.6 7.1 10.9 4.4M4.6 8.9l6.3 2.7" />
      </svg>
    );
  }
  if (id === "infrastructure") {
    return (
      <svg className="hero-tab-icon" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="2" y="2.5" width="12" height="4.5" rx="1" />
        <rect x="2" y="9" width="12" height="4.5" rx="1" />
        <circle cx="5" cy="4.75" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="5" cy="11.25" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg className="hero-tab-icon" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M8 1.8 13 3.7v4c0 3.2-2.1 5.4-5 6.5-2.9-1.1-5-3.3-5-6.5v-4L8 1.8Z" />
      <path d="m6 8 1.4 1.4L10.3 6.5" />
    </svg>
  );
}

export default function Hero() {
  const [modeIndex, setModeIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const mode = HERO_MODES[modeIndex];

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = panelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--px", nx.toFixed(3));
      el.style.setProperty("--py", ny.toFixed(3));
    });
  };

  const handlePointerLeave = () => {
    const el = panelRef.current;
    if (!el) return;
    cancelAnimationFrame(rafRef.current);
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-in" style={{ animationDelay: "50ms" }}>
            COMPUTER SCIENCE &amp; ENGINEERING CLUB • ASTU
          </p>
          <h1>
            <span className="hero-line" style={{ animationDelay: "140ms" }}>
              12 Years of Building
            </span>
            <span className="hero-line" style={{ animationDelay: "250ms" }}>
              the Future.
            </span>
          </h1>
          <p className="hero-lede hero-in" style={{ animationDelay: "370ms" }}>
            Founded in 2014 at Adama Science and Technology University, CSEC ASTU develops
            software engineers, trains national competitive programming finalists, and ships
            production digital infrastructure for our campus.
          </p>
          <div className="hero-actions hero-in" style={{ animationDelay: "480ms" }}>
            <a className="btn btn-dark" href="#legacy">
              Explore Our Legacy{" "}
              <span className="btn-arrow btn-arrow-down" aria-hidden="true">
                ↓
              </span>
            </a>
            <a className="btn btn-outline" href="#/partner">
              Partner With Us
            </a>
          </div>
          <div className="hero-metrics hero-in" style={{ animationDelay: "580ms" }}>
            {METRICS.map((m) => (
              <div className="hero-metric" key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          ref={panelRef}
          className="hero-panel hero-panel-in"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-label="CSEC ASTU stacked emblem over a campus photograph and interactive code tracks"
        >
          <img
            className="hero-photo"
            src="/images/club-group.jpg"
            alt=""
            width={867}
            height={648}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <span className="hero-photo-shade" aria-hidden="true" />
          <span className="hero-code-scan" key={`scan-${mode.id}`} aria-hidden="true" />

          <div className="hero-code" key={mode.id} aria-hidden="true">
            {mode.lines.map((line, i) => (
              <span
                key={`${mode.id}-${i}`}
                className={`code-${line.tone}`}
                style={{ paddingLeft: `${line.indent * 1.4}em` }}
              >
                {line.text || "\u00A0"}
              </span>
            ))}
          </div>

          <div className="hero-panel-top">
            <div className="hero-mode-tabs" role="tablist" aria-label="Club technical pillar preview">
              {HERO_MODES.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === modeIndex}
                  className={`hero-mode-tab${i === modeIndex ? " is-active" : ""}`}
                  onClick={() => setModeIndex(i)}
                >
                  <ModeIcon id={item.id} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <span className="hero-file-badge">{mode.file}</span>
          </div>

          <div className="hero-panel-center">
            <div className="hero-logo-stage">
              <CsecLogo variant="hero" />
            </div>
          </div>

          <div className="hero-panel-bottom">
            <p className="hero-panel-foot" aria-hidden="true">
              <span className="hero-live-dot" />
              EST. 2014 <span>•</span> ADAMA, ETHIOPIA <span className="code-caret" />
            </p>
            <p className="hero-panel-note" key={mode.note}>
              {mode.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
