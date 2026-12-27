"use client";

/**
 * One question card of a board reader: its number, stem, figure, options and
 * the attempt-first answer reveal. Shared by /board (BoardReader) and
 * /question-papers (PaperReader, 2026-10-09), so the two read the same.
 */
import CartToggle from "@/components/cart/CartToggle";
import { useState, type ReactNode } from "react";
import { Check, Maximize2, X } from "lucide-react";
import KatexRenderer from "@/components/math/KatexRenderer";
import BlockText from "@/components/math/BlockText";
import PresentButton from "@/components/present/PresentButton";
import type { PresentableQuestion } from "@/lib/present/viewModel";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { breakSentences } from "@/lib/board/formatSolution";
import { cleanRef } from "@/lib/board/cleanRef";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { optionMark } from "@/lib/questions/optionMark";
import { msqOptionMark, msqVerdict, msqVerdictLine } from "@/lib/questions/msq";
import { dailyRevealLimit, useRevealPending } from "@/components/reveal/useRevealMeter";
import RevealSignInPrompt from "@/components/reveal/RevealSignInPrompt";
import ReportQuestionDialog from "@/app/browse/ReportQuestionDialog";
import AskVButton from "@/components/chat/AskVButton";
import { pickIsWrong } from "@/lib/chat/askFirst";
import { RevealDailyPrompt } from "@/components/reveal/RevealDailyLimit";
import { asBilingual, type BoardQuestion } from "@/lib/board/query";
import { hasTranslation } from "@/lib/i18n/bilingual";
import { BilingualOption, BilingualSolution, BilingualStem } from "@/components/i18n/BilingualText";
import SolutionViews from "@/components/visuals/SolutionViews";
import { useStepsEligible } from "@/components/steps/StepsEligible";
import SelfMarkButtons from "@/components/reveal/SelfMarkButtons";
import FindWhatsMissingIfEligible from "@/components/diagnose/FindWhatsMissingIfEligible";
import type { SelfMark } from "@/lib/questions/selfMark";
import { boardMarksLabel, type BoardMarks } from "@/lib/board/pyqMarks";

function questionHasAnswer(q: BoardQuestion): boolean {
  return !!q.solution || q.options.some((o) => o.isCorrect);
}

/** The anon reveal wall, built once in BoardReader and passed down to every card. */
export type RevealLock = { isLocked: (id: string) => boolean; link: ReactNode };

