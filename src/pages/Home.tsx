import { Button } from "@nigerian-design-system/react";
import { AutoRail } from "../components/AutoRail";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Anchor, ArrowRight, BadgeCheck, Briefcase, Building2, Compass, Landmark, Plane, Shield, ShieldCheck } from "lucide-react";
import { DEFENCE_STATS, DESTINATIONS, LEADERS, PRESIDENT_PHOTO_CREDIT, REGIONS, SECTORS, SERVICES, SERVICES_OF_ARMED_FORCES, STATES, STATS, WHY_INVEST, img } from "../data/site";
import { ArrowLink, Counter, Eyebrow, Reveal, SectionHead, StaggerList, rise } from "../components/ui";

const PATHS = [
  { icon: Compass, title: "Visit", body: "Waterfalls, wildlife, festivals and the energy of Lagos.", to: "/visit" },
  { icon: Briefcase, title: "Invest", body: "Africa's largest market and a young, enterprising workforce.", to: "/invest" },
  { icon: BadgeCheck, title: "Get a service", body: "Passports, visas, business registration, tax and more.", to: "/services" },
  { icon: Landmark, title: "Understand government", body: "How the Executive, Legislature and Judiciary work for you.", to: "/government" },
];

const QUICK = SERVICES.filter((s) => s.popular);

