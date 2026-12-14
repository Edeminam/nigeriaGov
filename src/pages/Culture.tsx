import { motion } from "framer-motion";
import { CULTURE_HIGHLIGHTS, FESTIVALS, PEOPLES, img } from "../data/site";
import { ArrowLink, PageHero, Reveal, SectionHead, StaggerList, rise } from "../components/ui";

export default function Culture() {
  return (
    <>
      <PageHero
        eyebrow="People & Culture"
        title="250 peoples. One heartbeat."
        intro="From the bronzes of Benin to Afrobeats on the world's stages, Nigerian creativity is one of the country's greatest exports, and its warmest welcome."
        image={img("kakaki-2560.jpg")}
        srcSet={`${img("kakaki-1440.jpg")} 1440w, ${img("kakaki-2560.jpg")} 2560w`}
        focus="6% 50%"
        full
        className="ng-hero--culture ng-hero--split"
        credit={{ text: "Kakaki trumpeters, Argungu Fishing Festival, Kebbi State. Photo: Alameen.ng, CC BY 4.0", href: "https://commons.wikimedia.org/wiki/File:1U5A0629.jpg" }}
        crumbs={[{ label: "Home", to: "/" }, { label: "About Nigeria", to: "/about" }, { label: "People & Culture" }]}
      />

      <section className="ng-section">
        <div className="ng-container">
          <SectionHead eyebrow="The people" title="A mosaic of nations within a nation" intro="Hausa-Fulani, Yoruba and Igbo are the largest groups, but more than 250 peoples shape Nigeria's languages, faiths, food and art." />
          <StaggerList className="ng-peoples">
            {PEOPLES.map((p) => (
              <motion.li key={p.name} variants={rise} className="ng-people">
                <p className="ng-people__where">{p.where}</p>
                <h3 className="ng-h4">{p.name}</h3>
                <p>{p.body}</p>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>

      <section className="ng-section ng-section--sand">
        <div className="ng-container">
          <SectionHead eyebrow="Creative nation" title="Stories, sound and sport the world loves" />
          <div className="ng-feature-cards ng-feature-cards--four">
            {CULTURE_HIGHLIGHTS.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08} className="ng-feature-card">
                <div className="ng-feature-card__img">
                  <img src={c.image} alt="" loading="lazy" />
                </div>
                <h3 className="ng-h3">{c.title}</h3>
                <p>{c.body}</p>
                {c.credit && (
                  <a className="ng-feature-card__credit" href={c.credit.href} target="_blank" rel="noreferrer">
                    {c.credit.text}
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ng-section">
        <div className="ng-container">
          <SectionHead eyebrow="Festivals" title="A calendar that never stands still" action={<ArrowLink to="/visit">Plan a festival trip</ArrowLink>} />
          <StaggerList className="ng-festivals">
            {FESTIVALS.map((f) => (
              <motion.li key={f.name} variants={rise} className="ng-festival">
                <span className="ng-festival__month">{f.month}</span>
                <div>
                  <h3 className="ng-h4">{f.name}</h3>
                  <p className="ng-festival__state">{f.state}</p>
                  <p>{f.body}</p>
                </div>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>

      <section className="ng-section ng-section--dark">
        <div className="ng-container ng-quote">
          <Reveal>
            <p className="ng-quote__text">“Nigeria, we hail thee, our own dear native land, though tribe and tongue may differ, in brotherhood we stand.”</p>
            <p className="ng-quote__cite">National Anthem, first verse</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
