import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Search } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { NAV } from "../data/site";

export const MOBILE_MENU_ID = "ng-mobile-menu";

function isCurrent(match: string, path: string) {
  return match === "/" ? path === "/" : path === match || path.startsWith(match + "/");
}

/**
 * The phone and tablet menu: a panel that drops down under the header and shows
 * every section with its pages. Tapping Menu again, tapping outside the panel,
 * choosing a link or pressing Escape closes it.
 */
export function MobileMenu({ open, onClose, pathname, onSearch }: { open: boolean; onClose: () => void; pathname: string; onSearch: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  // Sit directly under the sticky header, wherever it currently is.
  useLayoutEffect(() => {
    if (!open) return;
    const measure = () => {
      const header = document.querySelector(".ng-header-wrap");
      setTop(header ? Math.max(0, header.getBoundingClientRect().bottom) : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [open]);

  // Keep the page behind still while the menu is open.
  useEffect(() => {
    if (!open) return;
    // Lock the root scroller (not <body>) so the sticky header stays pinned.
    const root = document.documentElement;
    const { overflow } = root.style;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            key="backdrop"
            type="button"
            className="ng-mmenu__backdrop"
            style={{ top }}
            aria-label="Close menu"
            tabIndex={-1}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.nav
            key="panel"
            ref={panelRef}
            id={MOBILE_MENU_ID}
            className="ng-mmenu"
            aria-label="Main menu"
            style={{ top, maxHeight: `calc(100dvh - ${top}px)` }}
            initial={{ opacity: 0, y: -12, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, y: -8, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ng-mmenu__inner">
              <ul className="ng-mmenu__list">
                {NAV.map((n, i) => (
                  <motion.li
                    key={n.label}
                    className="ng-mmenu__item"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i + 0.06, duration: 0.3 }}
                  >
                    {n.children ? (
                      <div className="ng-mmenu__group">
                        <p className={`ng-mmenu__heading${isCurrent(n.match, pathname) ? " is-current" : ""}`}>{n.label}</p>
                        <ul className="ng-mmenu__sub">
                          {n.children.map((c) => (
                            <li key={c.href}>
                              <Link to={c.href} className="ng-mmenu__sublink" aria-current={pathname === c.href ? "page" : undefined} onClick={onClose}>
                                <span>
                                  <strong>{c.label}</strong>
                                  {c.description && <small>{c.description}</small>}
                                </span>
                                <ChevronRight size={18} aria-hidden />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <Link to={n.href!} className="ng-mmenu__link" aria-current={isCurrent(n.match, pathname) ? "page" : undefined} onClick={onClose}>
                        {n.label}
                        <ChevronRight size={18} aria-hidden />
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>
              <button
                type="button"
                className="ng-mmenu__search"
                onClick={() => {
                  onClose();
                  onSearch();
                }}
              >
                <Search size={18} aria-hidden /> Search services, states, agencies
              </button>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
