import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import Home from "./pages/Home";
import About from "./pages/About";
import Culture from "./pages/Culture";
import { Agencies, Defence, Executive, GovernmentOverview, Judiciary, NationalAssembly } from "./pages/Government";
import States from "./pages/States";
import Visit from "./pages/Visit";
import Invest from "./pages/Invest";
import Services from "./pages/Services";
import { InfoPage, NotFound } from "./pages/Simple";

const TITLES: Record<string, string> = {
  "/": "Federal Republic of Nigeria",
  "/about": "About Nigeria",
  "/about/culture": "People & Culture",
  "/government": "Government",
  "/government/executive": "The Executive",
  "/government/national-assembly": "The National Assembly",
  "/government/judiciary": "The Judiciary",
  "/government/defence": "Defence & Security",
  "/government/agencies": "Agencies",
  "/states": "States",
  "/visit": "Visit Nigeria",
  "/invest": "Invest in Nigeria",
  "/services": "Services",
};

/** Scroll to top (or to a #hash) and focus main content on route change, and update the page title. */
function useRouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = `${TITLES[pathname] ?? "Page not found"} | Nigeria.gov.ng`;
  }, [pathname]);
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 450);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);
}

export default function App() {
  const location = useLocation();
  useRouteEffects();
  return (
    <MotionConfig reducedMotion="user">
      <AppShell>
        <AnimatePresence
          mode="wait"
          initial={false}
          onExitComplete={() => {
            // Once the old page has faded out, start the new one at the top.
            if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          }}
        >
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/about/culture" element={<Culture />} />
              <Route path="/government" element={<GovernmentOverview />} />
              <Route path="/government/executive" element={<Executive />} />
              <Route path="/government/national-assembly" element={<NationalAssembly />} />
              <Route path="/government/judiciary" element={<Judiciary />} />
              <Route path="/government/defence" element={<Defence />} />
              <Route path="/government/agencies" element={<Agencies />} />
              <Route path="/states" element={<States />} />
              <Route path="/visit" element={<Visit />} />
              <Route path="/invest" element={<Invest />} />
              <Route path="/services" element={<Services />} />
              <Route path="/privacy" element={<InfoPage kind="privacy" />} />
              <Route path="/accessibility" element={<InfoPage kind="accessibility" />} />
              <Route path="/terms" element={<InfoPage kind="terms" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </AppShell>
    </MotionConfig>
  );
}
