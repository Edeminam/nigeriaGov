import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, Search, X } from "lucide-react";
import { REGIONS, REGION_BLURB, STATES, type Region, type State, img } from "../data/site";
import { Chips, PageHero } from "../components/ui";

type Filter = "All regions" | Region;
const OPTIONS: Filter[] = ["All regions", ...REGIONS];

export default function States() {
  const [params, setParams] = useSearchParams();
  const initialRegion = params.get("region") as Region | null;
  const [region, setRegion] = useState<Filter>(initialRegion && REGIONS.includes(initialRegion) ? initialRegion : "All regions");
  const [q, setQ] = useState("");
  const selected = STATES.find((s) => s.name === params.get("state")) ?? null;

  const open = (s: State | null) => {
    const next = new URLSearchParams(params);
    if (s) next.set("state", s.name);
    else next.delete("state");
    setParams(next, { replace: true, preventScrollReset: true });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && open(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return STATES.filter((s) => (region === "All regions" || s.region === region) && (!t || `${s.name} ${s.capital}`.toLowerCase().includes(t))).sort((a, b) =>
      a.name.localeCompare(b.name),
    );
  }, [region, q]);

  return (
    <>
      <PageHero
        eyebrow="States"
        title="36 states and a capital territory."
        intro="Nigeria's federating units are grouped into six geopolitical zones. Choose a region, or search for a state or its capital."
        image={img("mambilla-2560.jpg")}
        srcSet={`${img("mambilla-1440.jpg")} 1440w, ${img("mambilla-2560.jpg")} 2560w`}
        focus="50% 45%"
        full
        className="ng-hero--states ng-hero--split"
        credit={{ text: "Mambilla Plateau, Taraba State. Photo: Ebere Jude Ekemezie, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Mambilla_Plateau,_Nigeria_01.jpg" }}
        crumbs={[{ label: "Home", to: "/" }, { label: "States" }]}
      >
        <div className="ng-searchbox">
          <Search size={20} aria-hidden />
          <label htmlFor="state-q" className="nds-sr-only">
            Search states or capitals
          </label>
          <input id="state-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a state or capital, e.g. Calabar" />
        </div>
      </PageHero>

      <section className="ng-section ng-section--flush-top">
        <div className="ng-container">
          <Chips id="region" label="Filter by region" options={OPTIONS} value={region} onChange={setRegion} />
          <AnimatePresence mode="wait">
            <motion.p key={region} className="ng-region-blurb" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
              {region === "All regions" ? "Six zones, 37 federating units, one federation." : REGION_BLURB[region]}
            </motion.p>
          </AnimatePresence>

          {/* Regions A to Z, and states A to Z within each region. */}
          {REGIONS.filter((r) => list.some((s) => s.region === r)).map((r) => {
            const states = list.filter((s) => s.region === r);
            return (
              <motion.section key={r} layout className="ng-state-group" aria-labelledby={`region-${r}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                {region === "All regions" && (
                  <h2 id={`region-${r}`} className="ng-state-group__title">
                    {r}
                    <span>
                      {states.length} {states.length === 1 ? "state" : "states"}
                    </span>
                  </h2>
                )}
                <motion.ul layout className="ng-state-grid">
                  <AnimatePresence mode="popLayout">
                    {states.map((s) => (
                      <motion.li key={s.name} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}>
                        <button type="button" className="ng-state" onClick={() => open(s)} aria-haspopup="dialog">
                          <span className="ng-state__name">{s.name}</span>
                          <span className="ng-state__capital">
                            <MapPin size={14} aria-hidden /> {s.capital}
                          </span>
                          <span className="ng-state__slogan">“{s.slogan}”</span>
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>
              </motion.section>
            );
          })}
          {list.length === 0 && <p className="ng-empty">No state or capital matches “{q}”.</p>}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div className="ng-drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => open(null)}>
            <motion.aside
              className="ng-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="state-title"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 36 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" className="ng-drawer__close" onClick={() => open(null)} aria-label="Close" autoFocus>
                <X size={20} />
              </button>
              <p className="ng-eyebrow">{selected.region}</p>
              <h2 id="state-title" className="ng-h2">
                {selected.name}
                {selected.name !== "Federal Capital Territory" && " State"}
              </h2>
              <p className="ng-drawer__slogan">“{selected.slogan}”</p>
              <dl className="ng-facts">
                <div className="ng-facts__row">
                  <dt>Capital</dt>
                  <dd>{selected.capital}</dd>
                </div>
                <div className="ng-facts__row">
                  <dt>Geopolitical zone</dt>
                  <dd>{selected.region}</dd>
                </div>
                <div className="ng-facts__row">
                  <dt>Created</dt>
                  <dd>{selected.created}</dd>
                </div>
                <div className="ng-facts__row">
                  <dt>Senators</dt>
                  <dd>{selected.name === "Federal Capital Territory" ? 1 : 3}</dd>
                </div>
              </dl>
              <p className="ng-drawer__region">{REGION_BLURB[selected.region]}</p>
              <p className="ng-drawer__more">Other states in the {selected.region}:</p>
              <ul className="ng-drawer__siblings">
                {STATES.filter((s) => s.region === selected.region && s.name !== selected.name).map((s) => (
                  <li key={s.name}>
                    <button type="button" onClick={() => open(s)}>
                      {s.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
