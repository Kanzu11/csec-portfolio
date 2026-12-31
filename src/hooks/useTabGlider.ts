import { useEffect, type RefObject } from "react";

/**
 * Measures the active `[aria-selected="true"]` button inside a tablist
 * and updates CSS variables (--glide-left, --glide-top, --glide-width,
 * --glide-height) so an indicator bar or pill glides smoothly between tabs.
 */
export function useTabGlider(
  containerRef: RefObject<HTMLElement | null>,
  activeKey: string | number,
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const activeEl = container.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!activeEl) return;
      container.style.setProperty("--glide-left", `${activeEl.offsetLeft}px`);
      container.style.setProperty("--glide-top", `${activeEl.offsetTop}px`);
      container.style.setProperty("--glide-width", `${activeEl.offsetWidth}px`);
      container.style.setProperty("--glide-height", `${activeEl.offsetHeight}px`);
      container.dataset.gliderReady = "true";
    };

    measure();
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measure);
      ro.observe(container);
    }

    if (document.fonts && typeof document.fonts.ready?.then === "function") {
      document.fonts.ready.then(measure).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, [containerRef, activeKey]);
}
