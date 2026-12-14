import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Anchor, ArrowRight, ArrowUpRight, Landmark, Plane, Scale, Search, Shield, ShieldCheck, Users } from "lucide-react";
import { AGENCIES, COURTS, DEFENCE_PHOTO_CREDITS, DEFENCE_STATS, PRESIDENT_PHOTO_CREDIT, EXECUTIVE_OFFICES, LEADERS, PAST_LEADERS, SECURITY_AGENCIES, SECURITY_PILLARS, SERVICES_OF_ARMED_FORCES, img } from "../data/site";
import { ArrowLink, Chips, Counter, Eyebrow, ExternalCard, PageHero, Reveal, SectionHead, StaggerList, rise } from "../components/ui";

const govCrumb = { label: "Government", to: "/government" };

/* ================================================================== */
/* Overview                                                           */
/* ================================================================== */

const ARMS = [
  { icon: Landmark, name: "The Executive", to: "/government/executive", lead: "Implements the law", body: "The President, Vice President, Federal Executive Council and the Federal Civil Service." },
  { icon: Users, name: "The National Assembly", to: "/government/national-assembly", lead: "Makes the law", body: "A bicameral legislature: the 109-member Senate and the 360-member House of Representatives." },
  { icon: Scale, name: "The Judiciary", to: "/government/judiciary", lead: "Interprets the law", body: "An independent system of courts headed by the Supreme Court of Nigeria." },
];

