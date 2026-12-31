"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, List, Maximize2, Minimize2, Minus, Plus, Presentation, SkipForward, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import ControlButton from "@/components/present/ControlButton";
import { useBoardControls } from "@/components/present/useBoardControls";
import { cn } from "@/lib/utils";
import { back, flattenSession, forward, forwardLabel, goTo, homeworkStart, startPosition } from "@/lib/lessons/session";
import { slideName } from "@/lib/lessons/slideName";
import { STAGE_LABEL, type LessonSession } from "@/lib/lessons/types";
import LessonSlide, { type LessonQuestion } from "./LessonSlide";

type Props = { session: LessonSession; questions: LessonQuestion[]; supabaseUrl: string };

/** "Start class" and the full-screen deck it opens. */
export default function StartClass(props: Props) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="brand" size="lg">
          <Presentation className="h-4 w-4" aria-hidden />
          Start class
        </Button>
      </DialogTrigger>
      <DialogContent
        hideCloseButton
        aria-describedby={undefined}
        // Focus the deck, not its first button, whose ring would sit on the board all class.
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (e.currentTarget as HTMLElement).focus();
        }}
        className="left-0 top-0 h-[100dvh] w-screen max-w-none translate-x-0 translate-y-0 gap-0 rounded-none border-0 p-0 focus:outline-none sm:rounded-none"
      >
        <LessonDeck {...props} />
      </DialogContent>
    </Dialog>
  );
}

/**
 * The class on the board. One forward control does everything: it opens the
 * next part of the slide, then moves on. Arrow keys, Space and a slide remote
 * (Page Up / Page Down) do the same. The space under a slide is left empty for
 * the board's pen, as on the question projector.
 */
function LessonDeck({ session, questions, supabaseUrl }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const { sizePx, resize, isFullscreen, toggleFullscreen } = useBoardControls(rootRef);
  const slides = useMemo(() => flattenSession(session), [session]);
  const byId = useMemo(() => new Map(questions.map((q) => [q.questionId, q])), [questions]);
  const [at, setAt] = useState(startPosition);
  const [listOpen, setListOpen] = useState(false);

  const { slide, stage } = slides[at.index];
  const label = forwardLabel(slides, at);
  const last = label === "End of class";

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const onControl = (e.target as HTMLElement | null)?.closest("button, a");
      if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !onControl)) {
        e.preventDefault();
        setAt((p) => forward(slides, p));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setAt((p) => back(slides, p));
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [slides]);

  // A new slide starts at its top; a newly opened part is brought into view.
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = at.shown === 0 ? 0 : body.scrollHeight;
  }, [at]);

  return (
    <div ref={rootRef} className="flex h-full w-full flex-col overflow-hidden bg-card">
      <DialogTitle className="sr-only">{`Class: ${session.title}`}</DialogTitle>

      <div className="flex shrink-0 items-center gap-1 border-b px-3 py-2 sm:gap-2 sm:px-4">
        <ControlButton onClick={() => setListOpen((v) => !v)} label={listOpen ? "Hide the slide list" : "Show the slide list"}>
          <List className="h-5 w-5" aria-hidden />
        </ControlButton>
        <p className="min-w-0 flex-1 truncate text-sm">
          <span className="font-semibold">{STAGE_LABEL[stage.id]}</span>
          <span className="text-muted-foreground"> · about {stage.minutes} min</span>
        </p>
        <span className="shrink-0 whitespace-nowrap px-1 font-mono text-xs text-muted-foreground">
          {at.index + 1} / {slides.length}
        </span>
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <ControlButton onClick={() => resize(-1)} label="Decrease text size">
            <Minus className="h-4 w-4" aria-hidden />
          </ControlButton>
          <span className="select-none text-sm font-semibold text-muted-foreground" aria-hidden>
            A
          </span>
          <ControlButton onClick={() => resize(1)} label="Increase text size">
            <Plus className="h-4 w-4" aria-hidden />
          </ControlButton>
          <ControlButton onClick={toggleFullscreen} label={isFullscreen ? "Exit full screen" : "Full screen"}>
            {isFullscreen ? <Minimize2 className="h-4 w-4" aria-hidden /> : <Maximize2 className="h-4 w-4" aria-hidden />}
          </ControlButton>
        </div>
        <DialogClose
          aria-label="End class"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <X className="h-5 w-5" aria-hidden />
        </DialogClose>
      </div>

      <div className="flex min-h-0 flex-1">
        {listOpen && (
          <nav aria-label="Slides" className="w-72 max-w-[80vw] shrink-0 overflow-y-auto border-r bg-background px-2 py-3">
            {session.stages.map((s) => (
              <div key={s.id} className="mb-3">
                <p className="px-2 pb-1 text-xs font-semibold text-muted-foreground">
                  {STAGE_LABEL[s.id]} · {s.minutes} min
                </p>
                {slides.map((f, i) =>
                  f.stage.id !== s.id ? null : (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setAt(goTo(slides, i));
                        setListOpen(false);
                      }}
                      aria-current={i === at.index ? "true" : undefined}
                      className={cn(
                        "flex w-full gap-2 rounded-md px-2 py-2 text-left text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        i === at.index && "bg-brand/10 font-semibold text-brand-accent"
                      )}
                    >
                      <span className="w-6 shrink-0 text-right font-mono text-xs leading-5 text-muted-foreground">{i + 1}</span>
                      <span className="min-w-0">{slideName(f.slide, byId.get("questionId" in f.slide ? f.slide.questionId : "")?.past ?? null)}</span>
                    </button>
                  )
                )}
              </div>
            ))}
          </nav>
        )}
        <div
          ref={bodyRef}
          className="min-w-0 flex-1 overflow-y-auto px-5 py-5 font-serif text-lg leading-relaxed sm:px-10 sm:py-8 sm:text-[length:var(--deck-size)]"
          style={{ "--deck-size": `${sizePx}px` } as CSSProperties}
        >
          <LessonSlide slide={slide} shown={at.shown} questions={byId} homeworkFrom={homeworkStart(slides, at.index)} supabaseUrl={supabaseUrl} />
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-2 border-t px-3 py-2 sm:px-4">
        <ControlButton
          onClick={() => setAt((p) => back(slides, p))}
          disabled={at.index === 0 && at.shown === 0}
          label="Back"
          large
        >
          <ChevronLeft className="h-6 w-6" aria-hidden />
        </ControlButton>
        <div className="flex items-center gap-2">
          {label !== "Next slide" && !last && at.index < slides.length - 1 && (
            <ControlButton onClick={() => setAt(goTo(slides, at.index + 1))} label="Skip to the next slide" large>
              <SkipForward className="h-5 w-5" aria-hidden />
            </ControlButton>
          )}
          <Button variant="brand" size="lg" className="min-w-44" disabled={last} onClick={() => setAt((p) => forward(slides, p))}>
            {label}
            {!last && <ChevronRight className="h-4 w-4" aria-hidden />}
          </Button>
        </div>
      </div>
    </div>
  );
}
