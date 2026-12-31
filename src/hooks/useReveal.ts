import { useEffect } from "react";

/**
 * Resilient scroll-reveal observer for every element with [data-reveal].
 * Handles initial mount, route switches, Vite HMR remounts, and dynamic
 * filter updates via MutationObserver + scroll/resize fallback so no
 * section can remain stuck at opacity: 0.
 */
export function useReveal(routeKey: string) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        el.classList.add("is-in");
      });
      return;
    }

    const observed = new WeakSet<HTMLElement>();
    let rafId = 0;

    const revealIfVisible = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-in");
        return true;
      }
      return false;
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -20px 0px" },
    );

    const scan = () => {
      const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)");
      for (const el of els) {
        const delay = el.dataset.revealDelay;
        if (delay && !el.style.transitionDelay) {
          el.style.transitionDelay = `${delay}ms`;
        }
        if (revealIfVisible(el)) {
          io.unobserve(el);
          continue;
        }
        if (!observed.has(el)) {
          observed.add(el);
          io.observe(el);
        }
      }
    };

    const scheduleScan = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        scan();
      });
    };

    scan();
    const initialRaf = requestAnimationFrame(scan);

    const mo = new MutationObserver(scheduleScan);
    mo.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("scroll", scheduleScan, { passive: true });
    window.addEventListener("resize", scheduleScan, { passive: true });

    return () => {
      cancelAnimationFrame(initialRaf);
      if (rafId) cancelAnimationFrame(rafId);
      mo.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", scheduleScan);
      window.removeEventListener("resize", scheduleScan);
    };
  }, [routeKey]);
}
