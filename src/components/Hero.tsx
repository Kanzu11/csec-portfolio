const CODE_LINES: { text: string; tone: string; indent: number }[] = [
  { text: "for (int i = 0; i < n; ++i) {", tone: "kw", indent: 0 },
  { text: "  if (visited[v]) continue;", tone: "fn", indent: 1 },
  { text: "  dist[v] = dist[u] + w;", tone: "plain", indent: 1 },
  { text: "  pq.push({dist[v], v});", tone: "str", indent: 1 },
  { text: "}", tone: "kw", indent: 0 },
  { text: "while (!pq.empty()) {", tone: "kw", indent: 0 },
  { text: "  auto [d, u] = pq.top();", tone: "fn", indent: 1 },
  { text: "  // relax every edge", tone: "com", indent: 1 },
  { text: "  for (auto [v, w] : adj[u])", tone: "plain", indent: 1 },
  { text: "    if (d + w < dist[v])", tone: "str", indent: 2 },
  { text: "      dist[v] = d + w;", tone: "plain", indent: 3 },
  { text: "}", tone: "kw", indent: 0 },
  { text: "return dist[target];", tone: "fn", indent: 0 },
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-in" style={{ animationDelay: "60ms" }}>COMPUTER SCIENCE &amp; ENGINEERING CLUB • ASTU</p>
          <h1><span className="hero-line" style={{ animationDelay: "160ms" }}>12 Years of Building</span><span className="hero-line" style={{ animationDelay: "280ms" }}>the Future.</span></h1>
          <p className="hero-lede hero-in" style={{ animationDelay: "420ms" }}>
            An established student-led engineering institution at Adama Science and Technology
            University, developing technical talent, advancing competitive programming, and
            shipping real-world digital infrastructure.
          </p>
          <div className="hero-actions hero-in" style={{ animationDelay: "540ms" }}>
            <a className="btn btn-dark" href="#legacy">
              Explore Our Legacy <span className="btn-arrow btn-arrow-down" aria-hidden="true">↓</span>
            </a>
            <a className="btn btn-outline" href="#/partner">
              Partner With Us
            </a>
          </div>
        </div>

        <div className="hero-panel hero-panel-in" role="img" aria-label="CSEC ASTU wordmark over a photo of club members and competitive programming code">
          <img className="hero-photo" src="/images/club-group.jpg" alt="" width={867} height={648} loading="eager" fetchPriority="high" decoding="async" />
          <span className="hero-photo-shade" aria-hidden="true" />
          <div className="hero-code" aria-hidden="true">
            {CODE_LINES.map((line, i) => (
              <span key={i} className={`code-${line.tone}`} style={{ paddingLeft: `${line.indent * 1.6}em` }}>
                {line.text}
              </span>
            ))}
          </div>
          <p className="hero-wordmark" aria-hidden="true">
            <span className="word-outline">
              {"CSEC".split("").map((letter, i) => (
                <span className="word-letter" key={i} style={{ animationDelay: `${500 + i * 90}ms` }}>{letter}</span>
              ))}
            </span>
            <span className="word-filled">
              {"ASTU".split("").map((letter, i) => (
                <span className="word-letter" key={i} style={{ animationDelay: `${860 + i * 90}ms` }}>{letter}</span>
              ))}
            </span>
          </p>
          <p className="hero-panel-foot" aria-hidden="true">
            EST. 2014 <span>•</span> ADAMA, ETHIOPIA <span className="code-caret" />
          </p>
        </div>
      </div>
    </section>
  );
}
