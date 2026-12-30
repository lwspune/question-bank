"use client";

import { useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Eye, Lightbulb, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSignedIn } from "@/components/auth/useSignedIn";
import { recordPractice } from "@/components/reveal/practiceBeacon";
import { useDailyRevealGate } from "@/components/reveal/useRevealMeter";
import { RevealDailyPrompt } from "@/components/reveal/RevealDailyLimit";
import KatexRenderer from "@/components/math/KatexRenderer";
import BlockText from "@/components/math/BlockText";
import { stripPassageCountPhrase } from "@/lib/export/stripPassageCount";
import PresentButton from "@/components/present/PresentButton";
import { fromWorkedExample } from "@/lib/present/viewModel";
import { optionMark } from "@/lib/questions/optionMark";
import { DIFFICULTY_LABEL, DIFFICULTY_PILL } from "@/lib/questions/difficultyPill";
import ReportQuestionDialog from "@/app/browse/ReportQuestionDialog";
import AskVButton from "@/components/chat/AskVButton";
import { pickIsWrong } from "@/lib/chat/askFirst";
import ZoomableImage from "@/components/question/ZoomableImage";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import SolutionViews from "@/components/visuals/SolutionViews";
import type { WorkedExample } from "@/lib/guide/loadWorkedExamples";
import { HintButton, HintPanel, HINT_AFTER_OPEN, useCardHint } from "@/components/question/CardHint";
import { hintOutcome, showHintButton } from "@/lib/questions/cardHint";
import PreviewSpot, { focusIn } from "@/components/featurePreview/PreviewSpot";
import { notesText } from "@/lib/notes/notesText";
import type { NotesLang } from "@/lib/notes/translation";
import { workedAnswerMode } from "@/lib/guide/workedAnswer";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

type Props = {
  rank: number;
  example: WorkedExample;
  /**
   * Where an animated solution's use is recorded (lib/visuals/usage). Only the
   * visual's events: answers and the daily limit still count as "guide".
   */
  visualSurface?: "guide" | "notes";
  /** The language of the page around it (a Marathi notes page): the card's own words follow. */
  lang?: NotesLang;
};

/**
 * A real past-year question on a /notes or /guide page, in the bank card's
 * style (2026-10-04 redesign): the source tag and difficulty up top, options
 * shown and tappable, the solution in the blue panel.
 *
 * A tap on an option reveals the answer and marks the pick (optionMark, the
 * rule /browse and /board use). "Show answer" does the same without a pick.
 * Either way ONE practice event is recorded, with no verdict: notes and guide
 * pages record that an answer was seen, never right or wrong, as before.
 *
 * useSignedIn, NOT useRevealMeter. That hook records AND gates: it spends an
 * anon viewer's free-reveal budget, and a reveal wall on the public guide and
 * notes pages would be a product change nobody asked for. The one gate here is
 * the signed-in DAILY limit (migration 0134, owner 2026-10-05: guides count
 * toward the 50 free answers a day), via useDailyRevealGate.
 *
 * The solution opens Animated where the question has a checked animated
 * solution, with the same Still switch as the bank card (2026-11-19).
 *
 * A written or numeric question (board notes, 2026-11-23) has no options: its one
 * button opens the model answer, or the keyed value, straight away, as the bank
 * card does (workedAnswerMode).
 */
