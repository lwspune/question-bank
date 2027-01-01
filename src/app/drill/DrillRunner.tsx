"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowRight, Check, Clock, Loader2, RefreshCw, RotateCcw, X } from "lucide-react";
import BlockText from "@/components/math/BlockText";
import StudyMomentPrompt from "@/components/feedback/StudyMomentPrompt";
import { drillRef } from "@/lib/feedback/studyMoments";
import ReportQuestionDialog from "@/app/browse/ReportQuestionDialog";
import FindWhatsMissing from "@/components/diagnose/FindWhatsMissing";
import SolutionViews from "@/components/visuals/SolutionViews";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { cn } from "@/lib/utils";
import type { AnswerOutcome, ServedQuestion } from "@/lib/drill/service";
import TrapLine from "@/components/reveal/TrapLine";
import { invalidatePulse } from "@/lib/viewer/usePulse";
import { drillVSays, progressLine } from "@/lib/drill/progress";
import { dueCountLine, scopeCopy, type DrillScope as Scope } from "@/lib/drill/scope";
import { drillHref } from "@/lib/drill/from";
import PushOptIn from "@/components/push/PushOptIn";
import RepeatLineView from "@/components/question/RepeatLineView";
import { VaultPointsStatus } from "@/components/billing/useFixPoints";
import { shortOptions } from "@/lib/questions/shortOptions";
import { noteStudyQuestion } from "@/lib/studyTime/clientStore";

// The scope's shape and every line about it live in lib/drill/scope (2026-11-06).
export type DrillScope = Scope | null;

/**
 * The drill runner — ONE QUESTION PER SCREEN, built for a phone first.
 *
 * The audience reads this in a gap between classes, so the shape follows the
 * quiz taker's rather than the bank's: no list to scroll, one decision on
 * screen, options as full-width targets, and the only forward control pinned to
 * the bottom of the viewport where a thumb already is. Widths open up at `sm:`;
 * nothing is hidden on a small screen, it is just laid out for one.
 *
 * FEEDBACK IS IMMEDIATE AND PER QUESTION, which is the whole reason this is not
 * a five-question form with a submit button. The student finds out now, reads
 * the solution now, and carries the correction into the next question instead
 * of into a summary screen. Each answer is graded by the server (the payload
 * here carries no key), so the verdict they see is the verdict recorded.
 *
 * An answer cannot be changed once committed. That is not strictness for its
 * own sake: the point of the drill is retrieval, and a question you can re-pick
 * after seeing the answer measures nothing.
 */
