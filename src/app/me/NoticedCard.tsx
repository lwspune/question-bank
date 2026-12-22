"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { CheckCircle2, Eye, Sparkles, TrendingUp } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import BlockText from "@/components/math/BlockText";
import { sendActivity, sendActivityOnce } from "@/lib/activity/clientBeacon";
import { NOTICED_FIXED_DAYS, NOTICED_SLIP_DAYS, noticedDay, type NoticedLine } from "@/lib/me/noticed";

/**
 * /me "What V noticed about you" (2026-12-22, migration 0367, lib/me/noticed).
 *
 * At most three lines, each one provable from the student's own answers: a
 * slip V named in their working and they have not fixed yet, the same slip
 * marked Fixed for a week, and Getting better when they fixed 2+ past
 * mistakes in one chapter. Every line has Why?, which shows the proof
 * (metacognition: what V tracks is shown to the student in plain words).
 *
 * Forget this hides the line at once and offers Undo; the delete is sent
 * only when the toast closes without it (a student cannot write a slip back).
 * Rendered only with lines to show: an empty card is noise.
 */
export default function NoticedCard({ lines: given }: { lines: NoticedLine[] }) {
  const [hidden, setHidden] = useState<ReadonlySet<string>>(new Set());
  const [open, setOpen] = useState<NoticedLine | null>(null);
  // Forgets waiting on their toast, by line key: the question to delete.
  const pending = useRef(new Map<string, string>());
  const lines = given.filter((l) => !hidden.has(l.key));

  useEffect(() => {
    if (given.length > 0) sendActivityOnce("v_noticed:shown", { kind: "surface_viewed", surface: "v_noticed", action: "shown" });
  }, [given.length]);

  // Leaving the page while a toast is up still forgets the slip.
  useEffect(() => {
    const flush = () => {
      for (const q of pending.current.values()) sendForget(q);
      pending.current.clear();
    };
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, []);

  function tap(line: NoticedLine, action: "why" | "try" | "forget" | "undo") {
    const ref = line.kind === "better" ? line.chapterId ?? undefined : line.questionId;
    sendActivity({ kind: "surface_viewed", surface: "v_noticed", action, line: line.kind, ref });
  }

  function forget(line: NoticedLine) {
    if (line.kind === "better") return;
    tap(line, "forget");
    setOpen(null);
    setHidden((h) => new Set(h).add(line.key));
    pending.current.set(line.key, line.questionId);
    const settle = () => {
      const q = pending.current.get(line.key);
      if (!q) return;
      pending.current.delete(line.key);
      sendForget(q, () => {
        setHidden((h) => withoutKey(h, line.key));
        toast.error("Could not forget it. Please try again.");
      });
    };
    toast(`V forgot the ${line.subtopic} note.`, {
      // Long enough to read and reach Undo (sonner's default is 4 s).
      duration: 8000,
      action: {
        label: "Undo",
        onClick: () => {
          pending.current.delete(line.key);
          setHidden((h) => withoutKey(h, line.key));
          tap(line, "undo");
        },
      },
      onAutoClose: settle,
      onDismiss: settle,
    });
  }

  if (lines.length === 0) return null;

  return (
    <section aria-labelledby="noticed-heading" className="rounded-2xl border bg-card p-4 sm:p-5">
      <h2 id="noticed-heading" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
        <Sparkles className="h-4 w-4 text-brand-accent" aria-hidden />
        What V noticed about you
      </h2>
      <p className="mt-0.5 text-xs text-muted-foreground">From your own answers. Tap Why? for the proof.</p>
      <ul className="mt-2 divide-y">
        {lines.map((line) => (
          <li key={line.key} className="py-3">
            <LineText line={line} />
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  tap(line, "why");
                  setOpen(line);
                }}
                aria-label={`Why V thinks this: ${lineLabel(line)}`}
                className={smallButton}
              >
                <Eye className="h-4 w-4" aria-hidden />
                Why?
              </button>
              {line.kind === "slip" && (
                <button type="button" onClick={() => forget(line)} aria-label={`Forget the ${line.subtopic} note`} className={quietButton}>
                  Forget this
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-1 text-xs text-muted-foreground">
        V only says what your answers show. A fixed slip stays here for {NOTICED_FIXED_DAYS} days, then leaves.
      </p>

      <Sheet open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl sm:mx-auto sm:max-w-lg" closeClassName="h-11 w-11 -m-3 flex items-center justify-center">
          {open && <WhySheet line={open} onTry={() => tap(open, "try")} onForget={() => forget(open)} />}
        </SheetContent>
      </Sheet>
    </section>
  );
}

const smallButton =
  "inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const quietButton =
  "inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function withoutKey(set: ReadonlySet<string>, key: string): ReadonlySet<string> {
  const next = new Set(set);
  next.delete(key);
  return next;
}

/** DELETE the slip (Forget this). keepalive so a leaving page still sends it. */
function sendForget(questionId: string, onFail?: () => void): void {
  void fetch(`/api/chat/slip?q=${encodeURIComponent(questionId)}`, { method: "DELETE", keepalive: true })
    .then((r) => {
      if (!r.ok) onFail?.();
    })
    .catch(() => onFail?.());
}

function lineLabel(line: NoticedLine): string {
  if (line.kind === "better") return `getting better in ${line.chapter}`;
  return line.kind === "fixed" ? `${line.subtopic} fixed` : `a slip in ${line.subtopic}`;
}

/** The slip as V wrote it ("you used L for the radius"), as a sentence. */
function sentence(slip: string): string {
  const s = slip.trim();
  return /[.!?]$/.test(s) ? s : `${s}.`;
}

function Tag({ children, tone }: { children: React.ReactNode; tone: "watch" | "good" }) {
  return (
    <span
      className={
        tone === "good"
          ? "inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100"
          : "inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900 dark:bg-amber-900/40 dark:text-amber-100"
      }
    >
      {children}
    </span>
  );
}

function LineText({ line }: { line: NoticedLine }) {
  if (line.kind === "better") {
    return (
      <>
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone="good">
            <TrendingUp className="h-3.5 w-3.5" aria-hidden />
            Getting better
          </Tag>
          {line.subject && <span className="text-xs text-muted-foreground">{line.subject}</span>}
        </div>
        <p className="mt-1 text-sm">
          <span className="font-medium">{line.chapter}:</span> you fixed {line.count} past mistakes since {noticedDay(line.since)}.
        </p>
      </>
    );
  }
  if (line.kind === "fixed") {
    return (
      <>
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone="good">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
            Fixed
          </Tag>
          {line.subject && <span className="text-xs text-muted-foreground">{line.subject}</span>}
        </div>
        <p className="mt-1 text-sm">
          <span className="font-medium">{line.subtopic}:</span> on {noticedDay(line.fixedAt)} you got a question in this topic right.
        </p>
      </>
    );
  }
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Tag tone="watch">A slip to watch</Tag>
        {line.subject && <span className="text-xs text-muted-foreground">{line.subject}</span>}
      </div>
      <p className="mt-1 text-sm">
        <span className="font-medium">{line.subtopic}:</span> {sentence(line.slip)}
      </p>
    </>
  );
}

function WhySheet({ line, onTry, onForget }: { line: NoticedLine; onTry: () => void; onForget: () => void }) {
  if (line.kind === "better") {
    return (
      <>
        <SheetHeader className="pr-8 text-left">
          <SheetTitle>Why V thinks this</SheetTitle>
          <SheetDescription>
            {[line.subject, line.chapter].filter(Boolean).join(" · ")}
          </SheetDescription>
        </SheetHeader>
        <p className="mt-4 text-sm">
          Since {noticedDay(line.since)} you got {line.count} questions right that you had got wrong before, all in {line.chapter}.
        </p>
        <ul className="mt-3 space-y-1.5 text-sm">
          {line.items.map((it, i) => (
            <li key={i} className="flex items-baseline justify-between gap-3 rounded-md border px-3 py-2">
              <span className="min-w-0 truncate">{it.subtopic}</span>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{noticedDay(it.at)}</span>
            </li>
          ))}
        </ul>
        {line.count > line.items.length && (
          <p className="mt-2 text-xs text-muted-foreground">And {line.count - line.items.length} more.</p>
        )}
      </>
    );
  }
  return (
    <>
      <SheetHeader className="pr-8 text-left">
        <SheetTitle>Why V thinks this</SheetTitle>
        <SheetDescription>{[line.subject, line.subtopic].filter(Boolean).join(" · ")}</SheetDescription>
      </SheetHeader>
      <p className="mt-4 text-xs font-medium text-muted-foreground">What V saw in your working</p>
      <p className="mt-1 text-sm font-medium">{sentence(line.slip.charAt(0).toUpperCase() + line.slip.slice(1))}</p>
      <div className="mt-4 space-y-4 text-sm">
        <div>
          <p className="text-xs font-medium text-muted-foreground">{noticedDay(line.savedAt)} · the question</p>
          {line.questionText ? (
            <div className="mt-1 rounded-md border p-3 font-serif">
              <BlockText text={line.questionText} />
            </div>
          ) : (
            <p className="mt-1 text-muted-foreground">This question is no longer in the bank.</p>
          )}
        </div>
        {line.working && (
          <div>
            <p className="text-xs font-medium text-muted-foreground">Your working</p>
            <p className="mt-1 whitespace-pre-wrap break-words rounded-md bg-muted p-3">{line.working}</p>
          </div>
        )}
        <p className="text-muted-foreground">
          {line.kind === "fixed"
            ? `On ${noticedDay(line.fixedAt)} you got a ${line.subtopic} question right, so V stopped reminding you.`
            : `This note goes when you get a ${line.subtopic} question right, or after ${NOTICED_SLIP_DAYS} days.`}
        </p>
      </div>
      {line.kind === "slip" && (
        <div className="mt-5 flex flex-wrap gap-2">
          {line.practiseHref && (
            <Link
              href={line.practiseHref}
              prefetch={false}
              onClick={onTry}
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Try one now
            </Link>
          )}
          <button type="button" onClick={onForget} className={quietButton}>
            Forget this
          </button>
        </div>
      )}
    </>
  );
}
