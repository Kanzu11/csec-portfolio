/**
 * Official CSEC ASTU stacked geometric brand mark:
 * Outlined "CSEC" stacked over solid "ASTU" on obsidian ink (#171715).
 *
 * Variants:
 * - "badge": Compact mark for header, footer, and admin placeholders.
 * - "hero":  Large animated SVG lockup with stroke-draw & bronze glint pass.
 */
export default function CsecLogo({
  variant = "badge",
  size = 36,
  className = "",
}: {
  variant?: "badge" | "hero";
  size?: number;
  className?: string;
}) {
  if (variant === "hero") {
    return (
      <svg
        viewBox="0 0 520 260"
        className={`hero-logo-svg${className ? ` ${className}` : ""}`}
        role="img"
        aria-label="CSEC ASTU stacked emblem"
      >
        <defs>
          <linearGradient id="csec-bronze-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(197, 150, 99, 0)" />
            <stop offset="48%" stopColor="rgba(197, 150, 99, 0.95)" />
            <stop offset="56%" stopColor="rgba(255, 220, 194, 1)" />
            <stop offset="100%" stopColor="rgba(197, 150, 99, 0)" />
          </linearGradient>
        </defs>

        {/* Top row: Outlined CSEC with staggered SVG stroke-draw */}
        <g className="hero-logo-top" aria-hidden="true">
          {"CSEC".split("").map((letter, i) => {
            const xPositions = [78, 198, 316, 432];
            return (
              <g
                key={`csec-${i}`}
                className="hero-logo-outline-group"
                style={{ ["--letter-i" as string]: i }}
              >
                <text
                  x={xPositions[i]}
                  y="112"
                  textAnchor="middle"
                  className="hero-logo-outline-base"
                >
                  {letter}
                </text>
                <text
                  x={xPositions[i]}
                  y="112"
                  textAnchor="middle"
                  className="hero-logo-outline-glint"
                  stroke="url(#csec-bronze-sheen)"
                >
                  {letter}
                </text>
              </g>
            );
          })}
        </g>

        {/* Thin editorial bronze divider rule */}
        <line
          x1="20"
          y1="133"
          x2="490"
          y2="133"
          className="hero-logo-rule"
          aria-hidden="true"
        />

        {/* Bottom row: Solid ASTU rising smoothly into lockup */}
        <g className="hero-logo-bottom" aria-hidden="true">
          {"ASTU".split("").map((letter, i) => {
            const xPositions = [78, 198, 316, 432];
            return (
              <text
                key={`astu-${i}`}
                x={xPositions[i]}
                y="232"
                textAnchor="middle"
                className="hero-logo-solid-letter"
                style={{ ["--letter-i" as string]: i }}
              >
                {letter}
              </text>
            );
          })}
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`csec-logo-badge${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="8"
        fill="#171715"
        className="csec-badge-bg"
      />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="8"
        fill="none"
        stroke="rgba(242, 239, 232, 0.2)"
        strokeWidth="1.5"
        className="csec-badge-frame"
      />
      <text
        x="32"
        y="27"
        textAnchor="middle"
        className="csec-badge-csec"
        fill="none"
        stroke="#F2EFE8"
        strokeWidth="1.25"
        strokeLinejoin="round"
      >
        CSEC
      </text>
      <line
        x1="10"
        y1="32.5"
        x2="54"
        y2="32.5"
        stroke="#C59663"
        strokeWidth="1.1"
        className="csec-badge-rule"
      />
      <text
        x="32"
        y="50"
        textAnchor="middle"
        className="csec-badge-astu"
        fill="#F2EFE8"
      >
        ASTU
      </text>
    </svg>
  );
}
