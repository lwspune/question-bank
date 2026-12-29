import { Check, CircleDot, Clock, X, Minus, Gift, NotebookPen, Users } from "lucide-react";
import { questionTimeLine } from "@/lib/mocks/startPage";
import { formatNumericKey } from "@/lib/questions/formatKey";
import KatexRenderer from "@/components/math/KatexRenderer";
import { cn } from "@/lib/utils";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import PresentButton from "@/components/present/PresentButton";
import { PresentRegistry } from "@/components/present/PresentRegistry";
import { fromReviewItem } from "@/lib/present/viewModel";
import type { ReviewItem } from "@/lib/mocks/service";
import ReportQuestionDialog from "@/app/browse/ReportQuestionDialog";
import AskVButton from "@/components/chat/AskVButton";
import { pickIsWrong } from "@/lib/chat/askFirst";
import FindWhatsMissing from "@/components/diagnose/FindWhatsMissing";
import { askedFromReview } from "@/lib/chat/askVEvent";
import { BilingualOption, BilingualSolution, BilingualStem, QuestionLangSwitch } from "@/components/i18n/BilingualText";
import { altLangOf, altLangOfAny } from "@/lib/i18n/bilingual";
import CancelledNotice from "@/components/question/CancelledNotice";
import SolutionViews from "@/components/visuals/SolutionViews";
import RepeatLineView from "@/components/question/RepeatLineView";

/**
 * The per-question review list for one attempt.
 *
 * ONE RENDERER, TWO CALLERS: the student's own result page
 * (/mock/attempt/[id]/result) and the superadmin's view of someone else's
 * attempt (/dashboard/students/[id]/attempt/[attemptId]). Extracted rather than
 * copied because "fix one renderer and not the other" is a failure this repo
 * has already paid for twice — most recently the pipe-table contract, where the
 * web and Word paths drifted for a year.
 *
 * It renders a ReviewItem and nothing else: no ownership check, no gates, no
 * feedback widgets. The one exception is Report (2026-12-04), which reads the
 * VIEWER's own session when tapped, so it is right on both callers.
 * Authorization belongs to the two routes, which resolve the
 * attempt through different clients (anon + own-row RLS vs service-role behind
 * a superadmin gate).
 *
 * `BlockText`, not `KatexRenderer`, for every long-form field — stem, context
 * and solution can all carry a GFM pipe-table, and KatexRenderer prints one as
 * raw `| p | q |`. Options stay on KatexRenderer: they don't support tables.
 */
export default function AttemptReviewList({
  items,
  supabaseUrl,
  recordRepeat = "tap",
  pace,
  diagnosable,
}: {
  items: ReviewItem[];
  supabaseUrl: string;
  /** Questions a wrong answer can start "Find what's missing" from (lib/diagnose); the student's own view only. */
  diagnosable?: readonly string[];
  /** The paper's length and size: each card then shows the time spent beside its pace. */
  pace?: { durationSecs: number; totalQuestions: number };
  /** "none" on a staff view of a student's attempt, so staff taps are not counted as the student's. */
  recordRepeat?: "tap" | "none";
}) {
  const reviewAlt = altLangOfAny(items);
  return (
    // Registry so a teacher walking the class through a paper can step from one
    // question to the next inside the projection overlay.
    <PresentRegistry>
      {reviewAlt && (
        <div className="mt-4 flex justify-end">
          <QuestionLangSwitch alt={reviewAlt} />
        </div>
      )}
      <ol className="mt-4 space-y-4">
        {items.map((item) => (
          <ReviewCard
            key={item.position}
            item={item}
            supabaseUrl={supabaseUrl}
            recordRepeat={recordRepeat}
            pace={pace}
            diagnose={item.verdict === -1 && !item.grace && (diagnosable?.includes(item.questionId) ?? false)}
          />
        ))}
      </ol>
    </PresentRegistry>
  );
}

