import { Button } from "@nigerian-design-system/react";
import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Factory, Film, Flame, Gem, Wheat } from "lucide-react";
import { INVEST_STEPS, SECTORS, WHY_INVEST, img } from "../data/site";
import { ArrowLink, Eyebrow, PageHero, Reveal, SectionHead, StaggerList, rise } from "../components/ui";

const SECTOR_ICONS = [Wheat, Flame, Cpu, Film, Gem, Factory];

export default function Invest() {
  return (
    <>
      <PageHero
        eyebrow="Invest in Nigeria"
        title="Africa's largest market. Open for business."
        intro="A population of over 230 million, abundant natural resources and a gateway to the African Continental Free Trade Area. Nigeria is building the infrastructure, reforms and partnerships for its next era of growth."
        image={img("lekki-bridge-2560.jpg")}
        srcSet={`${img("lekki-bridge-1440.jpg")} 1440w, ${img("lekki-bridge-2560.jpg")} 2560w`}
        focus="0% 50%"
        full
        className="ng-hero--invest ng-hero--split"
        credit={{ text: "Lekki–Ikoyi Link Bridge, Lagos. Photo: S.aderogba, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Lekki-link-bridge--full-view.jpg" }}
        crumbs={[{ label: "Home", to: "/" }, { label: "Invest" }]}
      >
        <div className="ng-hero-actions">
          <Button variant="primary" href="https://nipc.gov.ng/" target="_blank" rel="noreferrer">
            Talk to NIPC
          </Button>
          <Button variant="secondary" href="#start" className="ng-btn-glass">
            How to start
          </Button>
        </div>
      </PageHero>

      <section className="ng-section ng-section--tight">
        <div className="ng-container">
          <StaggerList className="ng-kpis ng-kpis--light">
            {WHY_INVEST.map((k) => (
              <motion.li key={k.label} variants={rise} className="ng-kpi">
                <span className="ng-kpi__value">{k.value}</span>
                <span className="ng-kpi__label">{k.label}</span>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>

      <section id="sectors" className="ng-section ng-section--sand">
        <div className="ng-container">
          <SectionHead eyebrow="Priority sectors" title="Where the opportunity is" />
          <StaggerList className="ng-sectors">
            {SECTORS.map((s, i) => {
              const Icon = SECTOR_ICONS[i];
              return (
                <motion.li key={s.name} variants={rise} className="ng-sector">
                  <Icon size={28} strokeWidth={1.5} aria-hidden />
                  <h3 className="ng-h4">{s.name}</h3>
                  <p>{s.body}</p>
                </motion.li>
              );
            })}
          </StaggerList>
        </div>
      </section>

      <section id="start" className="ng-section">
        <div className="ng-container">
          <SectionHead eyebrow="Getting started" title="Four steps to doing business in Nigeria" />
          <ol className="ng-journey">
            {INVEST_STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="ng-journey__step">
                <span className="ng-journey__n">{i + 1}</span>
                <p className="ng-journey__agency">{s.agency}</p>
                <h3 className="ng-h4">{s.title}</h3>
                <p>{s.body}</p>
                <a className="ng-arrow-link" href={s.href} target="_blank" rel="noreferrer">
                  <span>Go to {s.agency}</span>
                  <ArrowUpRight size={18} aria-hidden />
                </a>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="ng-section ng-section--dark">
        <div className="ng-container ng-split">
          <Reveal className="ng-split__text">
            <Eyebrow light>Incentives</Eyebrow>
            <h2 className="ng-h2">Built to support investors</h2>
            <ul className="ng-ticks ng-ticks--light">
              <li>Pioneer status tax holidays for qualifying industries</li>
              <li>Free Trade Zones with duty and tax exemptions</li>
              <li>Full foreign ownership permitted in most sectors</li>
              <li>Guaranteed repatriation of capital and profits</li>
            </ul>
            <ArrowLink to="https://nipc.gov.ng/compendium/preface/" light>
              Compendium of investment incentives
            </ArrowLink>
          </Reveal>
          <Reveal delay={0.1} className="ng-split__media">
            <img src={img("third-mainland-bridge.jpg")} alt="Aerial view of the Third Mainland Bridge, Lagos" loading="lazy" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
