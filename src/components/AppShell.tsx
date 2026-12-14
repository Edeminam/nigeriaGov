import { Banner, Footer, Header, type HeaderNavigationItem } from "@nigerian-design-system/react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { NAV } from "../data/site";
import { MOBILE_MENU_ID, MobileMenu } from "./MobileMenu";
import { SearchPalette } from "./SearchPalette";

function useIsMobile(query = "(max-width: 1023px)") {
  const [m, setM] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return m;
}

function isCurrent(match: string, path: string) {
  return match === "/" ? path === "/" : path === match || path.startsWith(match + "/");
}

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const mobile = useIsMobile();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // The phone menu closes on navigation and when the screen grows to desktop.
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!mobile) setMenuOpen(false);
  }, [mobile]);

  // Point the Menu button at our dropdown panel and label it for its state.
  useEffect(() => {
    const t = document.querySelector<HTMLButtonElement>(".nds-primary-nav__menu-trigger");
    if (!t) return;
    t.setAttribute("aria-controls", MOBILE_MENU_ID);
    t.setAttribute("aria-label", menuOpen ? "Close menu" : "Open menu");
  });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  const navigationItems: HeaderNavigationItem[] = useMemo(
    () =>
      NAV.map((n) =>
        n.children
          ? {
              label: n.label,
              current: isCurrent(n.match, pathname),
              subMenu: { type: "rich", heading: n.label, links: n.children.map((c) => ({ label: c.label, href: c.href, description: c.description })) },
            }
          : { label: n.label, href: n.href, current: isCurrent(n.match, pathname) },
      ),
    [pathname],
  );

  // Route internal <a href="/..."> clicks (rendered by NDS components) through the
  // client-side router so pages change without a full reload.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      e.preventDefault();
      navigate(href);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);

  // Close any open desktop sub-menu when clicking elsewhere or pressing Escape.
  useEffect(() => {
    const closeAll = (except?: Element | null) =>
      document.querySelectorAll<HTMLButtonElement>('.nds-primary-nav__trigger:not(.nds-primary-nav__menu-trigger)[aria-expanded="true"]').forEach((b) => b !== except && b.click());
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const trigger = t.closest(".nds-primary-nav__trigger");
      if (trigger) return closeAll(trigger);
      if (!t.closest(".nds-primary-nav__submenu")) closeAll();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !/INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName))) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const searchButton = (
    <button type="button" className="ng-search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search the portal">
      <Search size={18} aria-hidden />
      {!mobile && (
        <>
          <span>Search services, states, agencies…</span>
          <kbd>⌘K</kbd>
        </>
      )}
    </button>
  );

  return (
    <>
      <a className="nds-skip-link" href="#main">
        Skip to main content
      </a>
      <motion.div className="ng-progress" style={{ scaleX: progress }} aria-hidden />
      <Banner type="official" knowHref="/about#symbols" knowText="How you know" />
      <div className="ng-header-wrap">
        <Header
          key={pathname /* remount on navigation so open menus close */}
          device={mobile ? "mobile" : "desktop"}
          mobileMenu="dropdown"
          menuOpen={mobile ? menuOpen : false}
          onMenuOpenChange={setMenuOpen}
          organisation={{ type: "agency", name: "Federal Republic of Nigeria", href: "/", homeLabel: "Nigeria.gov.ng home", size: mobile ? "mobile" : "desktop" }}
          navigationItems={navigationItems}
          search={mobile ? undefined : searchButton}
          navTools={mobile ? searchButton : undefined}
          showReportGov
        />
      </div>
      {mobile && <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} onSearch={() => setSearchOpen(true)} />}
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer
        layout="columns"
        size="xl"
        className="ng-footer"
        data={{
          organisation: { name: "Federal Republic of Nigeria", namePrefix: "Official portal of the", href: "/", logoSrc: "/images/coat-of-arms.png", logoWidth: 56, logoHeight: 56 },
          groups: [
            { heading: "About Nigeria", links: [{ label: "Overview", href: "/about" }, { label: "People & Culture", href: "/about/culture" }, { label: "The 36 States", href: "/states" }, { label: "Visit Nigeria", href: "/visit" }] },
            { heading: "Government", links: [{ label: "The Executive", href: "/government/executive" }, { label: "The National Assembly", href: "/government/national-assembly" }, { label: "The Judiciary", href: "/government/judiciary" }, { label: "Agencies", href: "/government/agencies" }] },
            { heading: "Get things done", links: [{ label: "All services", href: "/services" }, { label: "Invest in Nigeria", href: "/invest" }, { label: "State House", href: "https://statehouse.gov.ng/" }, { label: "ReportGov", href: "https://reportgov.ng/" }] },
          ],
          legal: [
            { type: "link", label: "Privacy policy", href: "/privacy" },
            { type: "link", label: "Accessibility", href: "/accessibility" },
            { type: "link", label: "Terms of use", href: "/terms" },
          ],
          copyright: `© ${new Date().getFullYear()} Federal Republic of Nigeria. Unity and Faith, Peace and Progress.`,
          parentMinistry: { label: "Managed by the Federal Ministry of Information and National Orientation", href: "https://fmino.gov.ng/" },
        }}
      />
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
