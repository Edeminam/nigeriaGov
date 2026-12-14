import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PAST_LEADERS, type PastLeader } from "../data/pastLeaders";

const ease = [0.22, 1, 0.36, 1] as const;
const INITIAL = 8;

const initials = (name: string) =>
  name
    .replace(/^(Sir|Dr|Chief|Alhaji|Gen\.|Maj\. Gen\.)\s+/g, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

function Portrait({ leader, className }: { leader: PastLeader; className: string }) {
  if (leader.photo) return <img className={className} src={leader.photo} alt={`Portrait of ${leader.name}`} loading="lazy" decoding="async" />;
  return (
    <div className={`${className} ng-pl-monogram`} role="img" aria-label={`${leader.name}: no openly licensed portrait available`}>
      <span>{initials(leader.name)}</span>
    </div>
  );
}

export function PastLeaders() {
  const [showAll, setShowAll] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const firstShown = showAll ? 0 : PAST_LEADERS.length - INITIAL;
  const shown = PAST_LEADERS.slice(firstShown);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const close = () => {
    const i = openIndex;
    setOpenIndex(null);
    // Return focus to the card that opened the dialog.
    if (i !== null) requestAnimationFrame(() => cardRefs.current[i]?.focus());
  };

  return (
    <>
      <motion.ol layout className="ng-pl-grid">
        <AnimatePresence initial={false}>
          {shown.map((p, j) => {
            const i = firstShown + j;
            return (
              <motion.li key={p.id} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
                <button
                  type="button"
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="ng-pl-card"
                  onClick={() => setOpenIndex(i)}
                  aria-haspopup="dialog"
                >
                  <span className="ng-pl-card__media">
                    <Portrait leader={p} className="ng-pl-card__img" />
                    <span className="ng-pl-card__years">{p.years}</span>
                  </span>
                  <span className="ng-pl-card__body">
                    <span className="ng-pl-card__role">{p.role}</span>
                    <span className="ng-pl-card__name">{p.name}</span>
                    <span className="ng-pl-card__cta">
                      Read biography <ArrowRight size={16} aria-hidden />
                    </span>
                  </span>
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ol>
      <button type="button" className="ng-text-btn" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
        {showAll ? "Show fewer" : `Show all ${PAST_LEADERS.length} leaders since independence`}
      </button>
      <LeaderDialog index={openIndex} onClose={close} onNavigate={setOpenIndex} />
    </>
  );
}

function LeaderDialog({ index, onClose, onNavigate }: { index: number | null; onClose: () => void; onNavigate: (i: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const open = index !== null;
  const leader = open ? PAST_LEADERS[index] : null;
  const [dir, setDir] = useState(0);
  const [closing, setClosing] = useState(false);

  const requestClose = () => {
    if (closing) return;
    if (reduce) {
      onClose();
      return;
    }
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 280);
  };

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Lock the page behind the dialog.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [open]);

  const go = (delta: number) => {
    if (index === null) return;
    const next = index + delta;
    if (next < 0 || next >= PAST_LEADERS.length) return;
    setDir(delta);
    onNavigate(next);
    ref.current?.querySelector(".ng-pl-dialog__scroll")?.scrollTo({ top: 0 });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  const prev = index !== null && index > 0 ? PAST_LEADERS[index - 1] : null;
  const next = index !== null && index < PAST_LEADERS.length - 1 ? PAST_LEADERS[index + 1] : null;

  return (
    <dialog
      ref={ref}
      className={`ng-pl-dialog${closing ? " is-closing" : ""}`}
      aria-labelledby="ng-pl-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClick={(e) => {
        // A click on the backdrop lands on the <dialog> element itself.
        if (e.target === e.currentTarget) requestClose();
      }}
      onKeyDown={onKeyDown}
    >
      {leader && (
        <div className="ng-pl-dialog__panel">
          <button type="button" className="ng-pl-dialog__close" onClick={requestClose} aria-label="Close biography">
            <X size={20} aria-hidden />
          </button>
          <div className="ng-pl-dialog__scroll">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.article
                key={leader.id}
                className="ng-pl-dialog__grid"
                initial={reduce ? false : { opacity: 0, x: dir * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: dir * -24 }}
                transition={{ duration: 0.3, ease }}
              >
                <figure className="ng-pl-dialog__figure">
                  <Portrait leader={leader} className="ng-pl-dialog__img" />
                  {leader.credit ? (
                    <figcaption>
                      <a href={leader.credit.href} target="_blank" rel="noreferrer">
                        {leader.credit.text}
                      </a>
                    </figcaption>
                  ) : (
                    <figcaption>No openly licensed portrait is available.</figcaption>
                  )}
                </figure>
                <div className="ng-pl-dialog__body">
                  <p className="ng-pl-dialog__meta">
                    <span>{leader.role}</span>
                    <span aria-hidden>·</span>
                    <span>{leader.years}</span>
                  </p>
                  <h2 id="ng-pl-dialog-title" className="ng-pl-dialog__name">
                    {leader.name}
                  </h2>
                  <dl className="ng-pl-dialog__facts">
                    <div>
                      <dt>Born</dt>
                      <dd>{leader.born}</dd>
                    </div>
                    {leader.died && (
                      <div>
                        <dt>Died</dt>
                        <dd>{leader.died}</dd>
                      </div>
                    )}
                  </dl>
                  {leader.summary.map((s) => (
                    <p key={s.slice(0, 24)} className="ng-pl-dialog__text">
                      {s}
                    </p>
                  ))}
                  <h3 className="ng-pl-dialog__subhead">Key moments</h3>
                  <ul className="ng-pl-dialog__highlights">
                    {leader.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  {leader.link && (
                    <a className="ng-arrow-link" href={leader.link.href} target="_blank" rel="noreferrer">
                      {leader.link.label} <ArrowUpRight size={16} aria-hidden />
                    </a>
                  )}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
          <nav className="ng-pl-dialog__nav" aria-label="Browse leaders">
            <button type="button" onClick={() => go(-1)} disabled={!prev}>
              <ArrowLeft size={18} aria-hidden />
              <span>
                <small>Previous</small>
                {prev ? prev.name : "None"}
              </span>
            </button>
            <button type="button" onClick={() => go(1)} disabled={!next} className="is-next">
              <span>
                <small>Next</small>
                {next ? next.name : "None"}
              </span>
              <ArrowRight size={18} aria-hidden />
            </button>
          </nav>
        </div>
      )}
    </dialog>
  );
}