export default function Home() {
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <>
      {/* ------------------------------------------------------------ HERO */}
      <section ref={hero} className="ng-hero" aria-labelledby="hero-title">
        <motion.div className="ng-hero__media" style={{ y: imgY }}>
          <motion.img
            src={img("lagos.jpg")}
            alt="The Lagos skyline at sunset across the lagoon"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
        <div className="ng-hero__shade" aria-hidden />
        <motion.div className="ng-container ng-hero__inner" style={{ opacity: fade }}>
          <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } } }}>
            <motion.p variants={rise} className="ng-hero__kicker">
              <span className="ng-dot" aria-hidden /> Federal Republic of Nigeria
            </motion.p>
            <motion.h1 variants={rise} id="hero-title" className="ng-display">
              The Giant of Africa <em>welcomes&nbsp;you.</em>
            </motion.h1>
            <motion.p variants={rise} className="ng-hero__lead">
              230 million people. 36 states. One proud, hospitable nation, open for visitors, investors and everyone who calls Nigeria home.
            </motion.p>
            <motion.div variants={rise} className="ng-hero__actions">
              <Button variant="primary" href="/about" icon={<ArrowRight size={20} aria-hidden />}>
                Discover Nigeria
              </Button>
              <Button variant="secondary" href="/services" className="ng-btn-glass">
                Find a government service
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Quick task bar */}
        <motion.div className="ng-container ng-quickbar-wrap" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <div className="ng-quickbar">
            <p className="ng-quickbar__label">Popular right now</p>
            <ul>
              {QUICK.map((s) => (
                <li key={s.title}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.title.replace(/^(Apply for or renew|Apply for|Get your|Get)\s/i, "").replace(/^a /, "").replace(/^\w/, (c) => c.toUpperCase())}
                    <ArrowRight size={14} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------- MARQUEE */}
      <section className="ng-marquee" aria-label="National motto">
        <div className="ng-marquee__track" aria-hidden>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              Unity and Faith <i>✦</i> Peace and Progress <i>✦</i> Unity and Faith <i>✦</i> Peace and Progress <i>✦</i>
            </span>
          ))}
        </div>
        <p className="nds-sr-only">Unity and Faith, Peace and Progress</p>
      </section>

      {/* ------------------------------------------------------- AT A GLANCE */}
      <section className="ng-section ng-section--tight" aria-label="Nigeria at a glance">
        <div className="ng-container">
          <StaggerList className="ng-stats">
            {STATS.map((s) => (
              <motion.li key={s.label} variants={rise} className="ng-stat">
                <p className="ng-stat__value">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="ng-stat__label">
                  {s.label}
                  {s.note && <span className="ng-stat__note"> ({s.note})</span>}
                </p>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* ------------------------------------------------------------ PATHS */}
      <section className="ng-section ng-section--sand">
        <div className="ng-container">
          <SectionHead eyebrow="Start here" title="What brings you to Nigeria today?" intro="Everything on this portal is organised around what you need to do, not around how government is structured." />
          <StaggerList className="ng-paths">
            {PATHS.map(({ icon: Icon, title, body, to }) => (
              <motion.li key={title} variants={rise}>
                <Link to={to} className="ng-path">
                  <span className="ng-path__icon">
                    <Icon size={26} strokeWidth={1.6} aria-hidden />
                  </span>
                  <span className="ng-path__title">{title}</span>
                  <span className="ng-path__body">{body}</span>
                  <span className="ng-path__go" aria-hidden>
                    <ArrowRight size={20} />
                  </span>
                </Link>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* ------------------------------------------------------------ VISIT */}
      <section className="ng-section">
        <div className="ng-container">
          <SectionHead
            eyebrow="Visit Nigeria"
            title={
              <>
                From the Sahel to the sea, <br className="ng-br-lg" />a country of wonders.
              </>
            }
            action={<ArrowLink to="/visit">Plan your visit</ArrowLink>}
          />
        </div>
        <Reveal>
          <AutoRail
            items={DESTINATIONS}
            getKey={(d) => d.name}
            label="Featured destinations"
            render={(d, duplicate) => (
              <Link to="/visit#destinations" className="ng-dest ng-dest--card" tabIndex={duplicate ? -1 : undefined}>
                <img src={d.image} alt="" loading={duplicate ? "lazy" : "eager"} />
                <span className="ng-dest__shade" aria-hidden />
                <span className="ng-dest__tag">{d.kind}</span>
                <span className="ng-dest__text">
                  <span className="ng-dest__state">{d.state}</span>
                  <span className="ng-dest__name">{d.name}</span>
                  <span className="ng-dest__body">{d.body}</span>
                </span>
              </Link>
            )}
          />
        </Reveal>
      </section>

      {/* ------------------------------------------------------- HOSPITALITY */}
      <section className="ng-section ng-split-section">
        <div className="ng-container ng-split">
          <Reveal className="ng-split__media">
            <img
              src={img("hausa-durbar.jpg")}
              alt="Two Hausa horsemen in turbans and richly embroidered robes, riding decorated horses at a Durbar festival"
              loading="lazy"
              width={1600}
              height={2000}
            />
            <p className="ng-photo-credit">
              Photo:{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Global_Hausa_Culture.jpg" target="_blank" rel="noreferrer">
                Planetelevene
              </a>
              , CC BY-SA 4.0
            </p>
            <div className="ng-float-card">
              <ShieldCheck size={22} aria-hidden />
              <div>
                <strong>Help is one call away</strong>
                <span>Dial 112. Free, nationwide, 24/7</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="ng-split__text">
            <Eyebrow>Hospitality is our heritage</Eyebrow>
            <h2 className="ng-h2">You arrive as a guest. You leave as family.</h2>
            <p className="ng-lead">
              Nigerians are famed for their warmth, from a Katsina welcome (“Home of Hospitality”) to Calabar's legendary kitchens. Getting here is
              simpler than ever, with online visas, major international gateways and a national emergency line that works from every phone.
            </p>
            <ul className="ng-ticks">
              <li>Apply for your visa online through the e-Visa portal</li>
              <li>Visa-free entry for ECOWAS citizens</li>
              <li>International airports in Lagos, Abuja, Kano and Port Harcourt</li>
            </ul>
            <ArrowLink to="/visit#essentials">Travel essentials</ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- SECURITY */}
      <section className="ng-section ng-section--sand">
        <div className="ng-container">
          <SectionHead
            eyebrow="Defence & security"
            title="A secure nation. A stabilising force for Africa."
            intro="Nigeria's Armed Forces are the largest in West Africa. They protect our borders, skies and waters, and have kept the peace across the continent for more than sixty years."
            action={<ArrowLink to="/government/defence">Defence &amp; Security</ArrowLink>}
          />
          <StaggerList className="ng-force-grid">
            {SERVICES_OF_ARMED_FORCES.map((b, i) => {
              const Icon = [Shield, Anchor, Plane][i];
              return (
                <motion.li key={b.name} variants={rise}>
                  <Link to="/government/defence" className="ng-force ng-force--link">
                    <div className="ng-force__img">
                      <img src={b.image} alt={b.alt} loading="lazy" />
                      <span className="ng-force__badge">
                        <Icon size={18} strokeWidth={1.8} aria-hidden /> {b.since}
                      </span>
                    </div>
                    <div className="ng-force__body">
                      <h3 className="ng-h3">{b.name}</h3>
                      <p>{b.body}</p>
                    </div>
                  </Link>
                </motion.li>
              );
            })}
          </StaggerList>
          <StaggerList className="ng-sec-facts">
            {DEFENCE_STATS.slice(1).map((k) => (
              <motion.li key={k.label} variants={rise}>
                <strong>{k.value}</strong>
                <span>{k.label}</span>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* ---------------------------------------------------------- ECONOMY */}
      <section className="ng-section ng-section--dark ng-economy">
        <div className="ng-container">
          <SectionHead
            light
            eyebrow="The economy"
            title="Africa's largest market is open for business."
            intro="A young population, abundant resources and a continental free-trade gateway make Nigeria one of the world's great growth stories."
            action={<ArrowLink to="/invest" light>Invest in Nigeria</ArrowLink>}
          />
          <StaggerList className="ng-kpis">
            {WHY_INVEST.map((k) => (
              <motion.li key={k.label} variants={rise} className="ng-kpi">
                <span className="ng-kpi__value">{k.value}</span>
                <span className="ng-kpi__label">{k.label}</span>
              </motion.li>
            ))}
          </StaggerList>
          <StaggerList className="ng-sector-pills">
            {SECTORS.map((s) => (
              <motion.li key={s.name} variants={rise}>
                <Link to="/invest#sectors">{s.name}</Link>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* ------------------------------------------------------- LEADERSHIP */}
      <section className="ng-section">
        <div className="ng-container">
          <SectionHead eyebrow="Leadership" title="The leaders of the nation" action={<ArrowLink to="/government">How government works</ArrowLink>} />
          <div className="ng-leaders">
            <Reveal className="ng-leader-feature">
              <img src={LEADERS[0].photo} alt={`Official portrait of President ${LEADERS[0].name}`} loading="lazy" width={1687} height={2109} />
            <p className="ng-photo-credit">
                Official portrait:{" "}
                <a href={PRESIDENT_PHOTO_CREDIT.href} target="_blank" rel="noreferrer">
                  {PRESIDENT_PHOTO_CREDIT.author}
                </a>
                , {PRESIDENT_PHOTO_CREDIT.license}
              </p>
              <div className="ng-leader-feature__body">
                <Eyebrow light>President of the Federal Republic</Eyebrow>
                <p className="ng-leader-feature__name">{LEADERS[0].name}</p>
                <p className="ng-leader-feature__role">Head of State, Head of Government and Commander-in-Chief of the Armed Forces</p>
                <Button variant="secondary" size="sm" className="ng-btn-glass" href="https://statehouse.gov.ng/" target="_blank" rel="noreferrer">
                  Visit StateHouse.gov.ng
                </Button>
              </div>
            </Reveal>
            <StaggerList className="ng-leader-list">
              {LEADERS.slice(1).map((l) => (
                <motion.li key={l.name} variants={rise} className="ng-leader">
                  <span className="ng-avatar ng-avatar--lg" aria-hidden>
                    <img src={l.photo} alt="" loading="lazy" />
                  </span>
                  <span>
                    <strong>{l.name}</strong>
                    <small>{l.role}</small>
                  </span>
                </motion.li>
              ))}
              <li className="ng-leader-source">Official portraits: State House, National Assembly and Supreme Court of Nigeria.</li>
            </StaggerList>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- STATES */}
      <section className="ng-section ng-section--sand">
        <div className="ng-container ng-states-teaser">
          <Reveal>
            <Eyebrow>36 states + FCT</Eyebrow>
            <h2 className="ng-h2">Six regions. Countless stories.</h2>
            <p className="ng-lead">Each state brings its own landscape, language and pride. Explore them by region.</p>
            <ArrowLink to="/states">Explore all states</ArrowLink>
          </Reveal>
          <StaggerList className="ng-region-grid">
            {REGIONS.map((r) => (
              <motion.li key={r} variants={rise}>
                <Link to={`/states?region=${encodeURIComponent(r)}`} className="ng-region-tile">
                  <span className="ng-region-tile__count">{STATES.filter((s) => s.region === r).length}</span>
                  <span className="ng-region-tile__name">{r}</span>
                  <span className="ng-region-tile__list">
                    {STATES.filter((s) => s.region === r)
                      .map((s) => (s.name === "Federal Capital Territory" ? "FCT" : s.name))
                      .join(" · ")}
                  </span>
                </Link>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* ---------------------------------------------------------- SERVICES CTA */}
      <section className="ng-section">
        <div className="ng-container">
          <Reveal className="ng-cta">
            <div>
              <h2 className="ng-h2">Need something from government?</h2>
              <p className="ng-lead">Find the right official service in seconds: passports, visas, companies, tax, licences and more.</p>
            </div>
            <div className="ng-cta__actions">
              <Button variant="primary" href="/services" icon={<Building2 size={20} aria-hidden />}>
                Browse all services
              </Button>
              <Button variant="outline" href="/visit#essentials" icon={<Plane size={20} aria-hidden />}>
                Travelling to Nigeria
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
