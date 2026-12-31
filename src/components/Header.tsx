import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { Route } from "../App";

/**
 * Section links use plain hashes (#impact and so on). The router in
 * App treats those as "home page, then scroll to the section", so the
 * same nav works from every page. Page links use #/work style hashes.
 */
const LINKS = [
  { label: "Impact", href: "#impact" },
  { label: "Legacy", href: "#legacy" },
  { label: "People", href: "#people" },
  { label: "Achievements", href: "#achievements" },
  { label: "Our Work", href: "#/work" },
  { label: "Events", href: "#events" },
];

export default function Header({ route }: { route: Route }) {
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

  // Close the mobile menu whenever the page changes.
  useEffect(() => {
    setOpen(false);
  }, [route]);

  /**
   * Clicking a link for the hash already in the address bar fires no
   * hashchange, so scroll by hand: to the section, or to the top for
   * page links and the brand.
   */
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

  const isActive = (href: string) =>
    (href === "#/work" && route === "work") || (href === "#/partner" && route === "partner");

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
              <rect width="32" height="32" fill="#171512" />
              <path d="M11 9 L5 16 L11 23" fill="none" stroke="#F4F0E8" strokeWidth="2.4" />
              <path d="M21 9 L27 16 L21 23" fill="none" stroke="#B07A3F" strokeWidth="2.4" />
              <line x1="18" y1="8" x2="14" y2="24" stroke="#F4F0E8" strokeWidth="2" />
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
              className={isActive(link.href) ? "nav-active" : undefined}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#/partner"
            className="btn btn-outline btn-small"
            onClick={handleNavClick("#/partner")}
            aria-current={route === "partner" ? "page" : undefined}
          >
            Partner With Us
          </a>
        </nav>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className="container intro-strip" aria-hidden="true">
        <p>
          INTRODUCTION <span className="strip-sep">|</span> ADAMA SCIENCE &amp; TECHNOLOGY
          UNIVERSITY <span className="strip-dot">•</span> 12 YEARS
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
            Admin demo
          </a>
          <a href="#/partner" className="btn btn-dark" onClick={handleNavClick("#/partner")}>
            Partner With Us
          </a>
        </nav>
      )}
    </header>
  );
}