function ReviewCard({
  item,
  supabaseUrl,
  recordRepeat,
  pace,
  diagnose = false,
}: {
  item: ReviewItem;
  supabaseUrl: string;
  recordRepeat: "tap" | "none";
  pace?: { durationSecs: number; totalQuestions: number };
  /** Show "Find what's missing": a wrong answer on a question the pilot covers. */
  diagnose?: boolean;
}) {
  const timeLine = pace ? questionTimeLine(item.timeSpentSecs ?? 0, pace.durationSecs, pace.totalQuestions) : null;
  const isMsq = item.format === "msq";
  const written = item.format === "written";
  const border = item.grace
    ? "border-l-amber-500"
    : item.partial
      ? "border-l-amber-500"
      : item.verdict === 1
      ? "border-l-emerald-500"
      : item.verdict === -1
        ? "border-l-red-500"
        : "border-l-muted-foreground/40";
  return (
    /* The findings card at the top of the result page links to #q<n>, so each
       card is the anchor for its own question. Position, not question id: it
       is what the student saw on the paper and what the card names. */
    <li id={`q${item.position}`} data-verdict={written ? undefined : item.verdict} data-trap={item.trap ? "1" : undefined} className={cn("scroll-mt-20 rounded-lg border border-l-4 bg-card p-4", border)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-muted-foreground">Q{item.position}</span>
        <PresentButton
          question={fromReviewItem(item)}
          order={item.position}
          supabaseUrl={supabaseUrl}
          className="ml-auto"
          surface="mock"
        />
        {timeLine && (
          // Its own line on a phone, under Q and the verdict: inline, it
          // pushed "Wrong" past the card's edge at 390 px.
          <span className="order-last basis-full sm:order-none sm:basis-auto">
            <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] text-muted-foreground tabular-nums">
              <Clock className="h-3 w-3" aria-hidden />
              {timeLine}
            </span>
          </span>
        )}
        {item.grace ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-400">
            <Gift className="h-3.5 w-3.5" aria-hidden />
            Grace: awarded to all
          </span>
        ) : written ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <NotebookPen className="h-3.5 w-3.5" aria-hidden />
            Written, not marked
          </span>
        ) : (
          <VerdictBadge verdict={item.verdict} partial={item.partial} marks={item.marksEarned} />
        )}
      </div>
      {item.trap && item.selectedLabel && (
        <span className="mt-2 inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
          <Users className="h-3.5 w-3.5" aria-hidden />
          You picked {item.selectedLabel}, the common trap
        </span>
      )}
      {item.cancelledNote && <CancelledNotice note={item.cancelledNote} alt={altLangOf(item)} className="mt-2" />}
      {item.grace && !item.cancelledNote && (
        <p className="mt-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
          Every candidate gets full marks for this question, whatever they answered: the exam
          body dropped it, marked it bonus, or accepted more than one answer. The note in the
          solution says which.
        </p>
      )}
      {item.context && (
        <BilingualStem
          q={item}
          field="context"
          className="mt-2 border-l-2 border-muted pl-3 font-serif text-sm italic text-muted-foreground"
        />
      )}
      <BilingualStem q={item} field="text" className="mt-2 font-serif text-[15px] leading-relaxed [&_.katex]:max-w-full" />
      {item.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={publicImageUrl(supabaseUrl, item.imageUrl)} alt="Question diagram" className="mt-3 max-h-60 w-auto rounded border" />
      )}

      {written ? null : item.format === "numeric" ? (
        /* JEE Section-B: no options to paint, so show the two values side by
           side. Rendered from the review row rather than re-derived here, so it
           cannot disagree with the verdict badge above it. */
        <dl className="mt-3 grid gap-2 sm:grid-cols-2">
          <div
            className={cn(
              "rounded-md border p-2 text-sm",
              item.verdict === 1 && "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/30",
              item.verdict === -1 && "border-red-400 bg-red-50 dark:bg-red-950/30"
            )}
          >
            <dt className="text-xs font-medium text-muted-foreground">Your answer</dt>
            <dd className="mt-0.5 font-mono text-base">
              {item.numericResponse === null ? (
                <span className="text-muted-foreground">Not answered</span>
              ) : (
                item.numericResponse
              )}
            </dd>
          </div>
          <div className="rounded-md border border-emerald-400 bg-emerald-50 p-2 text-sm dark:bg-emerald-950/30">
            <dt className="text-xs font-medium text-muted-foreground">Correct answer</dt>
            <dd className="mt-0.5 font-mono text-base">
              {item.correctNumeric === null ? (
                <span className="text-muted-foreground">—</span>
              ) : (
                formatNumericKey(item.correctNumeric, item.correctNumericMax)
              )}
            </dd>
          </div>
        </dl>
      ) : (
      <ul className="mt-3 space-y-1.5">
        {item.options.map((opt) => {
          // Grace questions have no valid key (NTA awarded all) — never paint an
          // option correct/wrong; just neutrally mark what the student picked.
          const isCorrect = !item.grace && opt.isCorrect;
          const isPicked = isMsq ? item.selectedLabels.includes(opt.label) : item.selectedLabel === opt.label;
          return (
            <li
              key={opt.label}
              className={cn(
                "flex items-start gap-2 rounded-md border p-2 text-sm",
                isCorrect && "border-emerald-400 bg-emerald-50 dark:bg-emerald-950/30",
                isPicked && !isCorrect && !item.grace && "border-red-400 bg-red-50 dark:bg-red-950/30",
                isPicked && item.grace && "border-amber-400 bg-amber-50 dark:bg-amber-950/30"
              )}
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">
                {opt.label}
              </span>
              <div className="min-w-0 flex-1 overflow-x-auto font-serif [&_.katex]:max-w-full">
                <BilingualOption q={item} opt={opt} />
              </div>
              {isCorrect && (
                <span className="shrink-0 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {/* A multiple-select answer can miss a correct option: say which were ticked. */}
                  {isMsq ? (isPicked ? "Correct, ticked" : "Correct, not ticked") : "Correct"}
                </span>
              )}
              {isPicked && !isCorrect && (
                <span className={cn("shrink-0 text-xs font-medium", item.grace ? "text-amber-700 dark:text-amber-400" : "text-red-700 dark:text-red-400")}>
                  {isMsq ? "Your tick" : "Your pick"}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      )}

      {/* The repeat line (2026-11-12): the review is after the mock, so it is no hint here. */}
      {item.repeat && !item.cancelledNote && (
        <div className="mt-3">
          <RepeatLineView
            line={item.repeat}
            questionId={item.questionId}
            from="mock_review"
            record={recordRepeat}
            correct={item.partial ? null : item.verdict === 1 ? true : item.verdict === -1 ? false : null}
          />
        </div>
      )}

      {item.solution && (
        <details className="mt-3 rounded-md border border-dashed bg-muted/20 p-3 text-sm">
          <summary className="cursor-pointer select-none font-sans text-xs font-medium text-brand-accent">{written ? "Show model answer" : "Show solution"}</summary>
          <div className="mt-2 font-serif">
            {/* Animated first where the question has a checked visual; Still is the block as before. */}
            <SolutionViews
              visual={item.solutionVisual}
              track={{ questionId: item.questionId, surface: "mock" }}
              solution={item.solution}
              header={null}
              still={
                <>
                  <BilingualSolution q={item} />
                  {item.solutionImageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={publicImageUrl(supabaseUrl, item.solutionImageUrl)} alt="Solution diagram" className="mt-3 max-h-60 w-auto rounded border" />
                  )}
                </>
              }
            />
          </div>
        </details>
      )}
      {/* Not on a grace question: it has no valid key to explain. */}
      {/* What they picked, entered or skipped, so V does not ask a skipper "which option did you pick?" (2026-10-24). */}
      {diagnose && (
        <div className="mt-3">
          <FindWhatsMissing questionId={item.questionId} source="mock" missedText={item.text} />
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        {!item.grace && (
          <AskVButton
            questionId={item.questionId}
            {...(item.format === "written" ? { chose: null, entered: null, skipped: false } : askedFromReview({ ...item, format: item.format }))}
            explainNow
            wrong={item.format === "mcq" && pickIsWrong(item.selectedLabel, item.options)}
          />
        )}
        {/* Reviewing a mock is where a wrong key is noticed (2026-12-04). */}
        <span className="ml-auto">
          <ReportQuestionDialog questionId={item.questionId} />
        </span>
      </div>
    </li>
  );
}

function VerdictBadge({ verdict, partial, marks }: { verdict: 1 | -1 | 0; partial: boolean; marks: number }) {
  // A multiple-select answer with some right options and no wrong one (partial credit).
  if (partial)
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-400">
        <CircleDot className="h-3.5 w-3.5" aria-hidden />
        Partly right (+{marks})
      </span>
    );
  if (verdict === 1)
    return <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"><Check className="h-3.5 w-3.5" aria-hidden />Correct</span>;
  if (verdict === -1)
    return <span className="inline-flex items-center gap-1 text-xs font-medium text-red-700 dark:text-red-400"><X className="h-3.5 w-3.5" aria-hidden />Wrong</span>;
  return <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground"><Minus className="h-3.5 w-3.5" aria-hidden />Skipped</span>;
}
