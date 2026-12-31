import { useEffect, useState } from "react";

export interface ChapterMeta {
  id: string;
  label: string;
}

const CHAPTERS: ChapterMeta[] = [
  { id: "top", label: "01 — OVERVIEW • ADAMA SCIENCE & TECHNOLOGY UNIVERSITY" },
  { id: "impact", label: "02 — IMPACT • TWELVE YEARS IN NUMBERS" },
  { id: "legacy", label: "03 — LEGACY • 2014 TO 2026" },
  { id: "people", label: "04 — PEOPLE • LEADERSHIP, COHORTS & ALUMNI" },
  { id: "achievements", label: "05 — ACHIEVEMENTS • VERIFIED TRACK RECORD" },
  { id: "work", label: "06 — OUR WORK • CAMPUS SOFTWARE & DIVISIONS" },
  { id: "events", label: "07 — EVENTS • WORKSHOPS, CONTESTS & ARCHIVE" },
  { id: "partner", label: "08 — PARTNER • COLLABORATE WITH CSEC ASTU" },
];

/**
 * Scroll-spy observer returning the active homepage section id and
 * its editorial chapter label for the sticky header ticker.
 */
export function useActiveSection(enabled: boolean): { activeId: string; activeLabel: string } {
  const [activeId, setActiveId] = useState<string>("top");

  useEffect(() => {
    if (!enabled) {
      setActiveId("top");
      return;
    }

    const elements = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const visible = new Map<string, number>();

    const pickActive = () => {
      if (window.scrollY < 160) {
        setActiveId("top");
        return;
      }
      let bestId = "";
      let bestRatio = 0;
      for (const ch of CHAPTERS) {
        const ratio = visible.get(ch.id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = ch.id;
        }
      }
      if (bestId) setActiveId(bestId);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        }
        pickActive();
      },
      {
        rootMargin: "-18% 0px -38% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    elements.forEach((el) => io.observe(el));
    const onScroll = () => {
      if (window.scrollY < 160) setActiveId("top");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);

  const activeLabel =
    CHAPTERS.find((ch) => ch.id === activeId)?.label ?? CHAPTERS[0].label;

  return { activeId, activeLabel };
}
