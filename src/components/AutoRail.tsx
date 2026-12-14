import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

/**
 * A horizontal rail that glides by itself in a seamless loop.
 *
 * - Pauses while the visitor hovers, touches, drags or tabs into it, while it is
 *   off screen, and while the browser tab is hidden. Touch resumes after a short idle.
 * - Visitors can still scroll it by hand; the loop wraps in both directions.
 * - A pause/play button lets anyone stop the motion (WCAG 2.2.2).
 * - With "reduce motion" switched on, it does not move and is not duplicated.
 */
export function AutoRail<T>({
  items,
  render,
  getKey,
  label,
  speed = 34,
  className = "ng-rail",
}: {
  items: T[];
  render: (item: T, duplicate: boolean) => ReactNode;
  getKey: (item: T) => string;
  label: string;
  /** Pixels per second. */
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [paused, setPaused] = useState(false); // set by the button
  const hold = useRef({ hover: false, focus: false, touch: false, offscreen: false });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    let raf = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    let touchTimer = 0;

    // Width of one full set of items: where the duplicate set starts.
    const loopWidth = () => {
      const first = el.children[0] as HTMLElement | undefined;
      const dup = el.children[items.length] as HTMLElement | undefined;
      return first && dup ? dup.offsetLeft - first.offsetLeft : 0;
    };

    const wrap = () => {
      const w = loopWidth();
      if (!w) return;
      if (el.scrollLeft >= w) el.scrollLeft -= w;
      else if (el.scrollLeft <= 0) el.scrollLeft += w;
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const h = hold.current;
      if (!paused && !h.hover && !h.focus && !h.touch && !h.offscreen && !document.hidden) {
        // Adopt any scroll that came from elsewhere (keyboard, scrollbar, script).
        if (Math.abs(el.scrollLeft - Math.round(pos)) > 2) pos = el.scrollLeft;
        pos += (speed * dt) / 1000;
        const w = loopWidth();
        if (w && pos >= w) pos -= w;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onScroll = () => {
      // Keep manual scrolling endless too.
      if (hold.current.hover || hold.current.touch || hold.current.focus || paused) wrap();
    };
    const onEnter = () => (hold.current.hover = true);
    const onLeave = () => (hold.current.hover = false);
    const onFocusIn = () => (hold.current.focus = true);
    const onFocusOut = (e: FocusEvent) => {
      if (!el.contains(e.relatedTarget as Node)) hold.current.focus = false;
    };
    const onTouchStart = () => {
      window.clearTimeout(touchTimer);
      hold.current.touch = true;
    };
    const onTouchEnd = () => {
      window.clearTimeout(touchTimer);
      touchTimer = window.setTimeout(() => (hold.current.touch = false), 2500);
    };

    const io = new IntersectionObserver(([entry]) => (hold.current.offscreen = !entry.isIntersecting), { threshold: 0 });
    io.observe(el);

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(touchTimer);
      io.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [reduced, paused, speed, items.length]);

  const list = reduced ? items : [...items, ...items];

  return (
    <div className={`ng-autorail${reduced ? "" : " ng-autorail--moving"}`}>
      <ul ref={ref} className={className} aria-label={label}>
        {list.map((item, i) => {
          const duplicate = i >= items.length;
          return (
            <li key={getKey(item) + (duplicate ? "-copy" : "")} className="ng-rail__item" aria-hidden={duplicate || undefined}>
              {render(item, duplicate)}
            </li>
          );
        })}
      </ul>
      {!reduced && (
        <div className="ng-container ng-autorail__controls">
          <button type="button" className="ng-autorail__toggle" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
            {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
            <span>{paused ? "Play" : "Pause"}</span>
            <span className="nds-sr-only"> destinations slideshow</span>
          </button>
        </div>
      )}
    </div>
  );
}
