import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SERVICES, SERVICE_CATEGORIES, type ServiceCategory } from "../data/site";
import { Chips, ExternalCard, PageHero, SectionHead, StaggerList, rise } from "../components/ui";

type Filter = "All" | ServiceCategory;
const OPTIONS: Filter[] = ["All", ...SERVICE_CATEGORIES];

export default function Services() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Filter>("All");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return SERVICES.filter((s) => (cat === "All" || s.category === cat) && (!t || `${s.title} ${s.agency}`.toLowerCase().includes(t)));
  }, [q, cat]);

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Get things done with government."
        intro="Official online services from federal ministries and agencies, all in one place. Every link takes you to the responsible agency's own website."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
      >
        <div className="ng-searchbox ng-searchbox--lg">
          <Search size={22} aria-hidden />
          <label htmlFor="svc-q" className="nds-sr-only">
            Search services
          </label>
          <input id="svc-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="What do you need? e.g. passport, company, licence" />
        </div>
      </PageHero>

      {!q && cat === "All" && (
        <section className="ng-section ng-section--flush-top ng-section--tight">
          <div className="ng-container">
            <SectionHead eyebrow="Most used" title="Popular services" />
            <StaggerList className="ng-popular">
              {SERVICES.filter((s) => s.popular).map((s) => (
                <motion.li key={s.title} variants={rise}>
                  <ExternalCard href={s.href} title={s.title} meta={s.agency} />
                </motion.li>
              ))}
            </StaggerList>
          </div>
        </section>
      )}

      <section className="ng-section ng-section--sand">
        <div className="ng-container">
          <SectionHead eyebrow="All services" title="Browse by topic" />
          <Chips id="svc" label="Filter by topic" options={OPTIONS} value={cat} onChange={setCat} />
          <p className="ng-count" aria-live="polite">
            {list.length} service{list.length === 1 ? "" : "s"}
          </p>
          <motion.ul layout className="ng-agency-grid">
            <AnimatePresence mode="popLayout">
              {list.map((s) => (
                <motion.li key={s.title} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
                  <ExternalCard href={s.href} title={s.title} meta={`${s.category} · ${s.agency}`} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          {list.length === 0 && <p className="ng-empty">No services match “{q}”. Try another word, or browse all topics.</p>}
        </div>
      </section>
    </>
  );
}