export default function DrillRunner({
  questions,
  dueTotal,
  fresh = 0,
  supabaseUrl,
  scope = null,
  remind = null,
  diagnosable = [],
  onFinish,
  place = null,
  lastLabel = "Finish",
  onAnswered,
  onShow,
  bar,
  pairShort = false,
}: {
  questions: ServedQuestion[];
  dueTotal: number;
  /** How many of the served questions are NEW (the B2 fill), not due. */
  fresh?: number;
  supabaseUrl: string;
  /** Set when this drill is one attempt's mistakes ("Fix these" from a result
   *  page). Changes only the end screen's next step and the pool label. */
  scope?: DrillScope;
  /** The reminder ask for the end screen, when this student has never
   *  answered it (lib/profile/push); null asks nothing. */
  remind?: { vapidKey: string } | null;
  /** Questions a wrong answer can start "Find what's missing" from (lib/diagnose). */
  diagnosable?: readonly string[];
  /** The caller's own ending (/drill/basics, one question): no count, no
   *  "Drill complete" card, and it is not counted as a finished drill. */
  onFinish?: (last: { correct: boolean; fixed: boolean }) => void;
  /** With onFinish: "Question 3 of 5", when these are part of a longer set (Study with V). */
  place?: { done: number; total: number } | null;
  /** The button after the last answer. */
  lastLabel?: string;
  /** Called once per answer the server kept, with the option picked (null on a written question). */
  onAnswered?: (questionId: string, chose: string | null) => void;
  /** Called with each question as it is shown. */
  onShow?: (questionId: string) => void;
  /** The caller's own bar for the forward button (Study with V); null while it mounts. */
  bar?: HTMLElement | null;
  /** Short options two in a row on a wide screen. */
  pairShort?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [verdicts, setVerdicts] = useState<Record<string, AnswerOutcome & { chose: string }>>({});
  // The option tapped and still being graded: marked at once, so the tap is
  // answered on screen before the server is (2026-10-07).
  const [pending, setPending] = useState<string | null>(null);
  const busy = pending !== null;
  const [done, setDone] = useState(false);

  const question = questions[index];
  const answered = question ? verdicts[question.id] : undefined;
  // One question at a time, so the study clock can put the time on its chapter
  // from the moment it is shown.
  const questionId = question?.id;
  useEffect(() => {
    if (!questionId) return;
    noteStudyQuestion(questionId);
    onShow?.(questionId);
  }, [questionId, onShow]);
  const isLast = index === questions.length - 1;
  const correctCount = Object.values(verdicts).filter((v) => v.correct).length;
  const vSays = answered ? drillVSays(answered) : null;

  // A written question's model answer, opened by the student before they mark
  // themselves (2026-10-28). Per question, so going back is not a thing.
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const written = question?.format === "subjective";

  // `label` is the tapped option on an MCQ, or the student's own verdict on a
  // written question ("understood" / "review"), sent as `selfMark`.
  async function choose(label: string) {
    if (!question || answered || busy) return;
    setPending(label);
    try {
      const res = await fetch("/api/drill/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(written ? { questionId: question.id, selfMark: label } : { questionId: question.id, label }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        toast.error(body.error ?? "Couldn't check that answer.");
        return;
      }
      const verdict = (await res.json()) as AnswerOutcome;
      setVerdicts((prev) => ({ ...prev, [question.id]: { ...verdict, chose: label } }));
      // The header badge counts this pool; a recorded answer is one of the two
      // moments it changes, so refresh it now rather than at the next page.
      invalidatePulse();
      onAnswered?.(question.id, written ? null : label);
    } catch {
      toast.error("Couldn't reach the server. Check your connection.");
    } finally {
      setPending(null);
    }
  }

  async function next() {
    if (!isLast) {
      setIndex((i) => i + 1);
      return;
    }
    if (onFinish) {
      onFinish({ correct: answered?.correct ?? false, fixed: answered?.progress === "fixed" });
      return;
    }
    setDone(true);
    // Best-effort: the per-answer rows are already recorded and carry the
    // learning. Losing this one costs a feature-adoption count, not progress.
    try {
      await fetch("/api/drill/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionIds: questions.map((q) => q.id) }),
      });
    } catch {
      /* ignore */
    }
  }

  if (done) {
    return (
      <>
        <Summary
          total={questions.length}
          correct={correctCount}
          remaining={Math.max(0, dueTotal - correctCount)}
          scope={scope}
        />
        {/* Asked here because this is the student who has just used the
            drill: the one most likely to want to hear when it refills. */}
        {remind && (
          <PushOptIn
            vapidKey={remind.vapidKey}
            title="Remind me when these come back"
            body="One notification a day at most, only when mistakes are waiting. Never on a day you already practised."
          />
        )}
        {/* "How was this?" (0314): asked as the drill ends, one prompt a day at most. */}
        <StudyMomentPrompt
          moment="drill"
          item={drillRef(questions.map((q) => q.id))}
          question="How was this drill?"
          className="mt-4"
        />
      </>
    );
  }

  if (!question) return null;

  const forward = (
    <button
      type="button"
      onClick={next}
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 text-base font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto"
    >
      {isLast ? lastLabel : "Next question"}
      <ArrowRight className="h-5 w-5" aria-hidden />
    </button>
  );

  return (
    <div className={bar === undefined ? "pb-24" : undefined}>
      {/* Progress — a count and a bar, not a question palette. Five questions
          do not need navigation, and a palette would invite skipping ahead. */}
      <div className={cn("flex items-center justify-between gap-3 text-sm", onFinish && "hidden")}>
        <span className="font-medium tabular-nums">
          {index + 1} <span className="text-muted-foreground">of {questions.length}</span>
        </span>
        <span className="text-xs text-muted-foreground">
          {dueCountLine(scope, dueTotal)}
          {dueTotal > 0 && fresh > 0 ? " \u00b7 " : ""}
          {fresh > 0 ? `${fresh} new` : ""}
        </span>
      </div>
      <div
        className={cn("mt-2 h-1.5 overflow-hidden rounded-full bg-muted", onFinish && "hidden")}
        role="progressbar"
        aria-valuenow={index + 1}
        aria-valuemin={1}
        aria-valuemax={questions.length}
        aria-label="Drill progress"
      >
        <div
          className="h-full rounded-full bg-brand transition-all duration-300"
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
        />
      </div>

      {place && (
        <p className="text-sm font-medium tabular-nums">
          Question {place.done + index + 1} <span className="text-muted-foreground">of {place.total}</span>
        </p>
      )}

      <article className="mt-5 rounded-2xl border bg-card p-4 sm:p-6">
        <p className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-brand-accent">
          <span>{[question.chapter, question.subtopic].filter(Boolean).join(" · ")}</span>
          {question.isNew && (
            <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-brand-accent">
              New
            </span>
          )}
          {question.check && (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-brand-accent">
              <RefreshCw className="h-3 w-3" aria-hidden />
              Check-back
            </span>
          )}
        </p>
        {question.check && (
          <p className="mt-2 text-sm text-muted-foreground">
            You fixed this {question.check.age} ago. Is it still fixed?
          </p>
        )}

        {question.context && (
          <div className="mt-3 border-l-2 border-muted pl-3 font-serif text-sm italic text-muted-foreground">
            <BlockText text={question.context} />
          </div>
        )}

        <div className="mt-3 font-serif text-[15px] leading-relaxed [&_.katex]:max-w-full">
          <BlockText text={question.text} />
        </div>

        {question.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={publicImageUrl(supabaseUrl, question.imageUrl)}
            alt="Question diagram"
            className="mt-3 max-h-60 w-auto rounded border"
          />
        )}

        {written && (
          <div className="mt-4">
            {!shown[question.id] ? (
              <>
                <p className="text-sm text-muted-foreground">
                  Write your answer on paper first, then check it against the model answer.
                </p>
                <button
                  type="button"
                  onClick={() => setShown((prev) => ({ ...prev, [question.id]: true }))}
                  className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-xl border px-6 text-base font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Show model answer
                </button>
              </>
            ) : (
              <>
                <div className="rounded-xl border bg-muted/40 p-3 font-serif text-sm leading-relaxed motion-safe:animate-fade-in-up [&_.katex]:max-w-full">
                  <p className="mb-1.5 font-sans text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Model answer
                  </p>
                  {question.modelAnswer ? (
                    <BlockText text={question.modelAnswer} solution />
                  ) : (
                    <p className="font-sans text-xs italic text-muted-foreground">Model answer coming soon.</p>
                  )}
                  {question.modelAnswerImageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={publicImageUrl(supabaseUrl, question.modelAnswerImageUrl)}
                      alt="Model answer diagram"
                      className="mt-2 max-h-60 w-auto rounded border"
                    />
                  )}
                </div>
                {!answered && (
                  <div
                    role="group"
                    aria-label="How did your answer compare with the model answer?"
                    className="mt-3 grid grid-cols-2 gap-2"
                  >
                    {(
                      [
                        ["understood", "Understood", Check, "text-emerald-600"],
                        ["review", "Review later", Clock, "text-brand-accent"],
                      ] as const
                    ).map(([mark, text, Icon, tone]) => (
                      <button
                        key={mark}
                        type="button"
                        onClick={() => choose(mark)}
                        disabled={busy}
                        aria-busy={pending === mark || undefined}
                        className={cn(
                          "inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-xl border px-3 text-base font-medium transition-colors",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                          !busy && "hover:bg-accent/50 active:bg-accent",
                          pending === mark && "border-brand bg-brand/5",
                          busy && pending !== mark && "opacity-60"
                        )}
                      >
                        {pending === mark ? (
                          <Loader2 className="h-5 w-5 animate-spin text-brand-accent" aria-hidden />
                        ) : (
                          <Icon className={cn("h-5 w-5", tone)} aria-hidden />
                        )}
                        {text}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        <ul className={cn("mt-4", pairShort && shortOptions(question.options) ? "grid gap-2 sm:grid-cols-2" : "space-y-2", written && "hidden")}>
          {question.options.map((opt) => {
            const isChosen = answered?.chose === opt.label;
            const isPending = pending === opt.label;
            const isKey = answered?.correctLabel === opt.label;
            return (
              <li key={opt.label}>
                <button
                  type="button"
                  onClick={() => choose(opt.label)}
                  disabled={!!answered || busy}
                  aria-pressed={isChosen || isPending}
                  aria-busy={isPending || undefined}
                  className={cn(
                    // min-h-[3.25rem] keeps every option a comfortable tap
                    // target on a phone even when its text is one character.
                    "flex min-h-[3.25rem] w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    !answered && !busy && "hover:bg-accent/50 active:bg-accent",
                    // Tapped, waiting for the verdict: the pick is marked now.
                    isPending && "border-brand bg-brand/5",
                    busy && !isPending && "opacity-60",
                    // After the commit: the key is always green, and a wrong
                    // pick is red. Both are marked with an ICON as well as a
                    // colour — colour alone is not an accessible signal.
                    isKey && "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30",
                    answered && isChosen && !answered.correct && "border-red-500 bg-red-50 dark:bg-red-950/30",
                    answered && !isChosen && !isKey && "opacity-60"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-bold",
                      isKey && "border-emerald-500 text-emerald-700 dark:text-emerald-400",
                      isPending && "border-brand text-brand-accent",
                      answered && isChosen && !answered.correct && "border-red-500 text-red-600"
                    )}
                  >
                    {opt.label}
                  </span>
                  <span className="min-w-0 flex-1 font-serif text-[15px] leading-relaxed [&_.katex]:max-w-full">
                    <BlockText text={opt.text} />
                    {opt.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={publicImageUrl(supabaseUrl, opt.imageUrl)}
                        alt=""
                        className="mt-2 max-h-32 w-auto rounded border"
                      />
                    )}
                  </span>
                  {isPending && (
                    <Loader2 className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-brand-accent" aria-hidden />
                  )}
                  {answered && isKey && (
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-label="Correct answer" />
                  )}
                  {answered && isChosen && !answered.correct && (
                    <X className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-label="Your answer" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* aria-live so the verdict is announced, not just painted. */}
        <div aria-live="polite">
          {busy && <p className="sr-only">Checking your answer</p>}
          {answered && (
            <div className="mt-4">
              {vSays ? (
                // V's launcher is hidden on the drill, so V speaks here: the
                // fix, beating the crowd, a milestone (lib/drill/progress).
                <div
                  className={cn(
                    "flex items-start gap-2.5 rounded-xl border p-3",
                    vSays.fixed
                      ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30"
                      : "border-indigo-200 bg-indigo-50 dark:border-indigo-900 dark:bg-indigo-950/30"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static asset, see ChatWidget's VFace */}
                  <img src={`/chat/v-${vSays.face}.png`} alt="" aria-hidden className="h-8 w-8 shrink-0 rounded-full" />
                  <div className="space-y-1 text-sm leading-snug">
                    {vSays.lines.map((line, i) => (
                      <p key={i}>
                        {i === 0 && <span className="font-semibold text-brand-accent">V: </span>}
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ) : written && !answered.correct ? (
                // Review later is the student choosing to come back, not a
                // miss: no red, no "Not this time".
                <p className="text-sm font-semibold text-brand-accent">Kept for review. It comes back round.</p>
              ) : (
                <p
                  className={cn(
                    "text-sm font-semibold",
                    answered.correct ? "text-emerald-700 dark:text-emerald-400" : "text-red-600"
                  )}
                >
                  {progressLine(answered.progress, { age: question.check?.age })}
                </p>
              )}
              {/* The common trap (lib/questions/commonTrap): the wrong option most others pick. */}
              {answered?.trap && <TrapLine label={answered.trap} />}
              {question.repeat && (
                <RepeatLineView line={question.repeat} questionId={question.id} from="drill" record="all" correct={answered?.correct ?? null} />
              )}
              {/* Animated first where the question has a checked visual; Still is the block as before.
                  A written question's model answer is already open above. */}
              {!written && (
                <SolutionViews
                  visual={answered.solution ? answered.solutionVisual : null}
                  track={{ questionId: question.id, surface: "drill" }}
                  solution={answered.solution}
                  header={null}
                  still={
                    <>
                      {answered.solution && (
                        <div className="mt-2 rounded-xl border bg-muted/40 p-3 font-serif text-sm leading-relaxed motion-safe:animate-fade-in-up [&_.katex]:max-w-full">
                          <BlockText text={answered.solution} solution />
                        </div>
                      )}
                      {answered.solutionImageUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={publicImageUrl(supabaseUrl, answered.solutionImageUrl)}
                          alt="Solution diagram"
                          className="mt-2 max-h-60 w-auto rounded border"
                        />
                      )}
                    </>
                  }
                />
              )}
              {!written && !answered.correct && diagnosable.includes(question.id) && (
                <div className="mt-3">
                  {/* Keyed by question: a new question gets a fresh panel, not the last one's run. */}
                  <FindWhatsMissing key={question.id} questionId={question.id} source="drill" missedText={question.text} />
                </div>
              )}
              {/* Students spot a wrong key here first (2026-12-04). */}
              <div className="mt-3 flex justify-end">
                <ReportQuestionDialog questionId={question.id} />
              </div>
            </div>
          )}
        </div>
      </article>

      {/* The one forward control, pinned where a thumb rests. It appears only
          once an answer is committed, so there is nothing to skip past.
          `drill-bar-offset` (globals.css) lifts it above MobileTabBar below
          sm; without it the bar sat UNDER the tabs on phones. z-30 keeps it
          beneath the tab bar (z-40) so the two never trade places. */}
      {answered && bar && createPortal(forward, bar)}
      {answered && bar === undefined && (
        <div className="drill-bar-offset fixed inset-x-0 z-30 border-t bg-background/95 p-4 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <div className="mx-auto flex max-w-2xl justify-end">{forward}</div>
        </div>
      )}

    </div>
  );
}

/**
 * The end screen. GROWTH-FRAMED, per the engagement gate: it names what moved
 * and what is next, never a bare score, and it never says "0/5" as a verdict on
 * the student. A question they got wrong here is a question they will see
 * again, which is the mechanic working rather than a failure.
 */
function Summary({
  total,
  correct,
  remaining,
  scope,
}: {
  total: number;
  correct: number;
  remaining: number;
  scope: DrillScope;
}) {
  // A scoped drill keeps offering this paper's mistakes while any remain, then
  // hands over to the general pool, which may hold more from other papers.
  const copy = scope ? scopeCopy(scope) : null;
  const anotherHref = copy && remaining > 0 ? copy.again : drillHref("again");
  const [leaving, setLeaving] = useState(false);
  const anotherLabel = copy && remaining > 0 ? copy.anotherLabel : copy ? copy.otherLabel : "Another five";
  return (
    <div className="rounded-2xl border bg-card p-6 text-center">
      <p className="text-sm text-muted-foreground">Drill complete</p>
      <p className="mt-2 text-3xl font-bold tabular-nums">
        {correct} <span className="text-xl font-normal text-muted-foreground">of {total}</span>
      </p>
      <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
        {correct === total
          ? "Every one. Those questions go quiet for a while. You'll see them once more later, to be sure it stuck."
          : correct === 0
            ? "None this time, and that is exactly what a drill is for. You have the solutions now, and these come back round."
            : `The ${correct} you fixed go quiet for a while. The other ${total - correct} come back round.`}
      </p>

      {/* Read fresh: this drill may just have earned points (0245). */}
      <VaultPointsStatus
        fresh
        className="mx-auto mt-3 flex max-w-sm items-start justify-center gap-2 text-left text-sm font-medium text-emerald-700 dark:text-emerald-400"
      />

      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
        {(remaining > 0 || scope) && (
          // A FULL page load, not a <Link> (2026-10-07). A client navigation to
          // /drill kept this screen's state, so the new five arrived under the
          // "Drill complete" card and the button looked dead; and within 30 s
          // Next's router cache can hand back the same five again. A real load
          // asks the server for a fresh set every time.
          <a
            href={anotherHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              setLeaving(true);
              window.location.assign(anotherHref);
            }}
            aria-disabled={leaving || undefined}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-base font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {leaving ? (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            ) : (
              <RotateCcw className="h-5 w-5" aria-hidden />
            )}
            {leaving ? "Loading five more…" : anotherLabel}
          </a>
        )}
        <Link
          href="/me/map"
          prefetch={false}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-6 text-base font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          See your map
        </Link>
      </div>

      {remaining > 0 && (
        <p className="mt-4 text-xs text-muted-foreground">
          {remaining} still to fix{copy ? ` ${copy.unit}` : ""}
        </p>
      )}
    </div>
  );
}
