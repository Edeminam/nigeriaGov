import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, CornerDownLeft, Search, X } from "lucide-react";
import { AGENCIES, DESTINATIONS, NAV, SERVICES, STATES } from "../data/site";

type Result = { title: string; hint: string; group: string; to: string; external?: boolean };

const INDEX: Result[] = [
  ...NAV.flatMap((n) =>
    n.children ? n.children.map((c) => ({ title: c.label, hint: c.description ?? n.label, group: "Pages", to: c.href })) : [{ title: n.label, hint: "Page", group: "Pages", to: n.href! }],
  ),
  ...SERVICES.map((s) => ({ title: s.title, hint: s.agency, group: "Services", to: s.href, external: true })),
  ...STATES.map((s) => ({ title: s.name, hint: `${s.region} · Capital: ${s.capital}`, group: "States", to: `/states?state=${encodeURIComponent(s.name)}` })),
  ...DESTINATIONS.map((d) => ({ title: d.name, hint: `${d.state} · ${d.kind}`, group: "Visit", to: "/visit#destinations" })),
  ...AGENCIES.filter((a) => a.href).map((a) => ({ title: a.abbr ? `${a.name} (${a.abbr})` : a.name, hint: a.sector, group: "Agencies", to: a.href!, external: true })),
];

const SUGGESTED = ["Passport", "Visa", "Register a company", "Lagos", "Yankari", "Driver's licence"];

export function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return INDEX.filter((r) => r.group === "Pages" || (r.group === "Services" && SERVICES.find((s) => s.title === r.title)?.popular));
    const words = term.split(/\s+/);
    return INDEX.filter((r) => {
      const hay = `${r.title} ${r.hint}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    }).slice(0, 30);
  }, [q]);

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      requestAnimationFrame(() => input.current?.focus());
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setActive(0), [q]);

  const go = (r: Result) => {
    onClose();
    if (r.external) window.open(r.to, "_blank", "noopener");
    else navigate(r.to);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    }
    if (e.key === "Enter" && results[active]) go(results[active]);
  };

  useEffect(() => {
    document.getElementById(`sr-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="ng-palette" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div
            className="ng-palette__panel"
            role="dialog"
            aria-modal="true"
            aria-label="Search Nigeria.gov.ng"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            onKeyDown={onKey}
          >
            <div className="ng-palette__field">
              <Search size={20} aria-hidden />
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search services, states, agencies, places…"
                aria-label="Search"
                role="combobox"
                aria-expanded="true"
                aria-controls="ng-palette-list"
                aria-activedescendant={results[active] ? `sr-${active}` : undefined}
              />
              <button type="button" className="ng-palette__close" onClick={onClose} aria-label="Close search">
                <X size={18} />
              </button>
            </div>
            {!q && (
              <div className="ng-palette__suggest">
                <span>Try:</span>
                {SUGGESTED.map((s) => (
                  <button key={s} type="button" onClick={() => setQ(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
            <ul id="ng-palette-list" role="listbox" className="ng-palette__list">
              {results.length === 0 && <li className="ng-palette__empty">No results for “{q}”. Try a service, state or agency name.</li>}
              {results.map((r, i) => {
                const header = r.group !== lastGroup ? r.group : null;
                lastGroup = r.group;
                return (
                  <li key={r.group + r.title + i} role="presentation">
                    {header && <p className="ng-palette__group">{header}</p>}
                    <div
                      id={`sr-${i}`}
                      role="option"
                      aria-selected={i === active}
                      className="ng-palette__item"
                      onMouseMove={() => setActive(i)}
                      onClick={() => go(r)}
                    >
                      <span>
                        <strong>{r.title}</strong>
                        <small>{r.hint}</small>
                      </span>
                      {r.external ? <ArrowUpRight size={16} aria-hidden /> : <CornerDownLeft size={16} aria-hidden />}
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="ng-palette__foot">
              <kbd>↑</kbd>
              <kbd>↓</kbd> to move · <kbd>Enter</kbd> to open · <kbd>Esc</kbd> to close
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
