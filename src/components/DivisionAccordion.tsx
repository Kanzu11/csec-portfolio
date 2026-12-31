import { useEffect, useRef, useState } from "react";
import { DIVISIONS } from "../data/content";

function hasFinePointer(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Five-panel hover-expanding accordion for CSEC ASTU divisions.
 * - One panel open at a time (starts on panel 0, ~40% width on desktop).
 * - Hover opens only on fine-pointer devices; tap/click and focus work everywhere.
 * - Auto-rotates every 4s until the user interacts, pausing when off screen or tab is hidden.
 * - Stacks vertically with a fixed height on mobile so opening panels never shifts layout.
 */
export default function DivisionAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(() => !prefersReducedMotion());
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document !== "undefined" ? !document.hidden : true,
  );
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries[0].isIntersecting);
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!autoPlay || !inView || !tabVisible) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DIVISIONS.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [autoPlay, inView, tabVisible]);

  const stopAndActivate = (index: number) => {
    setAutoPlay(false);
    setActiveIndex(index);
  };

  return (
    <div
      ref={containerRef}
      className="div-accordion"
      role="region"
      aria-label="Technical divisions"
    >
      {DIVISIONS.map((division, index) => {
        const isOpen = index === activeIndex;
        const number = String(index + 1).padStart(2, "0");

        return (
          <div
            key={division.id}
            className={`div-acc-panel${isOpen ? " is-open" : ""}`}
            onMouseEnter={() => {
              if (hasFinePointer()) {
                stopAndActivate(index);
              }
            }}
          >
            <img
              className="div-acc-bg"
              src={division.image}
              alt=""
              loading="lazy"
              decoding="async"
              style={{ objectPosition: division.position }}
            />
            <span className="div-acc-overlay" aria-hidden="true" />

            <button
              type="button"
              className="div-acc-trigger"
              aria-expanded={isOpen}
              aria-controls={`div-acc-content-${division.id}`}
              onClick={() => stopAndActivate(index)}
              onFocus={() => stopAndActivate(index)}
            >
              <span className="div-acc-vertical" aria-hidden={isOpen}>
                <span className="div-acc-num">{number}</span>
                <span className="div-acc-vtitle">{division.title}</span>
              </span>
            </button>

            <div
              id={`div-acc-content-${division.id}`}
              className="div-acc-content"
              aria-hidden={!isOpen}
            >
              <p className="div-acc-eyebrow">
                {number} &bull; {division.tag}
              </p>
              <h3 className="div-acc-title">{division.title}</h3>
              <p className="div-acc-desc">{division.summary}</p>
              <a
                className="div-acc-cta"
                href="#/work"
                tabIndex={isOpen ? 0 : -1}
              >
                Explore <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
