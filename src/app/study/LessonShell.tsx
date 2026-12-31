"use client";

/**
 * The frame of a lesson (lib/study): the chapter, the minutes left, the four
 * parts, Stop for now, and a box to ask V. The part inside is chosen by the
 * server from the student's stored answers; `useLesson().next()` asks it again.
 * Stopping keeps the part mounted, so Carry on now returns to the same screen.
 */
import { createContext, useContext, useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { askVText } from "@/lib/chat/askVEvent";
import { leftLine, type LessonLeft } from "@/lib/study/core";
import { cn } from "@/lib/utils";
import { CHOICES, FILLED, OUTLINED } from "./styles";
import VLine from "./VLine";

const PARTS = ["Check", "Learn", "Practise", "Fix"] as const;

type LessonApi = { /** One more question of this part is answered. */ answered: () => void; next: () => void; loading: boolean };
const LessonContext = createContext<LessonApi>({ answered: () => {}, next: () => {}, loading: false });
export const useLesson = () => useContext(LessonContext);

export default function LessonShell({
  chapter,
  at,
  minutes,
  perItem,
  left,
  children,
}: {
  chapter: string;
  /** 0 Check to 3 Fix. */
  at: number;
  minutes: number;
  /** Minutes one question of this part takes. */
  perItem: number;
  left: LessonLeft;
  children: ReactNode;
}) {
  const router = useRouter();
  const [loading, start] = useTransition();
  const [done, setDone] = useState(0);
  const [stopped, setStopped] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  // A new part starts at its top, for the eye and for a screen reader.
  useEffect(() => {
    window.scrollTo({ top: 0 });
    top.current?.focus({ preventScroll: true });
  }, []);

  const next = () => start(() => router.refresh());
  const now: LessonLeft = {
    ...left,
    checks: at === 0 ? left.checks - done : left.checks,
    practice: at === 2 ? left.practice - done : left.practice,
    fix: at === 3 ? left.fix && done === 0 : left.fix,
  };
  const minutesNow = Math.max(1, Math.round(minutes - done * perItem));
  const finished = now.checks === 0 && !now.learn && now.practice === 0 && !now.fix;

  return (
    <LessonContext.Provider value={{ answered: () => setDone((n) => n + 1), next, loading }}>
      <div ref={top} tabIndex={-1} className="outline-none">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-lg font-semibold leading-tight">{chapter}</h1>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              About {minutesNow} {minutesNow === 1 ? "minute" : "minutes"} left
            </p>
          </div>
          {!stopped && (
            <button type="button" onClick={() => (finished ? next() : setStopped(true))} className={cn(OUTLINED, "shrink-0 px-4")}>
              Stop for now
            </button>
          )}
        </div>
        <ol className="mt-3 flex gap-1.5" aria-label="Parts of this lesson">
          {PARTS.map((p, i) => (
            <li key={p} aria-current={i === at ? "step" : undefined} className="flex-1">
              <span className={cn("block h-1.5 rounded-full", i < at ? "bg-foreground/50" : i === at ? "bg-foreground" : "bg-border")} />
              <span className={cn("mt-1 block text-xs", i === at ? "font-semibold" : "text-muted-foreground")}>
                {p}
                {i < at && <span className="sr-only"> (done)</span>}
              </span>
            </li>
          ))}
        </ol>
      </div>

      {stopped && (
        <div className="mt-5 space-y-4" aria-live="polite">
          <VLine>
            <p>No problem. I have kept your place.</p>
            <p className="text-sm text-muted-foreground">{leftLine(now, minutesNow)}</p>
          </VLine>
          <div className={CHOICES}>
            <button type="button" onClick={() => setStopped(false)} className={FILLED}>
              Carry on now
            </button>
            <Link href="/me" prefetch={false} className={OUTLINED}>
              Later
            </Link>
          </div>
        </div>
      )}

      <div className={cn("mt-5 space-y-4", stopped && "hidden")}>
        {children}
        {loading && (
          <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Opening the next part
          </p>
        )}
        <AskBox />
      </div>
    </LessonContext.Provider>
  );
}

/** A doubt during the lesson: it opens V with it, and counts as any message to V does. */
function AskBox() {
  const [text, setText] = useState("");
  const send = (e: FormEvent) => {
    e.preventDefault();
    const message = text.trim();
    if (!message) return;
    askVText(message);
    setText("");
  };
  return (
    <form onSubmit={send} className="border-t pt-4">
      <label htmlFor="study-ask" className="text-sm text-muted-foreground">
        Stuck? Ask V anything
      </label>
      <div className="mt-1 flex gap-2">
        <input
          id="study-ask"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={300}
          autoComplete="off"
          placeholder="Type your doubt"
          className="h-11 min-w-0 flex-1 rounded-lg border bg-card px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <button type="submit" disabled={!text.trim()} className={cn(OUTLINED, "px-4")}>
          Ask
        </button>
      </div>
    </form>
  );
}
