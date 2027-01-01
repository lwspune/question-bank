"use client";

import { type ReactNode, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type ConceptLink, type FooterSlot, type Position, backward, fillWith, footerSlots, forward, offersStart, placeLine, startAt } from "@/lib/learn/lesson/navigation";
import type { RenderedSlide } from "@/lib/learn/lesson/renderDeck";
import { LessonFrameHeader } from "./LessonFrameHeader";
import { RenderedInlineNodes } from "./RenderedRichText";
import { SlideBody } from "./SlideBody";
import { LessonHostContext, subscribeFullscreen } from "./lessonHost";

// Copied from Concept Ladder (src/lessons/LessonStage.tsx, afca8bf), in PYQ Vault's colours,
// buttons and icons. Its language attribute is dropped: no Class 12 lesson is translated yet.

const SWIPE_MIN_PX = 60;

/**
 * Slides on a stage: swipe, arrow keys or Previous/Next. A points slide reveals one point per
 * step before moving on (navigation.ts). The first slide's button reads Start and fills the
 * screen: the browser's full screen where it works, otherwise (iPhone) the stage covers the page.
 *
 * - `banner`: above the header (the refresher bar).
 * - `questions`: rendered under the slide and kept mounted; given whether the questions slide is
 *   showing, and a way back to the first slide.
 * - `onBegin`: called once, on the learner's first move (Start, Next, a swipe, an arrow key).
 * - `fill`: the stage already fills a full-screen frame (the lesson played in V, 2026-11-22): it
 *   takes its frame's height, has no Start and no full-screen button.
 * - `frame`: the lesson's title and its place in the course chapter. Filled, the header shows them
 *   (with Close or Exit full screen) in place of the slide count, at the same height, and the
 *   progress runs as a thin strip on its edge (2026-12-24, owner: "don't lose the height").
 * - `edges`: the concepts either side. Filled, they take the footer slots the buttons leave idle
 *   (footerSlots); on the page they sit under the stage (LessonClient).
 * - `intro`: shown at the top of the first slide and scrolled away with it ("Builds on"), so it
 *   takes no fixed height on the page or in full screen.
 * - `onClose`: the lesson in V: the header's button closes the lesson instead of leaving full screen.
 * - `active`: false while the lesson's video shows in the stage's place (0409): the stage stays
 *   mounted but hidden, so an answered question keeps its feedback, and ignores the keyboard.
 * - `jump`: a slide to go to; each new object moves the stage once.
 * - `onBack`: the questions came straight from the video, so Previous goes back to it, and the
 *   slide count (of slides not seen) gives way to "Questions".
 * - `onSlide`: the slide on screen, every time it changes (and first on mount), with whether the
 *   learner has moved yet: before that the stage may jump on its own (to the questions, for a
 *   student who answered before). Read by the lesson visit (lib/learn/visit, 2026-11-25).
 */
