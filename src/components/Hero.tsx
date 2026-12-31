import { useState } from "react";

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
    label: "01 // ALGORITHMS",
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
    label: "02 // INFRASTRUCTURE",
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
    label: "03 // SECURITY",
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

export default function Hero() {
  const [modeIndex, setModeIndex] = useState(0);
  const mode = HERO_MODES[modeIndex];

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-in" style={{ animationDelay: "50ms" }}>
            COMPUTER SCIENCE &amp; ENGINEERING CLUB // ASTU
          </p>
          <h1>
            <span className="hero-line" style={{ animationDelay: "140ms" }}>
              12 Years of Building
            </span>
            <span className="hero-line" style={{ animationDelay: "250ms" }}>
              the <em className="serif-italic">Future.</em>
            </span>
          </h1>
          <p className="hero-lede hero-in" style={{ animationDelay: "370ms" }}>
            An established student-led engineering institution at Adama Science and Technology
            University—developing technical talent, advancing competitive programming, and
            shipping software used across campus.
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
          className="hero-panel hero-panel-in"
          aria-label="CSEC ASTU wordmark over a photo of club members and interactive technical code tracks"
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
                  {item.label}
                </button>
              ))}
            </div>
            <span className="hero-file-badge">{mode.file}</span>
          </div>

          <div className="hero-panel-center">
            <p className="hero-wordmark" aria-hidden="true">
              <span className="word-outline">
                {"CSEC".split("").map((letter, i) => (
                  <span
                    className="word-letter"
                    key={i}
                    style={{ animationDelay: `${420 + i * 75}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
              <span className="word-filled">
                {"ASTU".split("").map((letter, i) => (
                  <span
                    className="word-letter"
                    key={i}
                    style={{ animationDelay: `${720 + i * 75}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </p>
          </div>

          <div className="hero-panel-bottom">
            <p className="hero-panel-foot" aria-hidden="true">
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
