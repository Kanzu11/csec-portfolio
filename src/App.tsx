import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import Legacy from "./components/Legacy";
import People from "./components/People";
import Achievements from "./components/Achievements";
import Work from "./components/Work";
import Events from "./components/Events";
import Partner from "./components/Partner";
import Footer from "./components/Footer";
import WorkPage from "./pages/WorkPage";
import PartnerPage from "./pages/PartnerPage";
import AdminPage from "./pages/AdminPage";
import { useReveal } from "./hooks/useReveal";
import { useTheme } from "./hooks/useTheme";
import { useActiveSection } from "./hooks/useActiveSection";

export type Route = "home" | "work" | "partner" | "admin";

const TITLES: Record<Route, string> = {
  home: "CSEC ASTU | The Living Legacy",
  work: "Work & Divisions — CSEC ASTU",
  partner: "Partner With Us — CSEC ASTU",
  admin: "Admin Studio — CSEC ASTU",
};

/**
 * Hash routing with zero dependencies so the site works on any static
 * host with zero config:
 * - #/          home
 * - #/work      Work and Divisions page
 * - #/partner   Partner page
 * - #/admin     Admin studio demo
 * - #impact etc home page, then scroll to that section
 */
function parseHash(): { route: Route; anchor: string | null } {
  const hash = window.location.hash;
  if (hash.startsWith("#/")) {
    const segment = hash.slice(2).split("/")[0];
    if (segment === "work" || segment === "partner" || segment === "admin") {
      return { route: segment, anchor: null };
    }
    return { route: "home", anchor: null };
  }
  if (hash.length > 1) {
    return { route: "home", anchor: hash.slice(1) };
  }
  return { route: "home", anchor: null };
}

function scrollToAnchor(anchor: string, smooth: boolean) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = smooth && !reduced ? "smooth" : "auto";
  let tries = 0;
  const attempt = () => {
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ behavior });
    } else if (tries < 10) {
      tries += 1;
      window.setTimeout(attempt, 50);
    }
  };
  requestAnimationFrame(attempt);
}

function runWithViewTransition(update: () => void) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };
  if (!reduced && typeof doc.startViewTransition === "function") {
    doc.startViewTransition(update);
  } else {
    update();
  }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseHash().route);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { theme } = useTheme();
  const activeSection = useActiveSection(route === "home");

  useReveal(route);

  useEffect(() => {
    document.title = TITLES[route];
  }, [route]);

  useEffect(() => {
    const { anchor } = parseHash();
    if (anchor) scrollToAnchor(anchor, false);

    const onHashChange = () => {
      const next = parseHash();
      const applyRoute = () => {
        setRoute(next.route);
        setDialogOpen(false);
      };
      if (next.anchor) {
        applyRoute();
        scrollToAnchor(next.anchor, true);
      } else {
        runWithViewTransition(applyRoute);
        requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <div className="app-shell" data-theme-active={theme} data-chapter={activeSection.activeId}>
      <Header route={route} />
      <div className="page-stage" key={route}>
        {route === "home" && (
          <>
            <main>
              <Hero />
              <Impact />
              <Legacy />
              <People />
              <Achievements />
              <Work />
              <Events />
            </main>
            <Partner
              dialogOpen={dialogOpen}
              onOpenDialog={() => setDialogOpen(true)}
              onCloseDialog={() => setDialogOpen(false)}
            />
          </>
        )}
        {route === "work" && (
          <>
            <WorkPage />
            <Footer />
          </>
        )}
        {route === "partner" && (
          <>
            <PartnerPage />
            <Footer />
          </>
        )}
        {route === "admin" && (
          <>
            <AdminPage />
            <Footer />
          </>
        )}
      </div>
    </div>
  );
}