export function LessonStage({
  slides,
  label,
  startIndex = 0,
  banner,
  questions,
  onBegin,
  onSlide,
  fill = false,
  frame,
  edges = {},
  intro,
  onClose,
  active = true,
  jump = null,
  onBack,
}: {
  slides: RenderedSlide[];
  label: string;
  startIndex?: number;
  banner?: ReactNode;
  questions?: (api: { active: boolean; reread: () => void }) => ReactNode;
  onBegin?: () => void;
  onSlide?: (index: number, begun: boolean) => void;
  fill?: boolean;
  frame?: { title: string; place: { index: number; total: number } | null };
  edges?: { before?: ConceptLink | null; after?: ConceptLink | null };
  intro?: ReactNode;
  onClose?: () => void;
  active?: boolean;
  jump?: { index: number } | null;
  onBack?: () => void;
}) {
  const [pos, setPos] = useState<Position>(() => startAt(slides, startIndex));
  // Set on the first move or full screen, so Start never comes back (even after leaving full screen).
  const [begun, setBegun] = useState(false);
  // Covering the page, where the browser has no full screen (iPhone). On a lesson page the
  // player holds it (lessonHost), with full screen, so both survive the next lesson loading.
  const host = useContext(LessonHostContext);
  const [ownCovering, setOwnCovering] = useState(false);
  const covering = host ? host.covering : ownCovering;
  const setCovering = host ? host.setCovering : setOwnCovering;
  const slide = slides[pos.index];

  const stageRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const isFullscreen = useSyncExternalStore(
    subscribeFullscreen,
    () => document.fullscreenElement !== null,
    () => false,
  );

  const next = forward(slides, pos);
  const prev = backward(slides, pos);
  const canGoOn = next.index !== pos.index || next.shown !== pos.shown;
  const canGoBack = !!onBack || prev.index !== pos.index || prev.shown !== pos.shown;
  const isFilled = fill || isFullscreen || covering;
  const showStart = offersStart(pos, { isFilled, begun });
  const slots = footerSlots({ canGoBack, canGoOn, filled: isFilled, edges });
  // Filled through the player: the player's element fills the screen and the stage fills it.
  const hosted = host !== null && (isFullscreen || covering);
  // Covering the page or played in V: the stage meets the screen's edges, so it keeps clear of the notch and home bar.
  const edgeToEdge = covering || fill;
  const framed = isFilled && frame;

  function go(to: (p: Position) => Position) {
    setBegun(true);
    setPos(to);
  }
  const onBackRef = useRef(onBack);
  useEffect(() => {
    onBackRef.current = onBack;
  }, [onBack]);
  const goBack = useCallback(() => {
    if (onBackRef.current) return onBackRef.current();
    setBegun(true);
    setPos((p) => backward(slides, p));
  }, [slides]);

  useEffect(() => {
    if (!jump) return;
    setBegun(true);
    setPos(startAt(slides, jump.index));
  }, [jump, slides]);

  // A signed-in student's progress arrives after the (cached) page: one who has answered before
  // starts at the questions, unless they have already begun moving through the slides.
  const begunRef = useRef(false);
  begunRef.current = begun;
  useEffect(() => {
    if (!begunRef.current) setPos(startAt(slides, startIndex));
  }, [slides, startIndex]);

  const onBeginRef = useRef(onBegin);
  onBeginRef.current = onBegin;
  useEffect(() => {
    if (begun) onBeginRef.current?.();
  }, [begun]);

  const onSlideRef = useRef(onSlide);
  useEffect(() => {
    onSlideRef.current = onSlide;
  }, [onSlide]);
  useEffect(() => {
    onSlideRef.current?.(pos.index, begunRef.current);
  }, [pos.index]);

  // Move focus to a new slide's heading so screen readers announce it (a new point announces itself).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [pos.index]);

  // A new point can land below the fold (on phones the figure sits under the points): scroll so the
  // newest point shows, with the figure under it when both fit.
  useEffect(() => {
    const scroller = scrollRef.current;
    const point = scroller?.querySelector<HTMLElement>("ul[aria-live] > li:last-child");
    if (!scroller || !point || pos.shown < 2) return;
    const top = (el: HTMLElement) => el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
    const pointTop = top(point);
    let bottom = pointTop + point.offsetHeight;
    const figure = scroller.querySelector<HTMLElement>("[data-slide-figure]");
    if (figure && top(figure) > pointTop) {
      const figureBottom = top(figure) + figure.offsetHeight;
      if (figureBottom - pointTop <= scroller.clientHeight - 32) bottom = figureBottom;
    }
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (bottom + 16 > scroller.scrollTop + scroller.clientHeight) scroller.scrollTo({ top: bottom + 16 - scroller.clientHeight, behavior });
    else if (pointTop - 16 < scroller.scrollTop) scroller.scrollTo({ top: pointTop - 16, behavior });
  }, [pos.index, pos.shown]);

  useEffect(() => {
    if (!active) return;
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof Element && e.target.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        setBegun(true);
        setPos((p) => forward(slides, p));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goBack();
      } else if (e.key === "Escape") {
        setCovering(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slides, setCovering, active, goBack]);

  // The page behind a covering stage must not scroll under the learner's swipes.
  useEffect(() => {
    if (!covering) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
    };
  }, [covering]);

  function toggleFill() {
    setBegun(true);
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (covering) setCovering(false);
    // A refusal (the browser or the learner) just leaves the slides where they are.
    else if (fillWith(document.fullscreenEnabled) === "fullscreen") (host?.ref.current ?? stageRef.current)?.requestFullscreen().catch(() => {});
    else setCovering(true);
  }

  const nextLabel = showStart ? "Start" : next.index !== pos.index && slides[next.index].kind === "questions" ? "Try a question" : "Next";

  return (
    <section
      ref={stageRef}
      // Not the hidden attribute: the classes below set display and would win over it.
      style={active ? undefined : { display: "none" }}
      aria-roledescription="carousel"
      aria-label={label}
      // On the page, under 640 px the site's bottom tab bar covers the screen's last ~57 px, so the
      // stage ends above it and Start, Previous and Next stay in view (2026-12-24).
      className={
        fill || hosted
          ? "flex min-h-0 flex-1 flex-col overflow-hidden bg-card"
          : covering
          ? "fixed inset-0 z-[60] flex h-[100dvh] w-full flex-col overflow-hidden bg-card"
          : "flex h-[calc(100dvh-20rem)] min-h-[26rem] flex-col sm:h-[calc(100dvh-13rem)] overflow-hidden rounded-2xl border bg-card md:h-[min(calc(100dvh-14rem),48rem)]"
      }
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") swipeStart.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={(e) => {
        const start = swipeStart.current;
        swipeStart.current = null;
        if (!start) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (Math.abs(dx) > SWIPE_MIN_PX && Math.abs(dx) > 1.5 * Math.abs(dy)) {
          if (dx < 0) go((p) => forward(slides, p));
          else goBack();
        }
      }}
    >
      {banner}
{framed ? (
        <LessonFrameHeader
          title={frame.title}
          line={onBack ? "Questions" : placeLine(frame.place, pos.index, slides.length)}
          edgeToEdge={edgeToEdge}
          closes={!!onClose}
          onLeave={onClose ?? toggleFill}
        >
          {/* The progress, as a strip on the header's edge: no row of its own. */}
          <div className="absolute inset-x-0 -bottom-px flex h-[3px] gap-px" aria-hidden="true">
            {slides.map((s, i) => (
              <span key={s.id} className={`flex-1 transition-colors duration-300 motion-reduce:transition-none ${i <= pos.index ? "bg-brand" : "bg-transparent"}`} />
            ))}
          </div>
        </LessonFrameHeader>
      ) : (
      <header className={`flex items-center gap-4 border-b px-5 py-3 ${covering ? "pt-[max(0.75rem,env(safe-area-inset-top))]" : ""}`}>
        <p className="text-sm font-medium tabular-nums text-muted-foreground">
          {onBack ? "Questions" : `${pos.index + 1} / ${slides.length}`}
        </p>
        {/* One segment per slide; the questions slide is the last. */}
        <div className="flex flex-1 gap-1" aria-hidden="true">
          {!onBack && slides.map((s, i) => (
            <span
              key={s.id}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none ${i <= pos.index ? "bg-brand" : "bg-muted"}`}
            />
          ))}
        </div>
        {!fill && (
        <button
          type="button"
          onClick={toggleFill}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={isFilled ? "Exit full screen" : "Full screen"}
        >
          {isFilled ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          <span className="hidden sm:inline">{isFilled ? "Exit full screen" : "Full screen"}</span>
        </button>
        )}
      </header>
      )}

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-5 py-7 md:px-14 md:py-12">
        {intro && pos.index === 0 && <div className="mx-auto mb-5 max-w-3xl">{intro}</div>}
        <div
          key={slide.id}
          aria-roledescription="slide"
          aria-label={`${pos.index + 1} of ${slides.length}: ${slide.title}`}
          className="mx-auto max-w-3xl font-serif leading-relaxed motion-safe:animate-learn-slide-in md:text-xl"
        >
          <h2 ref={headingRef} tabIndex={-1} className="font-sans text-2xl font-semibold tracking-tight outline-none md:text-3xl">
            <RenderedInlineNodes nodes={slide.heading} />
          </h2>
          <div className="mt-5">
            <SlideBody slide={slide} shown={pos.shown} />
          </div>
        </div>
        {questions?.({ active: slide.kind === "questions", reread: () => go(() => startAt(slides, 0)) })}
      </div>

      <footer
        className={`flex items-center justify-between gap-3 border-t bg-muted/40 px-5 py-3 ${edgeToEdge ? "pb-[max(0.75rem,env(safe-area-inset-bottom))]" : ""}`}
      >
        {slots.left.kind === "concept" ? (
          <ConceptButton slot={slots.left} back />
        ) : (
          <Button type="button" variant="outline" onClick={goBack} disabled={!canGoBack}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {onBack ? "Back to the video" : "Previous"}
          </Button>
        )}
        {slots.right.kind === "next" && (
          <Button type="button" variant="brand" onClick={showStart ? toggleFill : () => go(() => next)}>
            {nextLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
        {slots.right.kind === "concept" && <ConceptButton slot={slots.right} />}
      </footer>
    </section>
  );
}

/** A neighbouring concept in a footer slot: an outline button that names it, shortened to fit. */
function ConceptButton({ slot, back = false }: { slot: Extract<FooterSlot, { kind: "concept" }>; back?: boolean }) {
  return (
    <Button asChild variant="outline" className="min-w-0 max-w-[48%]">
      <Link href={slot.link.href} aria-label={`${back ? "Previous" : "Next"} concept: ${slot.link.label}`}>
        {back && <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />}
        <span className="truncate">{slot.link.label}</span>
        {!back && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
      </Link>
    </Button>
  );
}
