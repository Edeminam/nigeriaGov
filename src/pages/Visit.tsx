import { Button } from "@nigerian-design-system/react";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ArrowUpRight, HeartPulse, Phone, Plane, Stamp } from "lucide-react";
import { DESTINATIONS, FESTIVALS, TRAVEL_ESSENTIALS, img } from "../data/site";
import { Chips, Eyebrow, PageHero, Reveal, SectionHead, StaggerList, rise } from "../components/ui";

const KINDS = ["All", "Nature", "Heritage", "Adventure", "City"] as const;
type Kind = (typeof KINDS)[number];
const ICONS = [Stamp, HeartPulse, Phone, Plane];

export default function Visit() {
  const [kind, setKind] = useState<Kind>("All");
  const list = useMemo(() => DESTINATIONS.filter((d) => kind === "All" || d.kind === kind), [kind]);

  return (
    <>
      <PageHero
        eyebrow="Visit Nigeria"
        title="Come for the wonders. Stay for the welcome."
        intro="Rainforest waterfalls, savanna wildlife, ancient kingdoms and Africa's most electric cities, all within one country, and one warm welcome."
        image={img("obudu-2560.jpg")}
        srcSet={`${img("obudu-1440.jpg")} 1440w, ${img("obudu-2560.jpg")} 2560w`}
        focus="50% 55%"
        full
        className="ng-hero--visit ng-hero--split"
        credit={{ text: "Obudu Mountain Resort, Cross River State. Photo: Hadassah Photostorie, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Mountains_in_Obudu_3.jpg" }}
        crumbs={[{ label: "Home", to: "/" }, { label: "Visit Nigeria" }]}
      >
        <div className="ng-hero-actions">
          <Button variant="primary" href="https://portal.immigration.gov.ng/" target="_blank" rel="noreferrer">
            Apply for a visa
          </Button>
          <Button variant="secondary" href="#destinations" className="ng-btn-glass">
            Explore destinations
          </Button>
        </div>
      </PageHero>

      <section id="destinations" className="ng-section">
        <div className="ng-container">
          <SectionHead eyebrow="Destinations" title="Where will you go first?" />
          <Chips id="kind" label="Filter destinations" options={KINDS} value={kind} onChange={setKind} />
          <motion.ul layout className="ng-dest-grid">
            <AnimatePresence mode="popLayout">
              {list.map((d, i) => (
                <motion.li
                  key={d.name}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i, 6) * 0.04 } }}
                  exit={{ opacity: 0, scale: 0.96 }}
                >
                  <article className="ng-dest ng-dest--card" tabIndex={0}>
                    <img src={d.image} alt={`${d.name}, ${d.state}`} loading="lazy" />
                    <span className="ng-dest__shade" aria-hidden />
                    <span className="ng-dest__tag">{d.kind}</span>
                    {d.credit && (
                      <a className="ng-dest__credit" href={d.credit.href} target="_blank" rel="noreferrer" title={d.credit.text}>
                        Photo credit
                      </a>
                    )}
                    <div className="ng-dest__text">
                      <span className="ng-dest__state">{d.state} State</span>
                      <h3 className="ng-dest__name">{d.name}</h3>
                      <p className="ng-dest__body">{d.body}</p>
                    </div>
                  </article>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </section>

      <section id="essentials" className="ng-section ng-section--sand">
        <div className="ng-container">
          <SectionHead eyebrow="Travel with confidence" title="Everything you need before you fly" intro="Plan ahead with official sources. Always check current travel guidance for the regions you plan to visit." />
          <StaggerList className="ng-essentials">
            {TRAVEL_ESSENTIALS.map((e, i) => {
              const Icon = ICONS[i];
              const external = e.href.startsWith("http");
              return (
                <motion.li key={e.title} variants={rise} className="ng-essential">
                  <span className="ng-essential__icon">
                    <Icon size={24} strokeWidth={1.6} aria-hidden />
                  </span>
                  <h3 className="ng-h4">{e.title}</h3>
                  <p>{e.body}</p>
                  <a href={e.href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className="ng-arrow-link">
                    <span>{e.cta}</span>
                    <ArrowUpRight size={18} aria-hidden />
                  </a>
                </motion.li>
              );
            })}
          </StaggerList>
        </div>
      </section>

      <section className="ng-section">
        <div className="ng-container ng-split">
          <Reveal className="ng-split__media">
            <img src={img("osun-osogbo-sacred-grove.jpg")} alt="Sculptures in the Osun-Osogbo Sacred Grove" loading="lazy" />
          </Reveal>
          <Reveal delay={0.1} className="ng-split__text">
            <Eyebrow>Festivals</Eyebrow>
            <h2 className="ng-h2">Time your trip to a celebration</h2>
            <ul className="ng-fest-mini">
              {FESTIVALS.map((f) => (
                <li key={f.name}>
                  <span>{f.month}</span>
                  <strong>{f.name}</strong>
                  <small>{f.state}</small>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="ng-section ng-section--dark">
        <div className="ng-container ng-cta ng-cta--dark">
          <div>
            <h2 className="ng-h2">Plan with the official tourism authority</h2>
            <p className="ng-lead">Registered hotels, tour operators and the latest events from the Nigerian Tourism Development Authority.</p>
          </div>
          <Button variant="secondary" className="ng-btn-glass" href="https://tournigeria.gov.ng/" target="_blank" rel="noreferrer">
            Visit tournigeria.gov.ng
          </Button>
        </div>
      </section>
    </>
  );
}
