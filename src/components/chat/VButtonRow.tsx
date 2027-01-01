"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { slideEdges, slideStep } from "@/lib/chat/buttonRow";

/** The tap area of one button in the row: 44 px tall, around a smaller pill. */
export const V_ROW_TAP =
  "group inline-flex h-11 shrink-0 items-center focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";

const PILL =
  "inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-colors group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2";
const PILL_FILLED = "bg-brand text-brand-foreground shadow-sm group-hover:bg-brand/90";
const PILL_LINE =
  "border border-brand-accent/25 bg-brand-accent/[0.06] text-foreground group-hover:border-brand-accent/45 group-hover:bg-brand-accent/10";

/** What the student sees of a button in the row. Goes inside a V_ROW_TAP button or link. */
export function VRowPill({ filled = false, children }: { filled?: boolean; children: ReactNode }) {
  return <span className={`${PILL} ${filled ? PILL_FILLED : PILL_LINE}`}>{children}</span>;
}

// Only where there is a mouse: a finger swipes the row.
const ARROW =
  "absolute top-1/2 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted [@media(hover:hover)_and_(pointer:fine)]:inline-flex";

const FADE = {
  none: "",
  after: "[mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)]",
  before: "[mask-image:linear-gradient(to_left,#000_calc(100%-2.5rem),transparent)]",
  both: "[mask-image:linear-gradient(to_right,transparent,#000_2.5rem,#000_calc(100%-2.5rem),transparent)]",
};

/** V's buttons in one row that slides sideways, faded at an edge that hides more. */
export default function VButtonRow({ children }: { children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ before: false, after: false });

  const measure = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const next = slideEdges({ left: el.scrollLeft, width: el.clientWidth, full: el.scrollWidth });
    setEdges((was) => (was.before === next.before && was.after === next.after ? was : next));
  }, []);

  // The window's width and the buttons shown both change while V is open.
  useEffect(() => {
    measure();
  }, [children, measure]);
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, [measure]);

  const slide = (way: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: way * slideStep(el.clientWidth), behavior: still ? "auto" : "smooth" });
  };

  const fade = edges.before ? (edges.after ? "both" : "before") : edges.after ? "after" : "none";
  return (
    <div className="relative pt-1.5">
      {/* scroll-px keeps a button reached with Tab clear of the fade and the arrow. */}
      <div
        ref={row}
        role="group"
        aria-label="Things V can do"
        onScroll={measure}
        className={`relative flex gap-2 overflow-x-auto overscroll-x-contain scroll-px-12 px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${FADE[fade]}`}
      >
        {children}
      </div>
      {/* For the mouse only: Tab already reaches every button, so these stay out of its way. */}
      {edges.before && (
        <button type="button" tabIndex={-1} aria-hidden onClick={() => slide(-1)} className={`${ARROW} left-1.5 mt-[3px]`}>
          <ChevronLeft className="h-4 w-4" />
        </button>
      )}
      {edges.after && (
        <button type="button" tabIndex={-1} aria-hidden onClick={() => slide(1)} className={`${ARROW} right-1.5 mt-[3px]`}>
          <ChevronRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
