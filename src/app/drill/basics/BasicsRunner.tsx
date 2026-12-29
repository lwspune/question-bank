"use client";

/**
 * The basics set on screen (lib/basics): the short questions one at a time,
 * then the missed question in the drill's own runner, then what to do next.
 * A pick is marked at once and sent to POST /api/steps/answer (surface
 * "basics"), which grades it again and keeps it; a lost send never holds the
 * student up.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import MathText from "@/components/chat/MathText";
import DrillRunner from "../DrillRunner";
import { behindLine, canStopEarly, stillBehind, summaryLine, type Basic, type BasicResult } from "@/lib/basics/plan";
import { CHECK_SKIP } from "@/lib/chat/checkLine";
import type { ServedQuestion } from "@/lib/drill/service";
import { drillChapterHref } from "@/lib/drill/from";
import { cn } from "@/lib/utils";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const PRIMARY = `inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90 ${FOCUS}`;
const QUIET = `inline-flex min-h-11 w-full items-center justify-center rounded-lg text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground ${FOCUS}`;
const CARD = "space-y-3 rounded-xl border bg-card p-4 sm:p-6";

type Phase = "basics" | "question" | "end";

export default function BasicsRunner({
  chapterId,
  basics,
  notes,
  final,
  waiting,
  supabaseUrl,
  limitCard,
}: {
  chapterId: string;
  basics: Basic[];
  /** Check id -> the notes card that teaches it. */
  notes: Record<string, string | null>;
  /** The missed question; null when today's free questions are used up. */
  final: ServedQuestion | null;
  /** Questions waiting in this chapter, the last one included. */
  waiting: number;
  supabaseUrl: string;
  limitCard: ReactNode;
}) {
  const [picks, setPicks] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("basics");
  const [outcome, setOutcome] = useState<{ correct: boolean; fixed: boolean } | null>(null);
  const shownAt = useRef(0);
  const heading = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // Each new screen: start its clock, and put the reader (and a screen reader) at its top.
  useEffect(() => {
    shownAt.current = Date.now();
    if (moved.current) {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    }
    moved.current = true;
  }, [index, phase]);

  const results: BasicResult[] = picks.map((p, i) => (p === CHECK_SKIP ? "skip" : p === basics[i].right ? "right" : "wrong"));
  const toQuestion = () => setPhase(final ? "question" : "end");

  if (phase === "question" && final) {
    return (
      <div className="mt-3">
        <Bar done={basics.length + 1} total={basics.length + 1} />
        <div ref={heading} tabIndex={-1} className="mt-4 text-sm font-semibold outline-none">
          Now a question you missed
        </div>
        <DrillRunner
          questions={[final]}
          dueTotal={waiting}
          supabaseUrl={supabaseUrl}
          onFinish={(o) => {
            setOutcome(o);
            setPhase("end");
          }}
        />
      </div>
    );
  }

  if (phase === "end") {
    const fixedId = outcome?.fixed && final ? final.id : null;
    const left = waiting - (fixedId ? 1 : 0);
    const goOver = basics.filter((_, i) => results[i] === "wrong");
    return (
      <div className="mt-3 space-y-4">
        <section className={CARD}>
          <div ref={heading} tabIndex={-1} className="outline-none">
            <h2 className="text-xl font-semibold leading-tight">{fixedId ? "1 mistake fixed" : "Basics done"}</h2>
          </div>
          <p>
            {[
              summaryLine(results),
              fixedId
                ? "Then you solved the question you had missed."
                : outcome && !outcome.correct
                  ? "The question you missed stays on your list, so you can try it again."
                  : null,
            ]
              .filter(Boolean)
              .join(" ")}
          </p>
          {goOver.length > 0 && (
            <div className="border-t pt-3">
              <h3 className="text-xs font-semibold">{goOver.length === 1 ? "Go over this one" : "Go over these"}</h3>
              <ul className="divide-y">
                {goOver.map((b) => {
                  const still = stillBehind(b.behind, fixedId);
                  const href = notes[b.checkId];
                  return (
                    <li key={b.checkId} className="space-y-1 py-3 last:pb-0">
                      <div className="text-sm text-muted-foreground">
                        <MathText text={b.question} />
                      </div>
                      <div className="font-medium">
                        <MathText text={b.options[b.right].text} />
                      </div>
                      {still > 0 && (
                        <p className="text-xs text-muted-foreground">
                          Behind {still} of the mistakes still to fix.
                        </p>
                      )}
                      {href && (
                        <Link
                          href={href}
                          prefetch={false}
                          className={`inline-flex min-h-11 items-center text-sm font-medium text-brand-accent underline-offset-4 hover:underline ${FOCUS}`}
                        >
                          Read it in the notes
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {!limitCard && (
            // A full load: the drill builds its set on the server from the answers just given.
            <a href={left > 0 ? drillChapterHref("basics", chapterId) : "/review"} className={PRIMARY}>
              {left > 0 ? (fixedId ? `Fix the other ${left}` : `Fix ${left === 1 ? "it" : `these ${left}`}`) : "Back to your mistakes"}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          )}
        </section>
        {limitCard}
      </div>
    );
  }

  const basic = basics[index];
  const picked = picks[index];
  const answered = picked !== undefined;
  const result = answered ? results[index] : null;
  const stop = canStopEarly(results, basics.length);
  const last = index === basics.length - 1;

  const pick = (p: number) => {
    if (answered) return;
    setPicks((all) => [...all, p]);
    void fetch("/api/steps/answer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        questionId: basic.questionId,
        step: basic.step,
        pick: p,
        seconds: (Date.now() - shownAt.current) / 1000,
        surface: "basics",
      }),
    }).catch(() => {
      // Best effort: a lost pick never gets in the student's way.
    });
  };
  const next = () => (last ? toQuestion() : setIndex(index + 1));

  return (
    <div className="mt-3">
      <Bar done={index + 1} total={basics.length + 1} />
      <section className={cn("mt-4", CARD)}>
        <div ref={heading} tabIndex={-1} className="space-y-3 outline-none">
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">
              Basic {index + 1} of {basics.length}
            </span>{" "}
            · {behindLine(basic.behind.length)}
          </p>
          <div className="font-medium">
            <MathText text={basic.question} />
          </div>
        </div>
        <ul className="space-y-2">
          {basic.options.map((o, k) => {
            const right = answered && k === basic.right;
            const wrong = answered && k === picked && !right;
            return (
              <li key={k}>
                <button
                  type="button"
                  disabled={answered}
                  aria-pressed={k === picked}
                  onClick={() => pick(k)}
                  className={cn(
                    `flex min-h-12 w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${FOCUS}`,
                    !answered && "hover:bg-accent",
                    right && "border-emerald-600/60 bg-emerald-50 dark:border-emerald-400/50 dark:bg-emerald-950/40",
                    wrong && "border-rose-600/60 bg-rose-50 dark:border-rose-400/50 dark:bg-rose-950/40"
                  )}
                >
                  <span className="min-w-0 flex-1">
                    <MathText text={o.text} />
                  </span>
                  {right && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      <Check className="h-4 w-4" aria-hidden />
                      {k === picked ? "Right" : "Answer"}
                    </span>
                  )}
                  {wrong && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
                      <X className="h-4 w-4" aria-hidden />
                      Your pick
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <div aria-live="polite" className="text-sm">
          {result === "wrong" && (
            <div>
              <span className="font-semibold">Not quite. </span>
              {basic.options[picked].why && <MathText text={basic.options[picked].why} />}
            </div>
          )}
          {result === "skip" && <p className="text-muted-foreground">Skipped. The answer is marked above.</p>}
          {result === "right" &&
            (stop ? (
              <p>
                <span className="font-semibold">3 out of 3. You know these basics.</span>
                {final && " Now use them on a question you missed."}
              </p>
            ) : (
              <p className="font-semibold">Right.</p>
            ))}
        </div>
        {!answered ? (
          <button type="button" onClick={() => pick(CHECK_SKIP)} className={QUIET}>
            Skip
          </button>
        ) : (
          <>
            <button type="button" onClick={stop ? toQuestion : next} className={PRIMARY}>
              {stop || last ? (final ? "Go to the question" : "Finish") : "Next"}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
            {stop && (
              <button type="button" onClick={next} className={QUIET}>
                Do the other {basics.length - picks.length} {basics.length - picks.length === 1 ? "basic" : "basics"}
              </button>
            )}
          </>
        )}
      </section>
    </div>
  );
}

/** One segment per question, the missed one last. */
function Bar({ done, total }: { done: number; total: number }) {
  return (
    <div role="progressbar" aria-label="Progress" aria-valuemin={1} aria-valuemax={total} aria-valuenow={done} className="flex gap-1">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={cn("h-1 flex-1 rounded-full", i < done ? "bg-foreground" : "bg-border")} />
      ))}
    </div>
  );
}