export default function BoardQuestionItem({
  q,
  supabaseUrl,
  present,
  order,
  revealed,
  blocked,
  lockedLink,
  onToggleReveal,
  pick,
  onPick,
  meta,
  marks,
  selfMarked = null,
  cart = false,
  showRef = true,
  showPresent = true,
  diagnose = false,
  tapHint = true,
}: {
  q: BoardQuestion;
  supabaseUrl: string;
  /** Built by the caller, which is what knows the question's book position. */
  present: PresentableQuestion;
  order: number;
  revealed: boolean;
  blocked: boolean;
  /** Set when the anon reveal budget is spent and this answer is unseen. */
  lockedLink: ReactNode | null;
  onToggleReveal: () => void;
  /** The option this reader tapped, if any. */
  pick: string | null;
  /** Tap an option: reveals on the first tap, then only moves the pick. */
  onPick: (label: string) => void;
  /** Optional provenance shown under the question and ABOVE the reveal — it
   *  describes the question, never the answer, so it must not sit inside the
   *  reveal-gated block. */
  meta?: ReactNode;
  /** Printed marks: a past paper's item (/question-papers), or every paper a
   *  board PYQ sits in when they agree (/board, lib/board/pyqMarks). */
  marks?: BoardMarks;
  /** The student's earlier Understood / Review later on this question, where
   *  the page knows it (a homework day). */
  selfMarked?: SelfMark | null;
  /** Show the + (add to the download cart, 2026-12-04): /board and Most Asked. Off on the paper readers, which download the whole paper. */
  cart?: boolean;
  /** The printed number chip ("Q. 11"). Off in V's Top 10 card, where it sat beside "1 of 10" (owner, 2026-12-07). */
  showRef?: boolean;
  /** The Project button. Off in V's Top 10 card (owner, 2026-12-07). */
  showPresent?: boolean;
  /** Find what's missing under a wrong pick, where a check exists: the /board reader (owner, 2026-12-13). */
  diagnose?: boolean;
  /** "Tap an option to check your answer." under this question. A past paper
   *  shows it under its first question only (UI audit 2026-12-23): under all 30
   *  it was noise. The locked and daily-limit lines always show. */
  tapHint?: boolean;
}) {
  const hasAnswer = questionHasAnswer(q);
  // The server is deciding this new answer (claim_reveal, 0228): a busy cursor.
  const pending = useRevealPending(q.id);
  // The board's Marathi-medium print of the same question, when there is one
  // (MH SSC 10). An English-only question takes the plain path, unchanged.
  const bi = hasTranslation(q) ? asBilingual(q) : null;
  const stepsOn = useStepsEligible();
  // A multiple-select question's ticks (migration 0214). Like /browse, a check
  // spends a free answer the way "Show answer" does and sends no pick: the
  // drill and answer history are built on one letter (lib/questions/msq).
  // Hiding the answer clears the ticks, so the reader can try again.
  const [ticks, setTicks] = useState<string[]>([]);
  const [wasRevealed, setWasRevealed] = useState(revealed);
  if (wasRevealed !== revealed) {
    setWasRevealed(revealed);
    if (!revealed) setTicks([]);
  }

  return (
    <div className="rounded-lg border bg-card p-3 sm:p-4">
      {/* Phone: the ref chip and Project share a top row and the stem drops
          below at full width (order-last + basis-full). From sm up there is
          room for all three side by side. As three columns on a 390px phone
          the stem got ~40% of the card and wrapped mid-expression. */}
      <div className="flex flex-wrap items-start gap-2.5 sm:flex-nowrap">
        {showRef && q.questionNumber && (
          <span className="mt-0.5 shrink-0 text-[13px] font-semibold text-foreground">
            {cleanRef(q.questionNumber)}
          </span>
        )}
        {marks !== undefined && (
          <span className="mt-0.5 shrink-0 text-xs font-medium text-muted-foreground">
            {boardMarksLabel(marks)}
          </span>
        )}
        <div className="order-last min-w-0 basis-full font-serif text-[15px] leading-relaxed sm:order-none sm:flex-1 [&_.katex]:max-w-full">
          {bi ? <BilingualStem q={bi} field="text" /> : <BlockText text={q.text} />}
        </div>
        {showPresent && <PresentButton question={present} order={order} className="ml-auto mt-0.5" surface="board" />}
        {cart && <CartToggle questionId={q.id} />}
      </div>

      {q.imageUrl && (
        <div className="pt-3">
          <ZoomableImage src={publicImageUrl(supabaseUrl, q.imageUrl)} alt="Question figure" />
        </div>
      )}

      {q.format === "mcq" && q.options.length > 0 && (
        <>
          <ol className="mt-3 grid gap-1.5 sm:grid-cols-2">
            {q.options.map((o) => {
              const picked = pick === o.label;
              const mark = optionMark({ revealed, picked, isCorrect: o.isCorrect });
              const content = (
                <>
                  <span className="mt-0.5 shrink-0 text-[13px] font-semibold text-muted-foreground">{o.label}.</span>
                  <div className="min-w-0 flex-1 font-serif [&_.katex]:max-w-full">
                    {bi ? (
                      <BilingualOption q={bi} opt={{ label: o.label as typeof bi.options[number]["label"], text: o.text }} />
                    ) : (
                      <KatexRenderer text={o.text} />
                    )}
                  </div>
                  {mark === "correct" && (
                    <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                      Correct
                    </span>
                  )}
                  {mark === "wrong" && (
                    <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-medium text-red-700 dark:text-red-400">
                      <X className="h-3.5 w-3.5" aria-hidden />
                      Your pick
                    </span>
                  )}
                </>
              );
              return (
                <li
                  key={o.label}
                  className={cn(
                    "overflow-hidden rounded-md border bg-background text-[15px]",
                    mark === "correct" && "border-emerald-500/60 bg-emerald-500/5",
                    mark === "wrong" && "border-red-500/60 bg-red-500/5"
                  )}
                >
                  {hasAnswer ? (
                    <button
                      type="button"
                      onClick={() => onPick(o.label)}
                      aria-pressed={picked}
                      aria-busy={pending || undefined}
                      className={cn(
                        "flex min-h-11 w-full items-start gap-2.5 px-3 py-2.5 text-left transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                        pending && "cursor-wait"
                      )}
                    >
                      {content}
                    </button>
                  ) : (
                    <div className="flex min-h-11 items-start gap-2.5 px-3 py-2.5">{content}</div>
                  )}
                </li>
              );
            })}
          </ol>
          {/* Find what's missing (lib/diagnose): under a wrong pick, where a check exists. */}
          {diagnose && revealed && pick !== null && q.options.some((o) => o.isCorrect) && !q.options.some((o) => o.label === pick && o.isCorrect) && (
            <FindWhatsMissingIfEligible questionId={q.id} source="board" missedText={q.text} className="mt-2" />
          )}
          {/* Signed in, the daily wall's box says "more tomorrow" itself once it shows. */}
          {hasAnswer && !revealed && !(blocked && dailyRevealLimit() !== null) && (tapHint || lockedLink) && (
            <p className="mt-1.5 text-center text-xs text-muted-foreground">
              {!lockedLink
                ? "Tap an option to check your answer."
                : dailyRevealLimit() !== null
                  ? "You've opened today's free answers. More tomorrow."
                  : "Sign in free to check answers."}
            </p>
          )}
        </>
      )}

      {q.format === "msq" && q.options.length > 0 && (
        <>
          <ol className="mt-3 grid gap-1.5 sm:grid-cols-2">
            {q.options.map((o) => {
              const ticked = ticks.includes(o.label);
              const raw = msqOptionMark({ checked: revealed, ticked, isCorrect: o.isCorrect });
              // "Missed" only means something after the reader ticked: opened with
              // "Show answer" and no ticks, the right options read as plain Correct.
              const missed = raw === "missed" && ticks.length > 0;
              const correct = raw === "right" || raw === "missed";
              const wrong = raw === "wrong";
              const tickedBeforeCheck = !revealed && ticked;
              const content = (
                <>
                  <span
                    className={cn(
                      // Square markers say "tick boxes": more than one may be right.
                      "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border font-sans text-[11px] font-semibold",
                      tickedBeforeCheck ? "border-brand bg-brand text-brand-foreground" : "text-muted-foreground"
                    )}
                  >
                    {tickedBeforeCheck ? <Check className="h-3.5 w-3.5" aria-hidden /> : o.label}
                    {tickedBeforeCheck && <span className="sr-only">{o.label}</span>}
                  </span>
                  <div className="min-w-0 flex-1 font-serif [&_.katex]:max-w-full">
                    {bi ? (
                      <BilingualOption q={bi} opt={{ label: o.label as typeof bi.options[number]["label"], text: o.text }} />
                    ) : (
                      <KatexRenderer text={o.text} />
                    )}
                  </div>
                  {correct && (
                    <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                      {missed ? "Missed" : "Correct"}
                    </span>
                  )}
                  {wrong && (
                    <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-medium text-red-700 dark:text-red-400">
                      <X className="h-3.5 w-3.5" aria-hidden />
                      Your pick
                    </span>
                  )}
                </>
              );
              return (
                <li
                  key={o.label}
                  className={cn(
                    "overflow-hidden rounded-md border bg-background text-[15px]",
                    correct && !missed && "border-emerald-500/60 bg-emerald-500/5",
                    missed && "border-dashed border-emerald-500/60",
                    wrong && "border-red-500/60 bg-red-500/5"
                  )}
                >
                  {hasAnswer && !revealed ? (
                    <button
                      type="button"
                      onClick={() =>
                        setTicks((t) => (t.includes(o.label) ? t.filter((l) => l !== o.label) : [...t, o.label].sort()))
                      }
                      aria-pressed={ticked}
                      className="flex min-h-11 w-full items-start gap-2.5 px-3 py-2.5 text-left transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      {content}
                    </button>
                  ) : (
                    <div className="flex min-h-11 items-start gap-2.5 px-3 py-2.5">{content}</div>
                  )}
                </li>
              );
            })}
          </ol>
          {hasAnswer && revealed && ticks.length > 0 && (
            <p role="status" className="mt-2 text-sm font-medium text-foreground">
              {msqVerdictLine(msqVerdict(ticks, q.options.filter((o) => o.isCorrect).map((o) => o.label)))}
            </p>
          )}
          {hasAnswer && !revealed && !lockedLink && !(blocked && dailyRevealLimit() !== null) && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground">More than one option is right. Tick all that apply.</p>
              <button
                type="button"
                onClick={onToggleReveal}
                disabled={ticks.length === 0}
                aria-busy={pending || undefined}
                className={cn(
                  "inline-flex h-9 items-center whitespace-nowrap rounded-full bg-brand px-4 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                  pending && "cursor-wait"
                )}
              >
                Check answer
              </button>
            </div>
          )}
          {hasAnswer && !revealed && lockedLink && !(blocked && dailyRevealLimit() !== null) && (
            <p className="mt-1.5 text-center text-xs text-muted-foreground">
              {dailyRevealLimit() !== null ? "You've opened today's free answers. More tomorrow." : "Sign in free to check answers."}
            </p>
          )}
        </>
      )}

      {/* empty:hidden: a slot whose content renders nothing (a question with no
          exam twin) must not leave its margin behind on every card. */}
      {meta && <div className="mt-2.5 empty:hidden">{meta}</div>}

      {hasAnswer ? (
        <div className="mt-3">
          {lockedLink && !revealed ? (
            lockedLink
          ) : (
            <button
              type="button"
              onClick={onToggleReveal}
              aria-expanded={revealed}
              aria-busy={pending || undefined}
              // The main action, so it looks like one (UI audit 2026-12-23): a filled
              // pill to open, an outlined one to close; Ask V and Report stay quieter.
              className={cn(
                "inline-flex h-9 items-center rounded-full px-4 align-middle text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                revealed ? "border text-foreground hover:bg-accent" : "bg-brand text-brand-foreground hover:bg-brand/90",
                pending && "cursor-wait"
              )}
            >
              {revealed ? "Hide answer" : q.format === "subjective" ? "Show model answer" : "Show answer"}
            </button>
          )}
          <AskVButton questionId={q.id} chose={pick} wrong={pickIsWrong(pick, q.options)} className="ml-3 align-middle" />
          <span className="ml-3 inline-flex align-middle">
            <ReportQuestionDialog questionId={q.id} />
          </span>
          {blocked &&
            !revealed &&
            // A daily quota is loaded only for a signed-in free student.
            (dailyRevealLimit() !== null ? (
              // Activating the 7-day pass (0273) opens this answer at once.
              <RevealDailyPrompt surface="board" onUnlocked={onToggleReveal} />
            ) : (
              <RevealSignInPrompt surface="board" />
            ))}
          {revealed && q.solution && (
            <div className="mt-2 rounded-md border border-dashed bg-background p-3 font-serif text-[15px] leading-relaxed motion-safe:animate-fade-in-up [&_.katex]:max-w-full">
              {/* Animated or Still where a visual exists. A Marathi-medium question
                  stays on Still: the visual's steps are the English sentences. With
                  no visual the header is null and this renders as it always did. */}
              <SolutionViews
                visual={bi ? null : q.solutionVisual}
                track={{ questionId: q.id, surface: "board" }}
                steps={!bi && stepsOn}
                solution={q.solution}
                header={
                  !bi && q.solutionVisual ? (
                    <span className="font-sans text-xs font-semibold text-muted-foreground">
                      {q.format === "subjective" ? "Model answer" : "Solution"}
                    </span>
                  ) : null
                }
                still={
                  <>
                    {/* BlockText (not KatexRenderer) so GFM pipe-tables in a solution —
                        e.g. Mathematical Logic truth tables — render as real <table>s,
                        not raw `| p | q |` text. Fast-paths to KatexRenderer when there's
                        no table. breakSentences leaves tables untouched. */}
                    {bi ? (
                      <BilingualSolution q={{ translations: q.translations, solution: q.solution }} format={breakSentences} />
                    ) : (
                      <BlockText text={breakSentences(q.solution)} solution />
                    )}
                    {q.solutionImageUrl && (
                      <div className="pt-3">
                        <ZoomableImage src={publicImageUrl(supabaseUrl, q.solutionImageUrl)} alt="Solution figure" />
                      </div>
                    )}
                  </>
                }
              />
            </div>
          )}
          {/* Understood / Review later: the student judges their own written
              answer, and Review later sends it to the drill (lib/questions/selfMark). */}
          {revealed && q.solution && q.format === "subjective" && (
            <SelfMarkButtons questionId={q.id} surface="board" className="mt-3" marked={selfMarked} />
          )}
        </div>
      ) : (
        <p className="mt-2 text-xs italic text-muted-foreground">Model answer coming soon.</p>
      )}
    </div>
  );
}

export function ZoomableImage({ src, alt }: { src: string; alt: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group relative block cursor-zoom-in rounded transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label={`Zoom: ${alt}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="max-h-72 w-auto rounded border bg-white" />
          <span className="absolute right-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded bg-background/80 text-muted-foreground opacity-0 ring-1 ring-border transition-opacity group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden />
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl border-none bg-transparent p-0 shadow-none" hideCloseButton>
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="mx-auto max-h-[85vh] w-auto rounded-lg bg-white" />
          <DialogClose
            className="absolute right-2 top-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md ring-1 ring-border transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close image"
          >
            <X className="h-5 w-5" aria-hidden />
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
