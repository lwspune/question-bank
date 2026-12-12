"use client";

import { useId, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Check, ChevronRight, ListChecks, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import BlockText from "@/components/math/BlockText";
import { FigureFrame } from "@/components/learn/FigureFrame";
import { FigureView } from "@/components/learn/FigureView";
import { RenderedInlineNodes, RenderedRichText } from "@/components/learn/RenderedRichText";
import { SolutionPanel } from "@/components/learn/SolutionReveal";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { levelLabel, type DiagnoseSource, type TrailStep, type VerdictView } from "@/lib/diagnose/run";
import type { ProbeFeedback, RunView } from "@/lib/diagnose/service";
import { displayOrder } from "@/lib/learn/engine/optionOrder";
import type { LessonTarget } from "@/lib/learn/links";
import { cn } from "@/lib/utils";

// The lesson, full screen, the way V opens it; loaded on the tap.
const LearnLessonOverlay = dynamic(() => import("@/components/learn/LearnLessonOverlay"), { ssr: false });

/**
 * "Find what's missing" under a wrong answer (knowledge-graph pilot, 2026-12-12): up to three
 * short Learn questions on the basics the missed question is built on, then the most basic
 * one the student is missing, with its lesson; or that their basics look fine; or that it
 * could not tell. Optional and one tap away: nothing happens until the student asks.
 *
 * The check runs in a focused view (owner, 2026-12-12): full screen on a phone, a box in the
 * middle on a laptop, with the missed question folded at the top and each question's class.
 * The verdict shows the trail that led to it, in soft words ("needs a look", never "missed").
 * Its lesson opens full screen over the page, as in V; Close returns to the review, where one
 * line keeps the result under the question.
 *
 * Every answer is graded on the server (/api/diagnose/answer): the questions arrive without
 * their keys. Probe answers do not count towards Learn progress (owner, "keep separate").
 */

const ACTION =
  "inline-flex items-center gap-1.5 rounded-lg border bg-card px-3 py-1.5 text-sm font-semibold text-brand-accent transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60";
const PRIMARY =
  "inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";
const SECONDARY =
  "inline-flex w-full items-center justify-center gap-1.5 rounded-lg border bg-card px-4 py-2.5 text-sm font-semibold text-brand-accent transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const ok = "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40";
const bad = "border-red-600 bg-red-50 dark:bg-red-950/40";

/** One bar per short question: the run's budget (PROBE_BUDGET in lib/diagnose/session). */
const BARS = 3;

type Reply<T> = { ok?: boolean; data?: T; error?: string };

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = (await res.json().catch(() => ({}))) as Reply<T>;
  if (!res.ok || !j.ok || j.data === undefined) throw new Error(j.error ?? "Something went wrong.");
  return j.data;
}

/** Best effort: the readout's "did it lead anywhere". Never blocks the lesson. */
function markLessonOpened(runId: string) {
  void fetch("/api/diagnose/lesson", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ runId }),
    keepalive: true,
  }).catch(() => undefined);
}

/** The lesson a verdict sends them to, if any. */
function lessonOfVerdict(v: VerdictView): { title: string; lesson: LessonTarget; level: number | null } | null {
  if (v.kind === "missing") return v;
  if (v.kind === "unsure" && v.suspect) return v.suspect;
  return null;
}

