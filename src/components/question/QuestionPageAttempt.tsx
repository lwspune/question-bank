"use client";

/**
 * A question's own page, try first (owner, 2026-12-24, growth registry
 * "question-page-try"). Until this the page opened with the right option
 * already green and the solution open, so a visitor got what they came for
 * and left: 7 in 10 visitors arriving from outside read one page. Now they
 * tap an option (or Show answer on a written or numeric question) and then
 * see the verdict and the solution, as on a bank card, with Step by step
 * where the bank has it. Next question sits under it.
 *
 * Search reads exactly what it read before: the options, the hint, the
 * "Answer" mark and the whole solution are in the server HTML, only hidden
 * until the tap (DESIGN_SPEC Rule 13). Nothing is locked on the server or in
 * the hydration pass.
 *
 * Free answers (owner: "landing page free, rest count"): the page a visitor
 * arrived on from outside always answers (lib/questionPages/freeLanding); a
 * question page reached inside the site uses the bank's meter, surface
 * "bank" (owner: no new surface), so a run of Next question ends at the
 * usual sign-in or daily-limit moment.
 */
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCardRevealMeter } from "@/components/reveal/useRevealMeter";
import { recordPractice } from "@/components/reveal/practiceBeacon";
import RevealSignInPrompt from "@/components/reveal/RevealSignInPrompt";
import RevealLockedLink from "@/components/reveal/RevealLockedLink";
import { RevealDailyLink, RevealDailyPrompt } from "@/components/reveal/RevealDailyLimit";
import { HintButton, HintPanel, HINT_AFTER_MCQ, HINT_AFTER_OPEN, useCardHint } from "@/components/question/CardHint";
import PreviewSpot, { focusIn } from "@/components/featurePreview/PreviewSpot";
import { hintOutcome } from "@/lib/questions/cardHint";
import { isFreeLanding } from "@/lib/questionPages/freeLanding";
import { trackFunnel, trackFunnelOnce } from "@/lib/analytics/trackFunnel";
import { PICK_LABELS, type PickLabel } from "@/lib/questions/practiceBatch";
import { cn } from "@/lib/utils";
import { noteAnswered, notePageQuestion } from "@/lib/chat/onScreen";

export type AttemptOption = { label: string; isCorrect: boolean; body: ReactNode };

type Format = "mcq" | "numeric" | "subjective";

interface Props {
  questionId: string;
  examName: string;
  chapterName: string;
  format: Format;
  options: AttemptOption[];
  hint: string | null;
  /** The solution box as it renders today (server HTML, what search reads). */
  solution: ReactNode | null;
  /** The same box with Step by step, shown once answered where the exam and subject have steps. */
  stepsSolution: ReactNode | null;
  /** Lines that belong after the answer (most students pick B, common traps). */
  after: ReactNode;
  next: { href: string; label: string; to: "topic" | "chapter" } | null;
}

const noSubscribe = () => () => {};

/** This page is the one the visitor arrived on from outside (lib/questionPages/freeLanding). */
function readFreeLanding(): boolean {
  let loadedPath: string | null = null;
  try {
    const nav = performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined;
    loadedPath = nav ? new URL(nav.name).pathname : null;
  } catch {
    loadedPath = null;
  }
  return isFreeLanding({ loadedPath, currentPath: window.location.pathname, referrer: document.referrer, host: window.location.host });
}

const asPick = (label: string): PickLabel | undefined => (PICK_LABELS as readonly string[]).includes(label) ? (label as PickLabel) : undefined;

