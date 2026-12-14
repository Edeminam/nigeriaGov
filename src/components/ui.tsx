import { motion, useInView, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts content in once it scrolls into view. */
export function Reveal({ children, delay = 0, y = 24, className, as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "section" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </M>
  );
}

export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
export const rise: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };

/** A list whose children rise in sequence. Children should be <motion.li variants={rise}>. */
export function StaggerList({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.ul className={className} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}>
      {children}
    </motion.ul>
  );
}

/** Counts up to a number the first time it is visible. */
export function Counter({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    // Background tabs (and headless renderers) don't run animation frames: show the final value.
    if (document.hidden) return setVal(to);
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / (duration * 1000), 1);
      setVal(Math.round(to * (1 - Math.pow(1 - t, 4)))); // ease-out quart
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);
  return (
    <span ref={ref} className="ng-tabular">
      {val.toLocaleString("en-NG")}
      {suffix}
    </span>
  );
}

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return <p className={`ng-eyebrow${light ? " ng-eyebrow--light" : ""}`}>{children}</p>;
}

export function SectionHead({ eyebrow, title, intro, action, light, center }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; action?: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={`ng-section-head${center ? " ng-section-head--center" : ""}`}>
      <div>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <h2 className="ng-h2">{title}</h2>
        {intro && <p className="ng-lead">{intro}</p>}
      </div>
      {action}
    </Reveal>
  );
}

/** Arrow link with an animated underline and nudging arrow. Internal paths use the router. */
export function ArrowLink({ to, children, light }: { to: string; children: ReactNode; light?: boolean }) {
  const external = /^https?:|^tel:|^mailto:/.test(to);
  const cls = `ng-arrow-link${light ? " ng-arrow-link--light" : ""}`;
  const inner = (
    <>
      <span>{children}</span>
      {external ? <ArrowUpRight size={18} aria-hidden /> : <ArrowRight size={18} aria-hidden />}
    </>
  );
  return external && !/^(tel|mailto):/.test(to) ? (
    <a className={cls} href={to} target="_blank" rel="noreferrer">
      {inner}
      <span className="nds-sr-only"> (opens in a new tab)</span>
    </a>
  ) : /^(tel|mailto):/.test(to) ? (
    <a className={cls} href={to}>
      {inner}
    </a>
  ) : (
    <Link className={cls} to={to}>
      {inner}
    </Link>
  );
}

/** Interior page hero with breadcrumb, title and an optional parallax image. */
type HeroCredit = { text: string; href: string };

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  srcSet,
  focus,
  full,
  credit,
  className,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  image?: string;
  /** Responsive sources for the hero image, e.g. "a-1440.jpg 1440w, a-2560.jpg 2560w". */
  srcSet?: string;
  /** CSS object-position for the hero image. */
  focus?: string;
  /** Fill the screen below the site header. */
  full?: boolean;
  credit?: HeroCredit;
  className?: string;
  crumbs: { label: string; to?: string }[];
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  // A full-screen hero fills the viewport minus the banner and header above it.
  const [top, setTop] = useState(0);
  useLayoutEffect(() => {
    if (!full) return;
    const measure = () => setTop(ref.current ? ref.current.getBoundingClientRect().top + window.scrollY : 0);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [full]);
  const cls = ["ng-page-hero", image && "ng-page-hero--image", full && "ng-page-hero--full", className].filter(Boolean).join(" ");
  return (
    <section ref={ref} className={cls} style={full ? { minHeight: `calc(100svh - ${top}px)` } : undefined}>
      {image && (
        <motion.div className="ng-page-hero__media" style={{ y }}>
          <img src={image} srcSet={srcSet} sizes={srcSet ? "100vw" : undefined} alt="" style={focus ? { objectPosition: focus } : undefined} fetchPriority="high" />
        </motion.div>
      )}
      {credit && (
        <a className="ng-hero-credit" href={credit.href} target="_blank" rel="noreferrer" title={credit.text}>
          {credit.text}
        </a>
      )}
      <div className="ng-container ng-page-hero__inner">
        <nav aria-label="Breadcrumb">
          <ol className="ng-crumbs">
            {crumbs.map((c, i) => (
              <li key={c.label}>
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                {i < crumbs.length - 1 && <span aria-hidden className="ng-crumbs__sep">/</span>}
              </li>
            ))}
          </ol>
        </nav>
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
          <Eyebrow light={!!image}>{eyebrow}</Eyebrow>
          <h1 className="ng-h1">{title}</h1>
          <p className="ng-page-hero__intro">{intro}</p>
          {children}
        </motion.div>
      </div>
    </section>
  );
}

/** Small decorative flag mark: green–white–green. */
export function FlagMark({ className = "" }: { className?: string }) {
  return (
    <span className={`ng-flagmark ${className}`} aria-hidden>
      <i />
      <i />
      <i />
    </span>
  );
}

/** Region / category filter chips with a sliding active pill. */
export function Chips<T extends string>({ options, value, onChange, id, label }: { options: readonly T[]; value: T; onChange: (v: T) => void; id: string; label: string }) {
  return (
    <div className="ng-chips" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={value === o} className="ng-chip" onClick={() => onChange(o)}>
          {value === o && <motion.span layoutId={`chip-${id}`} className="ng-chip__bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
          <span className="ng-chip__label">{o}</span>
        </button>
      ))}
    </div>
  );
}

export function ExternalCard({ href, title, meta, children }: { href: string; title: string; meta?: string; children?: ReactNode }) {
  return (
    <a className="ng-link-card" href={href} target="_blank" rel="noreferrer">
      <div>
        {meta && <p className="ng-link-card__meta">{meta}</p>}
        <p className="ng-link-card__title">{title}</p>
        {children}
      </div>
      <ArrowUpRight className="ng-link-card__icon" size={20} aria-hidden />
      <span className="nds-sr-only"> (opens in a new tab)</span>
    </a>
  );
}