export default function FindWhatsMissing({
  questionId,
  source,
  missedText,
}: {
  questionId: string;
  source: DiagnoseSource;
  /** The stem of the question they missed, folded at the top of the check. */
  missedText?: string;
}) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<RunView | null>(null);
  const [busy, setBusy] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<ProbeFeedback | null>(null);
  // The view after the answer shown: the next question, or the verdict.
  const [next, setNext] = useState<RunView | null>(null);
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [lesson, setLesson] = useState<LessonTarget | null>(null);
  const solutionId = useId();

  async function start() {
    setOpen(true);
    if (view) return; // Closed half way: carry on where they were.
    setBusy(true);
    try {
      setView(await post<RunView>("/api/diagnose/start", { questionId, source }));
    } catch (e) {
      setOpen(false);
      toast.error(e instanceof Error ? e.message : "Could not start the check.");
    } finally {
      setBusy(false);
    }
  }

  async function answer(key: string) {
    if (!view?.probe || picked || busy) return;
    setPicked(key);
    setBusy(true);
    try {
      const out = await post<{ answer: ProbeFeedback | null; view: RunView }>("/api/diagnose/answer", { runId: view.runId, key });
      if (out.answer) {
        setFeedback(out.answer);
        setNext(out.view);
      } else {
        // Already answered (another tab): move on to where the run stands.
        moveTo(out.view);
      }
    } catch (e) {
      setPicked(null);
      toast.error(e instanceof Error ? e.message : "Could not check that answer.");
    } finally {
      setBusy(false);
    }
  }

  function moveTo(v: RunView) {
    setView(v);
    setNext(null);
    setPicked(null);
    setFeedback(null);
    setSolutionOpen(false);
  }

  function openLesson(target: LessonTarget) {
    if (view) markLessonOpened(view.runId);
    setOpen(false);
    setLesson(target);
  }

  const options = useMemo(() => (view?.probe ? displayOrder(view.probe.item.options, view.probe.seed) : []), [view]);
  const verdict = view?.verdict ?? null;

  return (
    <>
      {verdict && !open ? (
        <ResultLine verdict={verdict} onOpenLesson={openLesson} onReopen={() => setOpen(true)} />
      ) : (
        <button type="button" className={ACTION} onClick={() => void start()} disabled={busy}>
          <ListChecks className="h-4 w-4" aria-hidden />
          Find what&apos;s missing
          <span className="font-normal text-muted-foreground">(3 quick questions)</span>
        </button>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          hideCloseButton
          className="flex h-[100dvh] max-w-none flex-col gap-0 p-0 sm:h-auto sm:max-h-[90dvh] sm:max-w-lg sm:rounded-xl"
        >
          <div className="flex items-center justify-between border-b px-4 py-3">
            <DialogTitle className="text-base font-semibold">Find what&apos;s missing</DialogTitle>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-4 w-4" aria-hidden />
              Close
            </button>
          </div>

          {!view ? (
            <div className="flex flex-1 items-center justify-center gap-2 p-8 text-sm text-muted-foreground" role="status">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Finding the basics this question needs...
              <DialogDescription className="sr-only">Up to three short questions on the basics this question needs.</DialogDescription>
            </div>
          ) : verdict ? (
            <VerdictScreen
              verdict={verdict}
              of={BARS}
              onOpenLesson={openLesson}
              onBack={() => setOpen(false)}
            />
          ) : (
            <>
              <Progress done={view.probe!.n - 1 + (feedback ? 1 : 0)} of={view.probe!.of}>
                Question {view.probe!.n} of up to {view.probe!.of} · does not count anywhere
              </Progress>
              <DialogDescription className="sr-only">
                A short question on one of the basics the question you missed is built on. It does not count anywhere.
              </DialogDescription>
              <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
                {missedText && <MissedQuestion text={missedText} />}
                {view.probe!.skill && (
                  <p className="text-xs font-bold uppercase tracking-wide text-brand-accent">
                    {levelLabel(view.probe!.skill.level) ?? "Basics"}{" "}
                    <span className="font-medium normal-case tracking-normal text-muted-foreground">· {view.probe!.skill.title}</span>
                  </p>
                )}
                <div className="font-serif text-[15px] leading-relaxed">
                  <RenderedRichText blocks={view.probe!.item.stem} />
                </div>
                {view.probe!.item.figure && (
                  <FigureFrame>
                    <FigureView figure={view.probe!.item.figure} className="h-auto w-full" />
                  </FigureFrame>
                )}
                <div className="space-y-1.5" role="group" aria-label="Options">
                  {options.map((o) => {
                    const isKey = feedback?.correctKey === o.key;
                    const isWrongPick = feedback && picked === o.key && !feedback.correct;
                    // Tapped, being checked: show the tap took (a check can take a few seconds).
                    const checking = !feedback && picked === o.key;
                    return (
                      <button
                        key={o.key}
                        type="button"
                        disabled={picked !== null}
                        onClick={() => void answer(o.key)}
                        className={`flex w-full items-start gap-2 rounded-lg border bg-background px-3 py-2.5 text-left text-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:hover:bg-background ${isKey ? ok : ""} ${isWrongPick ? bad : ""} ${checking ? "border-brand" : ""}`}
                      >
                        <span className="font-semibold">({o.label})</span>
                        <span className="min-w-0 flex-1 font-serif">
                          <RenderedInlineNodes nodes={o.text} />
                        </span>
                        {isKey && <Check className="ml-auto h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-label="Correct answer" />}
                        {isWrongPick && <X className="ml-auto h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-label="Your answer" />}
                        {checking && <Loader2 className="ml-auto h-4 w-4 shrink-0 animate-spin text-brand-accent" aria-label="Checking your answer" />}
                      </button>
                    );
                  })}
                </div>
                {feedback && (
                  <div className="space-y-2" role="status">
                    <p className={feedback.correct ? "font-semibold text-emerald-700 dark:text-emerald-400" : "font-semibold text-red-700 dark:text-red-400"}>
                      {feedback.correct ? "Right." : `Not quite. The answer is (${options.find((o) => o.key === feedback.correctKey)?.label ?? feedback.correctKey}).`}
                    </p>
                    {!feedback.correct && feedback.remediation && <RenderedRichText blocks={feedback.remediation} className="text-sm" />}
                    {solutionOpen && <SolutionPanel solution={feedback.solution} panelId={solutionId} />}
                  </div>
                )}
              </div>
              {feedback && next && (
                <div className="space-y-2 border-t px-4 py-3">
                  <button type="button" className={PRIMARY} onClick={() => moveTo(next)}>
                    {next.verdict ? "See what we found" : "Next question"}
                  </button>
                  <button
                    type="button"
                    className="block w-full text-center text-sm font-medium text-brand-accent underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-expanded={solutionOpen}
                    aria-controls={solutionId}
                    onClick={() => setSolutionOpen((s) => !s)}
                  >
                    {solutionOpen ? "Hide the working" : "See the working"}
                  </button>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>

      {lesson && <LearnLessonOverlay target={lesson} onClose={() => setLesson(null)} />}
    </>
  );
}

function Progress({ done, of, children }: { done: number; of: number; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1.5 px-4 pt-3 text-xs text-muted-foreground">
      {Array.from({ length: of }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className={cn("h-1 w-7 rounded-full", i < done ? "bg-brand" : i === done ? "bg-brand/50" : "bg-muted")}
        />
      ))}
      <span className="ml-1.5">{children}</span>
    </div>
  );
}

function MissedQuestion({ text }: { text: string }) {
  return (
    <details className="group rounded-lg border bg-muted/40 px-3 py-2">
      <summary className="flex cursor-pointer list-none items-center gap-1.5 text-xs font-medium text-muted-foreground [&::-webkit-details-marker]:hidden">
        <ChevronRight className="h-3.5 w-3.5 transition-transform group-open:rotate-90" aria-hidden />
        The question you missed
      </summary>
      <div className="mt-2 font-serif text-sm">
        <BlockText text={text} />
      </div>
    </details>
  );
}

function VerdictScreen({
  verdict,
  of,
  onOpenLesson,
  onBack,
}: {
  verdict: VerdictView;
  of: number;
  onOpenLesson: (t: LessonTarget) => void;
  onBack: () => void;
}) {
  const lesson = lessonOfVerdict(verdict);
  const level = lesson ? levelLabel(lesson.level) : null;
  return (
    <>
      <Progress done={of} of={of}>
        Done
      </Progress>
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm" role="status">
        {verdict.kind === "missing" && (
          <>
            {level && <span className="inline-block rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-semibold text-brand-accent">{level}</span>}
            <p className="text-lg font-semibold leading-snug">Start here: {verdict.title}</p>
            <DialogDescription className="text-muted-foreground">
              {verdict.below
                ? "The question you missed is built on this, and the short question on it went wrong too."
                : `You missed ${verdict.misses} short questions on it, so it is worth a fresh look.`}{" "}
              A few minutes on its lesson, then try the question again.
            </DialogDescription>
            {verdict.trail.length > 0 && <Trail steps={verdict.trail} />}
          </>
        )}
        {verdict.kind === "basics-ok" && (
          <>
            <p className="text-lg font-semibold leading-snug">Your basics look fine.</p>
            <DialogDescription className="text-muted-foreground">
              You got the short questions right, so the slip was most likely in this question&apos;s own step. Go through its solution once more.
            </DialogDescription>
          </>
        )}
        {verdict.kind === "unsure" && (
          <>
            <p className="text-lg font-semibold leading-snug">We could not pin it down this time.</p>
            <DialogDescription className="text-muted-foreground">
              {verdict.suspect
                ? `Your answers were mixed. If you want one place to start: ${verdict.suspect.title}.`
                : "Your answers were mixed. Go through this question's solution, and try a few more from the chapter."}
            </DialogDescription>
          </>
        )}
      </div>
      <div className="space-y-2 border-t px-4 py-3">
        {lesson && (
          <button type="button" className={PRIMARY} onClick={() => onOpenLesson(lesson.lesson)}>
            Open the lesson
          </button>
        )}
        <button type="button" className={SECONDARY} onClick={onBack}>
          Back to my review
        </button>
      </div>
    </>
  );
}

/** From the question they missed down to the basic to start with. Soft words, no red. */
function Trail({ steps }: { steps: readonly TrailStep[] }) {
  return (
    <div className="rounded-lg border">
      <p className="border-b px-3 py-2 text-xs font-semibold text-muted-foreground">How we got here</p>
      <ol className="divide-y">
        <li className="flex items-center gap-3 px-3 py-2">
          <span className="w-16 shrink-0 text-xs font-semibold text-muted-foreground">Exam</span>
          <span className="min-w-0 flex-1">The question you missed</span>
        </li>
        {steps.map((s, i) => (
          <li key={i} className={cn("flex items-center gap-3 px-3 py-2", s.root && "bg-amber-50 dark:bg-amber-950/40")}>
            <span className="w-16 shrink-0 text-xs font-semibold text-muted-foreground">{levelLabel(s.level) ?? "Basics"}</span>
            <span className={cn("min-w-0 flex-1", s.root && "font-semibold")}>{s.title}</span>
            {s.status === "fine" ? (
              <span className="inline-flex shrink-0 items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400">
                <Check className="h-3.5 w-3.5" aria-hidden />
                looks fine
              </span>
            ) : (
              <span className="shrink-0 text-xs font-medium text-amber-800 dark:text-amber-300">{s.root ? "start here" : "needs a look"}</span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** What stays under the question once the check is closed. */
function ResultLine({
  verdict,
  onOpenLesson,
  onReopen,
}: {
  verdict: VerdictView;
  onOpenLesson: (t: LessonTarget) => void;
  onReopen: () => void;
}) {
  const lesson = lessonOfVerdict(verdict);
  const level = lesson ? levelLabel(lesson.level) : null;
  const text =
    verdict.kind === "missing" ? (
      <>
        Start here: <b className="font-semibold">{verdict.title}</b>
        {level && ` (${level})`}
      </>
    ) : verdict.kind === "basics-ok" ? (
      "Your basics look fine."
    ) : verdict.suspect ? (
      <>
        One place to start: <b className="font-semibold">{verdict.suspect.title}</b>
      </>
    ) : (
      "We could not pin it down this time."
    );
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border px-3 py-2 text-sm",
        verdict.kind === "missing" ? "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40" : "bg-card",
      )}
      role="status"
    >
      <span className="min-w-0 flex-1">{text}</span>
      {lesson ? (
        <button
          type="button"
          onClick={() => onOpenLesson(lesson.lesson)}
          className="font-semibold text-brand-accent underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Open the lesson
        </button>
      ) : (
        <button
          type="button"
          onClick={onReopen}
          className="font-semibold text-brand-accent underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          See what we found
        </button>
      )}
    </div>
  );
}