export default function QuestionPageAttempt({ questionId, examName, chapterName, format, options, hint, solution, stepsSolution, after, next }: Props) {
  const meter = useCardRevealMeter("bank", examName, questionId);
  const cardHint = useCardHint({ questionId, from: "question_page", exam: examName });
  // The Hint preview (lib/featurePreview), anchored on the hint's own block (no extra element in this indexed page).
  const hintRowRef = useRef<HTMLDivElement>(null);
  // False on the server and in the hydration pass, as the meter's lock is.
  const free = useSyncExternalStore(noSubscribe, readFreeLanding, () => false);
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [blockedTaps, setBlockedTaps] = useState(0);
  const pending = useRef(false);
  const retry = useRef<(() => void) | null>(null);

  const keyed = options.filter((o) => o.isCorrect);
  const gradable = format === "mcq" && keyed.length === 1;
  const locked = meter.locked && !free && !revealed;

  // V knows which question this page is about (0400, lib/chat/onScreen).
  useEffect(() => notePageQuestion(questionId), [questionId]);

  useEffect(() => {
    if (locked) trackFunnelOnce("question_page_answer", `${questionId}:locked`, { result: "locked", format });
  }, [locked, questionId, format]);

  /** Gate the first reveal: free on the landing page, else the bank's meter. */
  async function allow(label?: string): Promise<boolean> {
    const pick = label ? asPick(label) : undefined;
    if (free) {
      recordPractice(questionId, meter.signedIn, "bank", pick);
      if (meter.signedIn) noteAnswered(questionId, pick ?? null);
      return true;
    }
    const correct = label && gradable ? options.find((o) => o.label === label)?.isCorrect ?? null : null;
    return meter.attemptReveal(questionId, pick ? { label: pick, correct } : undefined, chapterName);
  }

  async function reveal(label?: string) {
    if (pending.current) return;
    if (revealed) {
      if (label) setPicked(label);
      return;
    }
    retry.current = () => void reveal(label);
    pending.current = true;
    let ok: boolean;
    try {
      ok = await allow(label);
    } finally {
      pending.current = false;
    }
    if (!ok) {
      setBlocked(true);
      setBlockedTaps((n) => n + 1);
      trackFunnelOnce("question_page_answer", `${questionId}:locked`, { result: "locked", format });
      return;
    }
    setBlocked(false);
    setRevealed(true);
    if (label) setPicked(label);
    const correct = label && gradable ? options.find((o) => o.label === label)!.isCorrect : null;
    cardHint.answered(hintOutcome({ picked: Boolean(label), correct }));
    trackFunnelOnce("question_page_answer", questionId, {
      result: correct === null ? "shown" : correct ? "right" : "wrong",
      format,
    });
  }

  // "Show solution" on an MCQ: the open hint's own line names it (HINT_AFTER_MCQ).
  const showAnswerLabel = format === "subjective" ? "Show model answer" : format === "mcq" ? "Show solution" : "Show answer";
  const hintId = `hint-${questionId}`;
  const pickedRight = picked !== null && gradable ? options.find((o) => o.label === picked)?.isCorrect ?? null : null;

  return (
    <>
      {hint && (
        <div ref={hintRowRef} className="mt-4 space-y-2">
          {!revealed && <HintButton open={cardHint.open} onClick={cardHint.toggle} panelId={hintId} />}
          <PreviewSpot
            feature="hint"
            anchorRef={hintRowRef}
            done={cardHint.used || picked !== null || revealed}
            onGotIt={() => focusIn(hintRowRef.current?.querySelector(`[aria-controls="${hintId}"]`))}
          />
          {/* In the HTML whether open or not: search read the hint here before (Rule 13). */}
          <div hidden={!cardHint.open || revealed}>
            <HintPanel id={hintId} hints={[{ text: hint }]} after={format === "mcq" ? HINT_AFTER_MCQ : HINT_AFTER_OPEN} />
          </div>
        </div>
      )}

      {options.length > 0 && (
        <ol className="mt-4 space-y-2 font-serif" aria-label="Options">
          {options.map((o) => {
            const isPicked = picked === o.label;
            const showCorrect = revealed && o.isCorrect;
            const showWrong = revealed && isPicked && !o.isCorrect;
            return (
              <li key={o.label}>
                <button
                  type="button"
                  onClick={() => void reveal(o.label)}
                  disabled={locked}
                  aria-label={revealed ? undefined : `Option ${o.label}`}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border-[1.5px] bg-card px-3 py-2.5 text-left text-[15px] transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    !revealed && !locked && "hover:border-brand-accent/50 hover:bg-brand-accent/5",
                    locked && "cursor-not-allowed opacity-70",
                    showCorrect && "border-result-right bg-result-right/10",
                    showWrong && "border-result-wrong bg-result-wrong/10"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-sans text-xs font-bold",
                      showCorrect ? "bg-result-right text-background" : showWrong ? "bg-result-wrong text-background" : "bg-brand-accent/10 text-brand-accent"
                    )}
                  >
                    {o.label}
                  </span>
                  <div className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden py-0.5 [&_.katex]:max-w-full">{o.body}</div>
                  {o.isCorrect && (
                    <span hidden={!showCorrect} className="shrink-0 font-sans text-xs font-semibold text-result-right">
                      <span className="inline-flex items-center gap-1">
                        <Check className="h-3.5 w-3.5" aria-hidden />
                        Answer
                      </span>
                    </span>
                  )}
                  {showWrong && (
                    <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-semibold text-result-wrong">
                      <X className="h-3.5 w-3.5" aria-hidden />
                      Your pick
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      )}

      {!revealed && (
        <div className="mt-4 space-y-2">
          {format !== "mcq" && (
            <p className="font-sans text-sm text-muted-foreground">
              {format === "subjective" ? "Try it yourself first, then check the model answer." : "Work it out first, then check the answer."}
            </p>
          )}
          {locked && !blocked ? (
            meter.signedIn ? (
              <RevealDailyLink surface="bank" />
            ) : (
              <RevealLockedLink surface="bank" examName={examName} />
            )
          ) : (
            !blocked && (
              <Button type="button" variant={format === "mcq" ? "tertiary" : "outline"} size="wrap" onClick={() => void reveal()}>
                {showAnswerLabel}
              </Button>
            )
          )}
          {blocked &&
            (meter.signedIn ? (
              <RevealDailyPrompt key={blockedTaps} surface="bank" onUnlocked={() => retry.current?.()} />
            ) : (
              <RevealSignInPrompt key={blockedTaps} surface="bank" />
            ))}
        </div>
      )}

      {revealed && pickedRight !== null && (
        <p
          className={cn(
            "mt-3 flex items-center gap-1.5 font-sans text-sm font-semibold",
            pickedRight ? "text-result-right" : "text-result-wrong"
          )}
          role="status"
        >
          {pickedRight ? <Check className="h-4 w-4" aria-hidden /> : <X className="h-4 w-4" aria-hidden />}
          {pickedRight ? "Right." : `Not this one. The answer is ${keyed[0].label}; the solution shows why.`}
        </p>
      )}

      {/* The answer, in the server HTML always, shown once answered. */}
      <div hidden={!revealed}>
        {revealed && stepsSolution ? stepsSolution : solution}
        {after}
      </div>

      {next && (
        <div className="mt-5">
          <Button asChild variant="brand" size="wrap" className="w-full sm:w-auto">
            <Link
              href={next.href}
              prefetch={false}
              onClick={() => trackFunnel("question_page_next_click", { to: next.to, answered: revealed ? "yes" : "no" })}
            >
              {next.label}
              <ArrowRight className="ml-1.5 h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </Button>
        </div>
      )}
    </>
  );
}