export default function WorkedExampleCard({ rank, example, visualSurface = "guide", lang = "en" }: Props) {
  const t = notesText(lang);
  const [picked, setPicked] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [blockedTaps, setBlockedTaps] = useState(0);
  const { signedIn, loading } = useSignedIn();
  const dailyGate = useDailyRevealGate(signedIn, loading, "guide");
  // The server decides a new answer (claim_reveal, 0228); a tap meanwhile does nothing.
  const pendingRef = useRef(false);
  // The tap the limit refused, re-run once the 7-day pass is activated (0273).
  const lastLabelRef = useRef<string | null>(null);
  // The Hint button (migration 0370): notes practice only (owner, 2026-12-23), never /guide.
  const cardHint = useCardHint({ questionId: example.id, from: "notes", exam: example.examName ?? "" });
  // The Hint preview (lib/featurePreview), anchored on the button row where Hint is first.
  const actionRowRef = useRef<HTMLDivElement>(null);
  const hintPanelId = `hint-${example.id}`;
  const hintVisible = showHintButton({
    hint: example.hint,
    answered: revealed,
    cancelled: false,
    staffOnly: false,
    surface: visualSurface === "notes" ? "notes" : "guide",
  });

  const mode = workedAnswerMode(example);
  const hasPanel = mode.kind === "numeric" || !!example.solution;
  const panelTitle = mode.kind === "model" ? "Model answer" : mode.kind === "numeric" ? "Answer" : t.solution;

  const reveal = async (label: string | null) => {
    lastLabelRef.current = label;
    if (!revealed) {
      if (pendingRef.current) return;
      pendingRef.current = true;
      let allowed: boolean;
      try {
        allowed = await dailyGate(example.id);
      } finally {
        pendingRef.current = false;
      }
      if (!allowed) {
        setBlockedTaps((n) => n + 1);
        return;
      }
      setRevealed(true);
      recordPractice(example.id, signedIn, "guide");
      const pickedOption = label ? example.options.find((o) => o.label === label) : undefined;
      cardHint.answered(hintOutcome({ picked: Boolean(label), correct: pickedOption ? pickedOption.isCorrect : null }));
      if (mode.kind !== "options") setShowSolution(true);
    }
    if (label) setPicked(label);
  };

  const correct = example.options.find((o) => o.isCorrect);
  const presentable = useMemo(() => fromWorkedExample(example), [example]);
  const path = [example.chapter, example.subtopic].filter(Boolean).join(" · ");

  return (
    <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex items-start gap-2">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
            <span
              className={cn(
                "inline-flex max-w-full items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
                example.source.kind === "pyq"
                  ? "bg-brand-accent/10 text-brand-accent"
                  : "bg-muted text-muted-foreground"
              )}
            >
              <span className="truncate">{example.source.label}</span>
            </span>
            <span
              className={cn(
                "inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
                DIFFICULTY_PILL[example.difficulty]
              )}
            >
              {(t.difficulty ?? DIFFICULTY_LABEL)[example.difficulty]}
            </span>
          </div>
          <PresentButton question={presentable} order={rank} surface="guide" />
        </div>

        <p className="text-xs text-muted-foreground">
          <span className="font-semibold tabular-nums text-foreground">{t.example} {rank}</span>
          {path && <span> · {path}</span>}
        </p>

        {example.context && (
          <div className="rounded-xl bg-muted/40 px-4 py-3 font-serif text-sm italic leading-relaxed text-muted-foreground">
            <BlockText text={stripPassageCountPhrase(example.context)} />
          </div>
        )}

        <div className="font-serif text-[15px] leading-relaxed">
          <BlockText text={example.text} />
        </div>

        {example.imageUrl && (
          <ZoomableImage
            src={publicImageUrl(SUPABASE_URL, example.imageUrl)}
            alt="Question diagram"
            className="max-h-64 w-auto max-w-full rounded border"
          />
        )}

        {example.options.length > 0 && (
          <ol className="space-y-2">
            {example.options.map((o) => {
              const isPicked = picked === o.label;
              const mark = optionMark({ revealed, picked: isPicked, isCorrect: o.isCorrect });
              const showCorrect = mark === "correct";
              const showWrong = mark === "wrong";
              const dimmed = revealed && mark === "none";
              return (
                <li
                  key={o.label}
                  className={cn(
                    "overflow-hidden rounded-xl border-[1.5px] bg-card transition-colors",
                    showCorrect && "border-emerald-400 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-500/10",
                    showWrong && "border-red-400 bg-red-50 dark:border-red-500 dark:bg-red-500/10",
                    dimmed && "opacity-60"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => reveal(o.label)}
                    aria-pressed={isPicked}
                    className="flex w-full items-center gap-3 px-3 py-2.5 text-left font-serif text-[15px] transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  >
                    <span
                      className={cn(
                        "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-sans text-xs font-bold",
                        showCorrect
                          ? "bg-emerald-600 text-white"
                          : showWrong
                            ? "bg-red-600 text-white"
                            : "bg-brand-accent/10 text-brand-accent"
                      )}
                    >
                      {showCorrect ? <Check className="h-4 w-4" aria-hidden /> : o.label}
                      {showCorrect && <span className="sr-only">{o.label}</span>}
                    </span>
                    <span className="min-w-0 flex-1 overflow-x-auto [&_.katex]:max-w-full">
                      <KatexRenderer text={o.text} />
                    </span>
                    {showCorrect && (
                      <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        <Check className="h-3.5 w-3.5" aria-hidden />
                        {t.correct}
                      </span>
                    )}
                    {showWrong && (
                      <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-semibold text-red-700 dark:text-red-300">
                        <X className="h-3.5 w-3.5" aria-hidden />
                        {t.yourPick}
                      </span>
                    )}
                  </button>
                  {o.imageUrl && (
                    <div className="px-3 pb-2.5">
                      <div className="ml-10">
                        <ZoomableImage
                          src={publicImageUrl(SUPABASE_URL, o.imageUrl)}
                          alt={`Option ${o.label} image`}
                          className="max-h-32 w-auto max-w-full rounded border bg-background"
                        />
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        )}

        {/* Today's free answers are used (signed in, migration 0134). */}
        {blockedTaps > 0 && !revealed && (
          <RevealDailyPrompt key={blockedTaps} surface="guide" onUnlocked={() => void reveal(lastLabelRef.current)} />
        )}

        {hintVisible && cardHint.open && example.hint && (
          <HintPanel id={hintPanelId} hints={[{ text: example.hint }]} after={mode.kind === "options" ? t.hintAfter : HINT_AFTER_OPEN} />
        )}

        {showSolution && hasPanel && (
          <div className="rounded-xl border border-brand-accent/20 bg-brand-accent/5 p-3 text-sm motion-safe:animate-fade-in-up sm:p-4">
            <SolutionViews
              visual={example.solutionVisual}
              solution={example.solution}
              track={{ questionId: example.id, surface: visualSurface }}
              header={
                <p className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wide text-brand-accent">
                  <Lightbulb className="h-3.5 w-3.5" aria-hidden />
                  {panelTitle}
                </p>
              }
              lead={
                mode.kind === "numeric" && (
                  <p className="mt-1.5 font-sans text-lg font-semibold tabular-nums">
                    {mode.answer ?? "Not keyed"}
                  </p>
                )
              }
              still={
                <>
                  {example.solution && (
                    <div className="mt-1.5 font-serif leading-relaxed">
                      <BlockText text={example.solution} solution />
                    </div>
                  )}
                  {example.solutionImageUrl && (
                    <div className="pt-3">
                      <ZoomableImage
                        src={publicImageUrl(SUPABASE_URL, example.solutionImageUrl)}
                        alt="Solution diagram"
                        className="max-h-64 w-auto max-w-full rounded border"
                      />
                    </div>
                  )}
                </>
              }
            />
          </div>
        )}

        {revealed && mode.kind === "model" && !example.solution && (
          <p className="text-xs italic text-muted-foreground">Model answer coming soon.</p>
        )}

        {revealed && mode.kind === "options" && !example.solution && correct && (
          <p className="text-xs italic text-muted-foreground">
            {t.noSolution(correct.label)}
          </p>
        )}

        <div ref={actionRowRef} className="flex flex-wrap items-center gap-2">
          {hintVisible && <HintButton open={cardHint.open} onClick={cardHint.toggle} panelId={hintPanelId} />}
          {!revealed ? (
            <button
              type="button"
              onClick={() => reveal(null)}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Eye className="h-4 w-4" aria-hidden />
              {mode.kind === "model" ? "Show model answer" : t.showAnswer}
            </button>
          ) : (
            hasPanel && (
              <button
                type="button"
                onClick={() => setShowSolution((v) => !v)}
                aria-expanded={showSolution}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronDown
                  className={cn("h-4 w-4 transition-transform", showSolution && "rotate-180")}
                  aria-hidden
                />
                {mode.kind === "options"
                  ? showSolution
                    ? t.hidePanel
                    : t.showPanel
                  : `${showSolution ? "Hide" : "Show"} ${panelTitle.toLowerCase()}`}
              </button>
            )
          )}
          {/* 2026-10-20: the same Ask V as the bank card; hidden while explanations are off. */}
          <AskVButton questionId={example.id} chose={picked} wrong={pickIsWrong(picked, example.options)} />
          <span className="ml-auto">
            <ReportQuestionDialog questionId={example.id} />
          </span>
        </div>
        <PreviewSpot
          feature="hint"
          anchorRef={actionRowRef}
          available={hintVisible}
          done={cardHint.used || picked !== null || revealed}
          onGotIt={() => focusIn(actionRowRef.current?.querySelector(`[aria-controls="${hintPanelId}"]`))}
        />
      </div>
    </article>
  );
}
