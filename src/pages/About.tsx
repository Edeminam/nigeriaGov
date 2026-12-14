import { motion } from "framer-motion";
import { GEOGRAPHY, QUICK_FACTS, SYMBOLS, TIMELINE, img } from "../data/site";
import { ArrowLink, Eyebrow, FlagMark, PageHero, Reveal, SectionHead, StaggerList, rise } from "../components/ui";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Nigeria"
        title="One nation, many worlds."
        intro="Africa's most populous country and one of its largest democracies: a federation of 36 states and the Federal Capital Territory, rich in people, culture and natural resources."
        image={img("zuma-rock-2560.jpg")}
        srcSet={`${img("zuma-rock-1440.jpg")} 1440w, ${img("zuma-rock-2560.jpg")} 2560w`}
        focus="50% 46%"
        full
        className="ng-hero--about ng-hero--split"
        credit={{ text: "Zuma Rock, Niger State. Photo: MusingsOfEnigma, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Zuma_Rick._Niger_State._Nigeria.jpg" }}
        crumbs={[{ label: "Home", to: "/" }, { label: "About Nigeria" }]}
      />

      {/* Overview + quick facts */}
      <section className="ng-section">
        <div className="ng-container ng-two-col">
          <Reveal>
            <Eyebrow>Overview</Eyebrow>
            <h2 className="ng-h2">The Giant of Africa</h2>
            <div className="ng-prose">
              <p>
                Nigeria sits on the Gulf of Guinea in West Africa. With more than 250 ethnic groups and over 500 languages, it is one of the most
                diverse nations on earth, and one of the youngest, with half of its people under twenty.
              </p>
              <p>
                It is a federal presidential republic with a dual economy: modern industry, finance and technology alongside a vast agricultural
                sector. Its oil, gas and mineral wealth, its creative industries and its diplomatic weight make it a regional powerhouse and a
                leading voice in the African Union and ECOWAS.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="ng-facts">
              {QUICK_FACTS.map((f) => (
                <div key={f.label} className="ng-facts__row">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Geography */}
      <section className="ng-section ng-section--sand">
        <div className="ng-container">
          <SectionHead eyebrow="Land & climate" title="923,768 square kilometres of variety" intro="Slightly more than twice the size of California, 1,127 km from east to west and 1,046 km from north to south." />
          <div className="ng-geo">
            <Reveal className="ng-geo__map">
              <img src={img("map.png")} alt="Map of Nigeria showing its states" loading="lazy" />
            </Reveal>
            <StaggerList className="ng-geo__list">
              {GEOGRAPHY.map((g) => (
                <motion.li key={g.label} variants={rise}>
                  <p className="ng-geo__label">{g.label}</p>
                  <p className="ng-geo__value">{g.value}</p>
                </motion.li>
              ))}
            </StaggerList>
          </div>
        </div>
      </section>

      {/* History timeline */}
      <section className="ng-section">
        <div className="ng-container">
          <SectionHead eyebrow="History" title="Three thousand years in the making" />
          <ol className="ng-timeline">
            {TIMELINE.map((t, i) => (
              <Reveal as="li" key={t.year} delay={(i % 2) * 0.05} className="ng-timeline__item">
                <span className="ng-timeline__dot" aria-hidden />
                <p className="ng-timeline__year">{t.year}</p>
                <div>
                  <h3 className="ng-h4">{t.title}</h3>
                  <p>{t.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* National symbols */}
      <section id="symbols" className="ng-section ng-section--dark">
        <div className="ng-container">
          <SectionHead light eyebrow="National identity" title="The symbols of a nation" />
          <div className="ng-symbols">
            <Reveal className="ng-symbols__flag">
              <FlagMark className="ng-flagmark--big" />
              <img src={img("coat-of-arms.png")} alt="Coat of arms of Nigeria" className="ng-symbols__arms" />
            </Reveal>
            <StaggerList className="ng-symbols__list">
              {SYMBOLS.map((s) => (
                <motion.li key={s.title} variants={rise}>
                  <h3 className="ng-h4">{s.title}</h3>
                  <p>{s.body}</p>
                </motion.li>
              ))}
            </StaggerList>
          </div>
          <Reveal className="ng-official-note">
            <h3 className="ng-h4">How to know this is an official website</h3>
            <p>Official Nigerian government websites end in <strong>.gov.ng</strong>. Never share personal or payment details on a site you do not recognise.</p>
          </Reveal>
        </div>
      </section>

      <section className="ng-section ng-section--tight">
        <div className="ng-container ng-next">
          <ArrowLink to="/about/culture">Next: People &amp; Culture</ArrowLink>
          <ArrowLink to="/states">Explore the 36 states</ArrowLink>
        </div>
      </section>
    </>
  );
}
