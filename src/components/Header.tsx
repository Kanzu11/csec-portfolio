import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { Route } from "../App";
import type { Theme } from "../hooks/useTheme";

const LINKS = [
  { label: "Impact", href: "#impact", id: "impact" },
  { label: "Legacy", href: "#legacy", id: "legacy" },
  { label: "People", href: "#people", id: "people" },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Our Work", href: "#/work", id: "work" },
  { label: "Events", href: "#events", id: "events" },
];

const ROUTE_TICKERS: Record<Exclude<Route, "home">, string> = {
  work: "DIRECTORY // WORK & FIVE TECHNICAL DIVISIONS",
  partner: "PARTNERSHIPS // FIVE WAYS TO COLLABORATE WITH ASTU",
  admin: "ADMIN STUDIO // ZERO-CODE EVENTS & PROJECT PUBLISHING",
};

export default function Header({
  route,
  activeSectionId,
  activeChapterLabel,
  theme,
  onToggleTheme,
  onOpenIndex,
}: {
  route: Route;
  activeSectionId: string;
  activeChapterLabel: string;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenIndex: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      setScrolled((prev) => (prev === window.scrollY > 8 ? prev : window.scrollY > 8));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [route]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [route]);

  const handleNavClick = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (window.location.hash !== href) return;
    e.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
    if (href.startsWith("#/")) {
      window.scrollTo({ top: 0, behavior });
    } else {
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior });
    }
  };

  const isActive = (link: (typeof LINKS)[number]) => {
    if (route === "work") return link.href === "#/work";
    if (route === "home") return activeSectionId === link.id;
    return false;
  };

  const tickerText = route === "home" ? activeChapterLabel : ROUTE_TICKERS[route];

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-row">
        <a
          className="brand"
          href="#/"
          aria-label="CSEC ASTU, home"
          onClick={handleNavClick("#/")}
        >
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="30" height="30">
              <rect width="32" height="32" rx="3" fill="#171715" />
              <path d="M11 9 L5 16 L11 23" fill="none" stroke="#F2EFE8" strokeWidth="2.4" />
              <path d="M21 9 L27 16 L21 23" fill="none" stroke="#C59663" strokeWidth="2.4" />
              <line x1="18" y1="8" x2="14" y2="24" stroke="#F2EFE8" strokeWidth="2" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>CSEC ASTU</strong>
            <small>THE LIVING LEGACY</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick(link.href)}
              className={isActive(link) ? "nav-active" : undefined}
              aria-current={isActive(link) ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#/partner"
            className={`btn btn-small ${route === "partner" ? "btn-dark" : "btn-outline"}`}
            onClick={handleNavClick("#/partner")}
            aria-current={route === "partner" ? "page" : undefined}
          >
            Partner With Us
          </a>
        </nav>

        <div className="header-controls">
          <button
            type="button"
            className="index-trigger"
            onClick={onOpenIndex}
            aria-label="Open quick index"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span className="index-label">Index</span>
            <kbd>⌘K</kbd>
          </button>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === "light" ? "Switch to dark surface" : "Switch to light surface"}
            title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          >
            {theme === "light" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className={`menu-button${open ? " is-open" : ""}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="container intro-strip" aria-hidden="true">
        <p>
          <span key={tickerText} className="ticker-text">
            {tickerText}
          </span>
        </p>
        <div className="scroll-progress">
          <span ref={progressRef} />
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={handleNavClick(link.href)}>
              {link.label}
            </a>
          ))}
          <a href="#/admin" onClick={handleNavClick("#/admin")}>
            Admin Studio
          </a>
          <a href="#/partner" className="btn btn-dark" onClick={handleNavClick("#/partner")}>
            Partner With Us
          </a>
        </nav>
      )}
    </header>
  );
}
