"use client";

/**
 * The full screen a lesson fills (2027-01-01, owner: "stitched" to V, as a Learn
 * lesson is): no site header, tabs or round buttons. One slim bar with Close on
 * top, one column, and "Stuck? Ask V anything" at the bottom with the way on
 * above it. A doubt opens V's own window: over the lesson on a phone, docked
 * at its right from lg up (globals.css `.study-frame`).
 */
import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { SendHorizontal, X } from "lucide-react";
import { toast } from "sonner";
import { askVText } from "@/lib/chat/askVEvent";
import { cameFromV } from "@/lib/study/fromV";
import type { LessonRef } from "@/lib/study/forV";
import { setLessonPlace } from "@/lib/study/place";
import { cn } from "@/lib/utils";

type Frame = { chapter: string; slot: HTMLElement | null };
const FrameContext = createContext<Frame>({ chapter: "", slot: null });

/** Where the lesson's way on is drawn, for a part that draws its own (DrillRunner). */
export const useBar = () => useContext(FrameContext).slot;

/** The way on to the next question or part, at the bottom of the screen. */
export function Forward({ children }: { children: ReactNode }) {
  const slot = useBar();
  return slot ? createPortal(children, slot) : null;
}

/** Tells V's window what is on screen (lib/study/place); `key` null says nothing. */
export function usePlace(key: string | null, line: string | null, lesson: LessonRef) {
  const { chapter } = useContext(FrameContext);
  const ref = JSON.stringify(lesson);
  useEffect(() => {
    if (key === null) return;
    return setLessonPlace({ key, chapter, line, lesson: JSON.parse(ref) as LessonRef });
  }, [key, chapter, line, ref]);
}

/** Back to V's chat on the page it was opened from, else Home. `full` reads Home again with the lesson's answers. */
export function LeaveLink({ kept = false, full = false, className, children }: { kept?: boolean; full?: boolean; className?: string; children: ReactNode }) {
  const router = useRouter();
  const leave = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const from = cameFromV();
    if (full && !from) return;
    e.preventDefault();
    if (kept) toast("Your place in this lesson is kept.");
    router.push(from ?? "/me");
  };
  return (
    <a href="/me" onClick={leave} className={className}>
      {children}
    </a>
  );
}

export default function StudyFrame({
  title = "Study with V",
  sub,
  subLive = false,
  below,
  chapter = "",
  ask = false,
  kept = false,
  children,
}: {
  title?: string;
  sub: ReactNode;
  /** The line under the title changes while the student works (the minutes left). */
  subLive?: boolean;
  /** Under the title, inside the bar: the four parts. */
  below?: ReactNode;
  /** The chapter a doubt is about; with `ask`. */
  chapter?: string;
  ask?: boolean;
  /** A lesson is open, so Close says its place is kept. */
  kept?: boolean;
  children: ReactNode;
}) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const top = useRef<HTMLDivElement>(null);
  // A new screen starts at its top, for the eye and for a screen reader.
  useEffect(() => {
    window.scrollTo({ top: 0 });
    top.current?.focus({ preventScroll: true });
  }, []);
  return (
    <FrameContext.Provider value={{ chapter, slot }}>
      <div className="study-frame flex min-h-dvh flex-col">
        <header className="sticky top-0 z-20 border-b bg-background pt-[env(safe-area-inset-top)]">
          <div ref={top} id="study-top" tabIndex={-1} className="mx-auto max-w-2xl px-4 py-2.5 outline-none sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h1 className="truncate text-base font-semibold leading-tight sm:text-lg">{title}</h1>
                <p className="truncate text-sm text-muted-foreground" aria-live={subLive ? "polite" : undefined}>
                  {sub}
                </p>
              </div>
              <LeaveLink
                kept={kept}
                className="-mr-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" aria-hidden />
                Close
              </LeaveLink>
            </div>
            {below}
          </div>
        </header>
        <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-8 pt-5 sm:px-6">{children}</main>
        {ask && (
          <div className="study-foot sticky bottom-0 z-20 border-t bg-background pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5">
            <div className="mx-auto flex max-w-2xl flex-col gap-2 px-4 sm:flex-row-reverse sm:items-center sm:px-6">
              <div ref={setSlot} className="study-next flex flex-col empty:hidden" />
              <AskBox />
            </div>
          </div>
        )}
      </div>
    </FrameContext.Provider>
  );
}

/** A doubt during the lesson: it opens V with it, and counts as any message to V does. */
function AskBox() {
  const [text, setText] = useState("");
  const send = (e: FormEvent) => {
    e.preventDefault();
    const message = text.trim();
    if (!message) return;
    askVText(message, { typed: true });
    setText("");
  };
  return (
    <form onSubmit={send} className="study-ask flex min-w-0 flex-1 items-center gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={300}
        autoComplete="off"
        aria-label="Stuck? Ask V anything"
        placeholder="Stuck? Ask V anything"
        className="h-11 min-w-0 flex-1 rounded-full border border-input bg-card px-4 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <button
        type="submit"
        disabled={!text.trim()}
        aria-label="Ask V"
        className={cn(
          "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border bg-card text-brand-accent transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-60",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        )}
      >
        <SendHorizontal className="h-5 w-5" aria-hidden />
      </button>
    </form>
  );
}