export function GovernmentOverview() {
  return (
    <>
      <PageHero
        eyebrow="Government"
        title="A government of three equal arms."
        intro="Nigeria is a federal republic governed by the 1999 Constitution. Power is shared between the federal government, 36 states and 774 local governments, and balanced across three independent arms."
        image={img("aso-rock-2560.jpg")}
        srcSet={`${img("aso-rock-1440.jpg")} 1440w, ${img("aso-rock-2560.jpg")} 2560w`}
        focus="50% 30%"
        full
        className="ng-hero--gov ng-hero--split"
        credit={{ text: "Aso Rock, Abuja. Photo: Uzoma Ozurumba, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Aso_Rock_view.jpg" }}
        crumbs={[{ label: "Home", to: "/" }, { label: "Government" }]}
      />
      <section className="ng-section">
        <div className="ng-container">
          <StaggerList className="ng-arms">
            {ARMS.map(({ icon: Icon, name, to, lead, body }) => (
              <motion.li key={name} variants={rise}>
                <Link to={to} className="ng-arm">
                  <Icon size={30} strokeWidth={1.5} aria-hidden className="ng-arm__icon" />
                  <span className="ng-arm__lead">{lead}</span>
                  <span className="ng-arm__name">{name}</span>
                  <span className="ng-arm__body">{body}</span>
                  <span className="ng-arm__go">
                    Learn more <ArrowRight size={18} aria-hidden />
                  </span>
                </Link>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>
      <section className="ng-section ng-section--sand">
        <div className="ng-container">
          <SectionHead eyebrow="Tiers of government" title="Closer to every citizen" />
          <StaggerList className="ng-tiers">
            {[
              { n: 1, label: "Federal Government", body: "Defence, foreign affairs, currency, immigration and national infrastructure." },
              { n: 37, label: "States & FCT", body: "Each with a Governor, a House of Assembly and its own judiciary. The FCT is administered by a Minister." },
              { n: 774, label: "Local Governments", body: "Primary healthcare, primary schools, markets and local roads." },
            ].map((t) => (
              <motion.li key={t.label} variants={rise} className="ng-tier">
                <span className="ng-tier__n">
                  <Counter to={t.n} />
                </span>
                <h3 className="ng-h4">{t.label}</h3>
                <p>{t.body}</p>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>
      <section className="ng-section">
        <div className="ng-container ng-cta">
          <div>
            <h2 className="ng-h2">Looking for a specific agency?</h2>
            <p className="ng-lead">Browse our directory of federal agencies, commissions and parastatals.</p>
          </div>
          <ArrowLink to="/government/agencies">Agency directory</ArrowLink>
        </div>
      </section>
    </>
  );
}

/* ================================================================== */
/* Executive                                                          */
/* ================================================================== */

export function Executive() {
  const [showAll, setShowAll] = useState(false);
  const past = showAll ? PAST_LEADERS : PAST_LEADERS.slice(-6);
  return (
    <>
      <PageHero
        eyebrow="The Executive"
        title="Leading the nation forward."
        intro="The Executive arm is made up of the President, the Vice President and the Federal Executive Council. It carries out the laws of the federation through Ministries, Departments and Agencies."
        crumbs={[{ label: "Home", to: "/" }, govCrumb, { label: "The Executive" }]}
      />
      <section className="ng-section ng-section--flush-top">
        <div className="ng-container">
          <Reveal className="ng-president">
            <div className="ng-president__img">
              <img src={img("president-official.jpg")} alt="Official portrait of President Bola Ahmed Tinubu" width={1687} height={2109} />
              <p className="ng-photo-credit">
                Official portrait:{" "}
                <a href={PRESIDENT_PHOTO_CREDIT.href} target="_blank" rel="noreferrer">
                  {PRESIDENT_PHOTO_CREDIT.author}
                </a>
                , {PRESIDENT_PHOTO_CREDIT.license}
              </p>
            </div>
            <div className="ng-president__body">
              <Eyebrow>President of the Federal Republic of Nigeria</Eyebrow>
              <h2 className="ng-h2">Bola Ahmed Tinubu, GCFR</h2>
              <p className="ng-lead">Sworn in on 29 May 2023. Head of State, Head of Government and Commander-in-Chief of the Armed Forces.</p>
              <dl className="ng-mini-facts">
                <div>
                  <dt>Vice President</dt>
                  <dd>Kashim Shettima, GCON</dd>
                </div>
                <div>
                  <dt>Term</dt>
                  <dd>4 years, maximum of two</dd>
                </div>
                <div>
                  <dt>Official residence</dt>
                  <dd>Aso Rock Presidential Villa, Abuja</dd>
                </div>
              </dl>
              <ArrowLink to="https://statehouse.gov.ng/">Visit StateHouse.gov.ng</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="ng-section ng-section--flush-top">
        <div className="ng-container">
          <Reveal className="ng-deputy">
            <div className="ng-deputy__img">
              <img src={LEADERS[1].photo} alt={`Official portrait of Vice President ${LEADERS[1].name}`} loading="lazy" />
            </div>
            <div>
              <Eyebrow>Vice President of the Federal Republic of Nigeria</Eyebrow>
              <h2 className="ng-h3">Kashim Shettima, GCON</h2>
              <p className="ng-lead">
                Sworn in alongside the President on 29 May 2023. The Vice President deputises for the President and chairs the National Economic Council.
              </p>
              <ArrowLink to={LEADERS[1].href}>Profile on StateHouse.gov.ng</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="ng-section ng-section--sand">
        <div className="ng-container">
          <SectionHead eyebrow="Structure" title="How the Executive is organised" />
          <StaggerList className="ng-card-grid">
            {EXECUTIVE_OFFICES.map((o) => (
              <motion.li key={o.title} variants={rise} className="ng-info-card">
                <h3 className="ng-h4">{o.title}</h3>
                <p>{o.body}</p>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>
      <section className="ng-section">
        <div className="ng-container">
          <SectionHead eyebrow="Since 1960" title="Past leaders of Nigeria" />
          <motion.ol layout className="ng-past">
            <AnimatePresence initial={false}>
              {past.map((p) => (
                <motion.li key={p.name + p.years} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="ng-past__item">
                  <span className="ng-past__years">{p.years}</span>
                  <span className="ng-past__name">{p.name}</span>
                  <span className="ng-past__role">{p.role}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ol>
          <button type="button" className="ng-text-btn" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
            {showAll ? "Show fewer" : `Show all ${PAST_LEADERS.length} leaders since independence`}
          </button>
        </div>
      </section>
    </>
  );
}

/* ================================================================== */
/* National Assembly                                                  */
/* ================================================================== */

const CHAMBERS = [
  {
    name: "The Senate",
    nick: "The Red Chamber",
    seats: 109,
    color: "red",
    how: "Three senators for each of the 36 states and one for the FCT, giving equal representation for every state.",
    presiding: LEADERS[2],
    committees: 63,
  },
  {
    name: "House of Representatives",
    nick: "The Green Chamber",
    seats: 360,
    color: "green",
    how: "Members are elected from federal constituencies drawn on the basis of population.",
    presiding: LEADERS[3],
    committees: 84,
  },
];

export function NationalAssembly() {
  return (
    <>
      <PageHero
        eyebrow="The National Assembly"
        title="The voice of the people, in two chambers."
        intro="The 10th National Assembly was inaugurated on 13 June 2023 and serves until June 2027. It makes laws for the peace, order and good government of the federation, approves the budget and oversees the Executive."
        image={img("national-assembly-2560.jpg")}
        srcSet={`${img("national-assembly-1440.jpg")} 1440w, ${img("national-assembly-2560.jpg")} 2560w`}
        focus="50% 88%"
        full
        className="ng-hero--nass"
        credit={{ text: "Photo: Ovinuchi Prince Ejiohuo, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:The_National_Assembly_Globe.jpg" }}
        crumbs={[{ label: "Home", to: "/" }, govCrumb, { label: "The National Assembly" }]}
      />
      <section className="ng-section">
        <div className="ng-container ng-chambers">
          {CHAMBERS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.1} className={`ng-chamber ng-chamber--${c.color}`}>
              <p className="ng-chamber__nick">{c.nick}</p>
              <h2 className="ng-h3">{c.name}</h2>
              <p className="ng-chamber__seats">
                <Counter to={c.seats} />
                <span>members</span>
              </p>
              <p>{c.how}</p>
              <div className="ng-chamber__lead">
                <span className="ng-avatar ng-avatar--lg">
                  <img src={c.presiding.photo} alt="" />
                </span>
                <span>
                  <strong>{c.presiding.name}</strong>
                  <small>{c.presiding.role}</small>
                </span>
              </div>
              <p className="ng-chamber__meta">{c.committees} standing committees</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="ng-section ng-section--sand">
        <div className="ng-container ng-two-col">
          <Reveal>
            <Eyebrow>Principal officers</Eyebrow>
            <h2 className="ng-h2">Who leads each chamber</h2>
            <p className="ng-lead">Each chamber is presided over by its President or Speaker and a deputy, supported by principal officers from the majority and minority caucuses.</p>
          </Reveal>
          <StaggerList className="ng-pill-list">
            {["Majority Leader", "Deputy Majority Leader", "Chief Whip", "Deputy Chief Whip", "Minority Leader", "Deputy Minority Leader", "Minority Whip", "Deputy Minority Whip"].map((r) => (
              <motion.li key={r} variants={rise}>
                {r}
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>
      <section className="ng-section">
        <div className="ng-container">
          <SectionHead eyebrow="How a bill becomes law" title="From proposal to Act of the National Assembly" />
          <StaggerList className="ng-steps">
            {[
              ["First reading", "The bill is introduced and its title read in the chamber."],
              ["Second reading", "Members debate the general principles of the bill."],
              ["Committee stage", "A committee examines the bill in detail, often with public hearings."],
              ["Third reading", "The chamber votes to pass the bill in its final form."],
              ["Concurrence", "The other chamber considers and passes the same bill."],
              ["Assent", "The President signs the bill into law within 30 days."],
            ].map(([t, b], i) => (
              <motion.li key={t} variants={rise} className="ng-step">
                <span className="ng-step__n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="ng-h4">{t}</h3>
                <p>{b}</p>
              </motion.li>
            ))}
          </StaggerList>
          <div className="ng-next">
            <ArrowLink to="https://nass.gov.ng/">Visit the National Assembly website</ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}

/* ================================================================== */
/* Judiciary                                                          */
/* ================================================================== */

export function Judiciary() {
  return (
    <>
      <PageHero
        eyebrow="The Judiciary"
        title="Justice, independent and accessible."
        intro="Nigeria's legal system draws on English common law, customary law and Islamic law. The courts are independent of the Executive and the Legislature, with the Supreme Court as the final court of appeal."
        crumbs={[{ label: "Home", to: "/" }, govCrumb, { label: "The Judiciary" }]}
      />
      <section className="ng-section ng-section--flush-top">
        <div className="ng-container">
          <Reveal className="ng-cjn">
            <span className="ng-avatar ng-avatar--xl">
              <img src={LEADERS[4].photo} alt="Official portrait of the Chief Justice of Nigeria, Hon. Justice Kudirat Kekere-Ekun" />
            </span>
            <div>
              <Eyebrow>Head of the Judiciary</Eyebrow>
              <p className="ng-cjn__name">Hon. Justice Kudirat Kekere-Ekun, GCON</p>
              <p>Chief Justice of Nigeria and Chairman of the National Judicial Council</p>
            </div>
            <ArrowLink to="https://supremecourt.gov.ng/">Supreme Court</ArrowLink>
          </Reveal>
        </div>
      </section>
      <section className="ng-section">
        <div className="ng-container">
          <SectionHead eyebrow="Hierarchy of courts" title="From the community to the Supreme Court" intro="Cases generally begin in the lower courts and may be appealed upward. Highest courts appear first." />
          <ol className="ng-courts">
            {COURTS.map((c, i) => (
              <Reveal as="li" key={c.name} delay={i * 0.04} className="ng-court" >
                <span className="ng-court__level" style={{ ["--w" as string]: `${100 - i * 9}%` }}>
                  <span>{i + 1}</span>
                </span>
                <div className="ng-court__body">
                  <h3 className="ng-h4">{c.name}</h3>
                  <p>{c.body}</p>
                </div>
                {c.href && (
                  <a className="ng-icon-link" href={c.href} target="_blank" rel="noreferrer" aria-label={`${c.name} website (opens in a new tab)`}>
                    <ArrowUpRight size={20} />
                  </a>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="ng-section ng-section--sand">
        <div className="ng-container ng-two-col">
          <Reveal>
            <Eyebrow>National Judicial Council</Eyebrow>
            <h2 className="ng-h2">Guardian of judicial independence</h2>
            <p className="ng-lead">
              Established under Section 153 of the 1999 Constitution, the NJC recommends the appointment and discipline of judicial officers and
              manages funding for the federal and state courts, working towards an independent, financially autonomous and technology-driven
              judiciary.
            </p>
            <ArrowLink to="https://njc.gov.ng/">Visit njc.gov.ng</ArrowLink>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="ng-h4 ng-mb">Supreme Court sitting days</h3>
            <dl className="ng-facts">
              {[
                ["Monday – Tuesday", "Civil appeals and civil motions"],
                ["Wednesday", "Chambers motions"],
                ["Thursday", "Criminal appeals and motions"],
                ["Friday", "Delivery of judgments"],
              ].map(([d, w]) => (
                <div key={d} className="ng-facts__row">
                  <dt>{d}</dt>
                  <dd>{w}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ================================================================== */
/* Defence & Security                                                 */
/* ================================================================== */

const BRANCH_ICONS = [Shield, Anchor, Plane];

export function Defence() {
  const photoPillars = SECURITY_PILLARS.filter((p) => p.image);
  const textPillars = SECURITY_PILLARS.filter((p) => !p.image);
  return (
    <>
      <PageHero
        eyebrow="Defence & Security"
        title="Strong at home. Trusted across Africa."
        intro="The Armed Forces of Nigeria defend the nation's sovereignty, protect its people and borders, and have helped keep the peace across the continent for more than sixty years."
        image={img("defence/defence-hero.jpg")}
        crumbs={[{ label: "Home", to: "/" }, govCrumb, { label: "Defence & Security" }]}
      >
        <StaggerList className="ng-hero-stats">
          {DEFENCE_STATS.map((k) => (
            <motion.li key={k.label} variants={rise}>
              <strong>{k.value}</strong>
              <span>{k.label}</span>
            </motion.li>
          ))}
        </StaggerList>
      </PageHero>

      {/* The three services, each led by a photograph. */}
      <section className="ng-section">
        <div className="ng-container">
          <SectionHead
            eyebrow="The Armed Forces of Nigeria"
            title="Three services, one mission"
            intro="The President is Commander-in-Chief. The Chief of Defence Staff coordinates the Army, Navy and Air Force through Defence Headquarters, under the Ministry of Defence."
          />
          <StaggerList className="ng-force-grid">
            {SERVICES_OF_ARMED_FORCES.map((b, i) => {
              const Icon = BRANCH_ICONS[i];
              return (
                <motion.li key={b.name} variants={rise}>
                  <article className="ng-force">
                    <div className="ng-force__img">
                      <img src={b.image} alt={b.alt} loading="lazy" />
                      <span className="ng-force__badge">
                        <Icon size={18} strokeWidth={1.8} aria-hidden /> {b.since}
                      </span>
                    </div>
                    <div className="ng-force__body">
                      <h3 className="ng-h3">{b.name}</h3>
                      <p>{b.body}</p>
                      <ArrowLink to={b.href}>Official website</ArrowLink>
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </StaggerList>
        </div>
      </section>

      {/* The people who serve. */}
      <section className="ng-section ng-section--dark">
        <div className="ng-container ng-split">
          <Reveal className="ng-split__media">
            <img src={img("defence/service-member.jpg")} alt="Portrait of a Nigerian Air Force service member in camouflage uniform" loading="lazy" className="ng-portrait-img" />
          </Reveal>
          <Reveal delay={0.1} className="ng-split__text">
            <Eyebrow light>The people who serve</Eyebrow>
            <h2 className="ng-h2">Disciplined, professional, and proud to serve</h2>
            <p className="ng-lead">
              Nigeria's servicemen and women are trained at institutions such as the Nigerian Defence Academy in Kaduna, and serve alongside partner
              forces in joint exercises across the Gulf of Guinea and the Sahel.
            </p>
            <ul className="ng-ticks ng-ticks--light">
              <li>Officer cadets from Nigeria and partner nations trained at the Nigerian Defence Academy since 1964</li>
              <li>Women serve across the Army, Navy and Air Force</li>
              <li>Regular joint training with African and international partners</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* How Nigeria keeps its people, and its region, safe. */}
      <section className="ng-section">
        <div className="ng-container">
          <SectionHead eyebrow="A secure nation" title="How Nigeria keeps its people, and its region, safe" />
          <StaggerList className="ng-force-grid">
            {photoPillars.map((p) => (
              <motion.li key={p.title} variants={rise}>
                <article className="ng-story">
                  <img src={p.image} alt={p.alt} loading="lazy" />
                  <span className="ng-story__shade" aria-hidden />
                  <div className="ng-story__text">
                    <h3 className="ng-h3">{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </article>
              </motion.li>
            ))}
          </StaggerList>
          <StaggerList className="ng-card-grid ng-card-grid--3 ng-mt">
            {textPillars.map((p) => (
              <motion.li key={p.title} variants={rise} className="ng-info-card">
                <ShieldCheck size={24} strokeWidth={1.6} aria-hidden className="ng-info-card__icon" />
                <h3 className="ng-h4">{p.title}</h3>
                <p>{p.body}</p>
              </motion.li>
            ))}
          </StaggerList>
        </div>
      </section>

      <section className="ng-section ng-section--sand">
        <div className="ng-container ng-two-col">
          <Reveal>
            <Eyebrow>In an emergency</Eyebrow>
            <h2 className="ng-h2">Help is one call away</h2>
            <p className="ng-lead">Dial 112, the free national emergency number, from any phone anywhere in Nigeria to reach police, fire and ambulance services.</p>
            <ArrowLink to="tel:112">Call 112</ArrowLink>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="ng-h4 ng-mb">Security institutions</h3>
            <ul className="ng-agency-grid ng-agency-grid--single">
              {SECURITY_AGENCIES.map((a) => (
                <li key={a.name}>
                  <ExternalCard href={a.href} title={a.name} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="ng-section ng-section--tight">
        <div className="ng-container">
          <details className="ng-credits">
            <summary>Photo credits</summary>
            <ul>
              {DEFENCE_PHOTO_CREDITS.map((c) => (
                <li key={c.href}>
                  {c.subject}:{" "}
                  <a href={c.href} target="_blank" rel="noreferrer">
                    {c.author}
                  </a>
                  , {c.license}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>
    </>
  );
}

/* ================================================================== */
/* Agencies                                                           */
/* ================================================================== */

const SECTORS_LIST = ["All", ...Array.from(new Set(AGENCIES.map((a) => a.sector)))] as const;

export function Agencies() {
  const [q, setQ] = useState("");
  const [sector, setSector] = useState<string>("All");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return AGENCIES.filter((a) => (sector === "All" || a.sector === sector) && (!t || `${a.name} ${a.abbr ?? ""}`.toLowerCase().includes(t)));
  }, [q, sector]);

  return (
    <>
      <PageHero
        eyebrow="Agencies"
        title="Find a federal agency."
        intro="Ministries, Departments and Agencies deliver public services across the federation. Search by name or abbreviation, or filter by sector."
        crumbs={[{ label: "Home", to: "/" }, govCrumb, { label: "Agencies" }]}
      >
        <div className="ng-searchbox">
          <Search size={20} aria-hidden />
          <label htmlFor="agency-q" className="nds-sr-only">
            Search agencies
          </label>
          <input id="agency-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. NIMC, Customs, Central Bank" />
        </div>
      </PageHero>
      <section className="ng-section ng-section--flush-top">
        <div className="ng-container">
          <Chips id="sector" label="Filter by sector" options={SECTORS_LIST as unknown as string[]} value={sector} onChange={setSector} />
          <p className="ng-count" aria-live="polite">
            Showing {list.length} of {AGENCIES.length} agencies
          </p>
          <motion.ul layout className="ng-agency-grid">
            <AnimatePresence mode="popLayout">
              {list.map((a) => (
                <motion.li key={a.name} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
                  <ExternalCard href={a.href!} title={a.name} meta={a.sector}>
                    {a.abbr && <span className="ng-abbr">{a.abbr}</span>}
                  </ExternalCard>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          {list.length === 0 && <p className="ng-empty">No agencies match “{q}”. Try a shorter name or abbreviation.</p>}
        </div>
      </section>
    </>
  );
}
