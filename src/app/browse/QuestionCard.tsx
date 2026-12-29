"use client";

import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import QuietLink from "@/components/QuietLink";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  ImageIcon,
  Lightbulb,
  NotebookPen,
  Pencil,
  X,
} from "lucide-react";
import KatexRenderer from "@/components/math/KatexRenderer";
import { stripCodeFences } from "@/components/math/parseTableBlocks";
import BlockText from "@/components/math/BlockText";
import { cn } from "@/lib/utils";
import { optionMark } from "@/lib/questions/optionMark";
import { msqOptionMark, msqVerdict, msqVerdictLine } from "@/lib/questions/msq";
import { formatNumericKey } from "@/lib/questions/formatKey";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import ZoomableImage from "@/components/question/ZoomableImage";
import type { OptionRow, QuestionRow } from "@/lib/questions/query";
import { sourceTag } from "@/lib/questions/sourceTag";
import { DIFFICULTY_LABEL, DIFFICULTY_TEXT } from "@/lib/questions/difficultyPill";
import { trackFunnel, trackFunnelOnce } from "@/lib/analytics/trackFunnel";
import { useCart } from "@/lib/cart/CartProvider";
import CartToggle from "@/components/cart/CartToggle";
import type { QuestionResources } from "@/lib/links/questionResources";
import { useCardRevealMeter } from "@/components/reveal/useRevealMeter";
import { gradePick } from "@/lib/questions/bankVerdict";
import { shouldAutoOpenSolution } from "@/lib/questions/autoOpen";
import { toPickLabel, type PracticeSurface } from "@/lib/questions/practiceBatch";
import type { CardMark } from "@/lib/pyqs/chapterMarks";
import { useMobilePrompt } from "@/lib/profile/MobilePromptProvider";
import RevealSignInPrompt from "@/components/reveal/RevealSignInPrompt";
import RevealLockedLink from "@/components/reveal/RevealLockedLink";
import { RevealDailyLink, RevealDailyPrompt } from "@/components/reveal/RevealDailyLimit";
import RepeatLineView from "@/components/question/RepeatLineView";
import MomentLine from "@/components/reveal/MomentLine";
import FindWhatsMissingIfEligible from "@/components/diagnose/FindWhatsMissingIfEligible";
import BankTrapLine from "@/components/reveal/BankTrapLine";
import AskBox from "@/components/reveal/AskBox";
import { holdSolutionForAsk } from "@/lib/questions/askBox";
import { readVFeatures } from "@/lib/chat/useVExplain";
import BackFromNotesLine from "@/components/reveal/BackFromNotesLine";
import { dismissMoment } from "@/components/reveal/momentStore";
import { clearBackTrip, readBackTrip, saveBackTrip } from "@/components/reveal/backToQuestionStore";
import { questionAnchorId, returnsTo, type BackSource, type BackTrip } from "@/lib/browse/backToQuestion";
import PresentButton from "@/components/present/PresentButton";
import { fromQuestionRow } from "@/lib/present/viewModel";
import BookmarkButton from "./BookmarkButton";
import { buildBreadcrumb, type BreadcrumbFixed } from "./breadcrumb";
import ReportQuestionDialog from "./ReportQuestionDialog";
import AskVButton from "@/components/chat/AskVButton";
import { ItemStatChip, ItemStatDetail } from "./ItemStats";
import CancelledNotice from "@/components/question/CancelledNotice";
import SolutionViews from "@/components/visuals/SolutionViews";
import { stepsEligible } from "@/lib/steps/core";
import { altLangOf, hintVersions, optionVersions, solutionVersions, stemVersions } from "@/lib/i18n/bilingual";
import { useQuestionLang } from "@/lib/i18n/useQuestionLang";
import { singleItemStatKey, type ItemStatAggregate } from "@/lib/itemStats/types";
import SelfMarkButtons from "@/components/reveal/SelfMarkButtons";
import { HintButton, HintPanel, HINT_AFTER_MCQ, HINT_AFTER_OPEN, useCardHint } from "@/components/question/CardHint";
import { hintOutcome, showHintButton } from "@/lib/questions/cardHint";
import PreviewSpot, { focusIn } from "@/components/featurePreview/PreviewSpot";

type OptionLabel = OptionRow["label"];

/** Which page a chip tap came from, for the "resource-chips" readout. */
function chipPage(pathname: string | null): "browse" | "questions" | "other" {
  if (pathname?.startsWith("/questions")) return "questions";
  if (pathname?.startsWith("/browse")) return "browse";
  return "other";
}

export default function QuestionCard({
  question,
  index,
  canEdit,
  supabaseUrl,
  hideContext = false,
  includeExam = false,
  breadcrumbFixed,
  hideCart = false,
  resources,
  teachNotesHref = null,
  itemStats,
  surface = "bank",
  defaultExpanded = false,
  paperHref,
  pageHref: pageHrefProp,
  mark = null,
  teacherSite = false,
  flushOnPhone = false,
  compactTag = false,
  flashcardsAbove = false,
}: {
  question: QuestionRow;
  index: number;
  /** True when the viewer can edit questions (ADMIN or TEACHER per migration 0025). */
  canEdit: boolean;
  supabaseUrl: string;
  hideContext?: boolean;
  /** Surface the exam in the breadcrumb (used when no exam filter is active). */
  includeExam?: boolean;
  /** Levels the page already fixes, left off the path line (see buildBreadcrumb). */
  breadcrumbFixed?: BreadcrumbFixed;
  /**
   * Suppress the cart toggle + its in-cart ring. Set on surfaces where "Add to
   * paper" is meaningless because the question is already committed to a paper
   * (the paper editor) — the cart is a separate, global, localStorage selection
   * for building a DIFFERENT paper, so offering it there misleads.
   */
  hideCart?: boolean;
  /** Optional links to strategy guide + concept notes that explain this question's lever. */
  resources?: QuestionResources;
  /**
   * The notes page the card sits on (the notes drill panel, 2026-11-19): Teach me the idea opens it when the
   * card has no notes link of its own. Without it the button messaged V on the very notes page it explains.
   */
  teachNotesHref?: string | null;
  /**
   * Pooled student performance. STAFF ONLY — the page does not fetch it for
   * anyone else, and the RLS policy on `question_item_stats` refuses it
   * independently. Undefined means no usable evidence, which is the normal
   * case: ~2% of the bank clears the threshold today.
   */
  itemStats?: ItemStatAggregate;
  /** Which product this card is part of, for the reveal record. Every bank
   *  list is the default; the question of the day on /me passes "daily". */
  surface?: PracticeSurface;
  /** Open on first render: a lone card (the question of the day) has no list
   *  to scan, so a collapsed preview is just one more tap. */
  defaultExpanded?: boolean;
  /** The full past paper this question came from (lib/questions/paperLinks).
   *  Set, the source pill opens it; unset, the pill is plain text. */
  paperHref?: string;
  /** The question's own page (the question-page pilot, lib/questionPages). Set, the action row links it,
   *  in the HTML even while the card is closed, so a crawler finds the page from its chapter. */
  pageHref?: string;
  /** The viewer's own last answer here (a PYQs chapter page, 2026-12-04):
   *  right or wrong with the option picked, or only seen. Read after load. */
  mark?: CardMark | null;
  /**
   * On the teacher site (createquestionpaper.pyqvault.com): the card is a
   * question to pick for a paper. No bookmark, Ask V, notes chips or links to
   * www's pages, and answers open without the students' daily meter, recording
   * nothing as a student's practice.
   */
  teacherSite?: boolean;
  /**
   * The card sits inside a box that is already its frame (a PYQs chapter's
   * topic section, 2026-12-21): on a phone it loses its side lines, rounding
   * and shadow and runs edge to edge of that box, so the question is not a
   * card in a card. Desktop is unchanged.
   */
  flushOnPhone?: boolean;
  /**
   * The page already names the exam (a PYQs chapter, UI audit 2026-12-23): the
   * tag leaves the exam out, so "2020 · Q. 2(iv)" shows instead of being cut
   * off after the exam's name, and the number and difficulty sit beside it,
   * one row shorter. Off by default: a mixed page (/saved) needs the exam.
   */
  compactTag?: boolean;
  /** The list has one flashcards button above it (a PYQs topic): only staff keep the card's own icon. */
  flashcardsAbove?: boolean;
}) {
  const pageHref = teacherSite ? undefined : pageHrefProp;
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [showSolution, setShowSolution] = useState(false);
  // Click-to-reveal: every viewer (including admin) picks an option to
  // unlock the answer. Admins audit content via the Edit page.
  const [picked, setPicked] = useState<OptionLabel | null>(null);
  // Multiple-select (migration 0214): taps tick options, Check answer reveals. The check
  // spends a reveal like Show answer and sends no pick, so nothing reaches the drill or the
  // answer history, which are built on one letter (lib/questions/msq).
  const isMsq = question.questionFormat === "msq";
  const [ticks, setTicks] = useState<OptionLabel[]>([]);
  const [msqChecked, setMsqChecked] = useState(false);
  const revealed = isMsq ? msqChecked : picked !== null;
  // Subjective (free-response) and numeric (NAT) questions have no options.
  // Subjective's answer is the model answer in `solution`; numeric's answer is
  // the exact value in `numericAnswer`. Both reveal via the button below.
  const isSubjective = question.questionFormat === "subjective";
  const isNumeric = question.questionFormat === "numeric";
  const isOpenFormat = isSubjective || isNumeric;
  // Where a written answer's Understood / Review later is recorded: the bank
  // lists and the board readers, never the question of the day or a guide.
  const selfMarkSurface = !teacherSite && (surface === "bank" || surface === "board") ? surface : null;
  const cart = useCart();
  const inCart = !hideCart && cart.has(question.id);

  // Metered answer reveal: anon viewers get a few free reveals, then a sign-in
  // nudge. A question already revealed is free to re-open (no double-charge).
  // Projection view-model for the classroom overlay.
  const presentable = useMemo(() => fromQuestionRow(question), [question]);
  // Card-level: a reveal elsewhere on the page does not redraw this card.
  const studentMeter = useCardRevealMeter(surface, question.exam.name, question.id);
  const meter = useMemo(
    () => (teacherSite ? { ...studentMeter, locked: false, attemptReveal: async () => true } : studentMeter),
    [teacherSite, studentMeter]
  );
  const mobilePrompt = useMobilePrompt();
  // The Hint button (migration 0370): before an answer only; answering closes it (lib/questions/cardHint).
  const cardHint = useCardHint({ questionId: question.id, from: "card", exam: question.exam.name });
  // The Hint preview (lib/featurePreview): anchored on the card's action row, where Hint is first.
  const actionRowRef = useRef<HTMLDivElement>(null);
  // "How did you get it?" (lib/questions/askBox): a wrong first pick on a bank MCQ asks before the solution opens.
  const [askHeld, setAskHeld] = useState(false);
  const [revealBlocked, setRevealBlocked] = useState(false);
  // Re-keys the prompt on every refused tap so it visibly replays.
  const [blockedTaps, setBlockedTaps] = useState(0);
  // A signed-in student's new answer waits on the server (claim_reveal,
  // migration 0228); a second tap meanwhile does nothing.
  const [revealPending, setRevealPending] = useState(false);
  const pendingRef = useRef(false);
  // The tap the limit refused, re-run once the 7-day pass is activated (0273).
  const retryRef = useRef<(() => void) | null>(null);
  async function tryReveal(chose?: OptionLabel): Promise<boolean> {
    if (pendingRef.current) return false;
    // The page reads the key by the SAME rule the server grades by, for the
    // "right in a row" message only; the recorded verdict is the server's.
    const pickLabel = chose ? toPickLabel(chose) : null;
    const pick = pickLabel ? { label: pickLabel, correct: pickIsCorrect(pickLabel) } : undefined;
    pendingRef.current = true;
    setRevealPending(true);
    let allowed: boolean;
    try {
      allowed = await meter.attemptReveal(question.id, pick, question.chapter.name);
    } finally {
      pendingRef.current = false;
      setRevealPending(false);
    }
    if (allowed) {
      setRevealBlocked(false);
      // Engagement signal for the soft mobile prompt (no-op unless signed-in
      // without a mobile; fires only once, at the reveal threshold).
      if (!teacherSite) mobilePrompt.notifyReveal();
      return true;
    }
    setRevealBlocked(true);
    setBlockedTaps((n) => n + 1);
    return false;
  }
  async function pickOption(label: OptionLabel) {
    // The tapped option travels with the reveal so the server can grade it.
    // Not for a cancelled question: no option is right, so there is no verdict
    // to record (the server refuses it too; this keeps the request honest).
    const first = picked === null;
    retryRef.current = () => void pickOption(label);
    if (!(await tryReveal(cancelled ? undefined : label))) return;
    setPicked(label);
    if (first) cardHint.answered(hintOutcome({ picked: true, correct: pickIsCorrect(label) }));
    // A wrong FIRST pick opens the solution at once (lib/questions/autoOpen), unless the card asks
    // how they got it first (lib/questions/askBox). Later taps only move the pick and leave the
    // solution as the student set it.
    // The switch is read only here, at a signed-in wrong pick, so a signed-out page asks for nothing
    // (V's window has usually fetched it already: one request per page load).
    const wrongFirst = first && !showSolution && meter.signedIn && surface === "bank" && pickIsCorrect(label) === false;
    const hold =
      wrongFirst &&
      holdSolutionForAsk({
        surface,
        signedIn: meter.signedIn,
        switchOn: (await readVFeatures()).askBox,
        mcq: !isMsq && !isOpenFormat,
        correct: pickIsCorrect(label),
        cancelled,
        teacherSite,
        paperEditor: hideCart,
      });
    if (hold) setAskHeld(true);
    if (
      !hold &&
      first &&
      !showSolution &&
      shouldAutoOpenSolution({
        picked: true,
        isCorrect: pickIsCorrect(label),
        hasSolution: Boolean(question.solution),
        cancelled,
      })
    ) {
      openSolution();
    }
  }
  function toggleTick(label: OptionLabel) {
    if (msqChecked) return;
    setTicks((t) => (t.includes(label) ? t.filter((l) => l !== label) : [...t, label].sort()));
  }
  async function checkMsq() {
    if (ticks.length === 0) return;
    retryRef.current = () => void checkMsq();
    if (!(await tryReveal())) return;
    setMsqChecked(true);
    const right = msqVerdict(ticks, correctLabels).kind === "all";
    cardHint.answered(hintOutcome({ picked: true, correct: right }));
    if (!right && !showSolution && question.solution && !cancelled) openSolution();
  }
  const correctLabels = question.options.filter((o) => o.isCorrect).map((o) => o.label);
  const pathname = usePathname();
  // The Strategy chip left the card on 2026-11-11 (0.6% of cards tapped it in 30 days; the
  // /questions page header still links the guide). Concept notes stays (2.7%).
  const hasChips = Boolean(resources?.notes);

  // "Back to your question" (lib/browse/backToQuestion): a notes link from this card saves
  // the way back, and on return the card shows the answer it showed when it was left.
  const [backFromNotes, setBackFromNotes] = useState<BackTrip | null>(null);
  function leaveForNotes(notesHref: string, source: BackSource, offer?: { subtopic: string; easierId: string | null }) {
    saveBackTrip({
      questionId: question.id,
      notesHref,
      source,
      answer: { picked, ticks, checked: msqChecked, showSolution },
      subtopic: offer?.subtopic ?? null,
      easierId: offer?.easierId ?? null,
    });
  }
  useEffect(() => {
    if (surface !== "bank") return;
    const trip = readBackTrip();
    if (!trip || !returnsTo(trip, question.id, window.location)) return;
    clearBackTrip();
    const labels = new Set<string>(question.options.map((o) => o.label));
    const a = trip.answer;
    setExpanded(true);
    if (a.picked && labels.has(a.picked)) setPicked(a.picked as OptionLabel);
    const ticked = a.ticks.filter((l) => labels.has(l)) as OptionLabel[];
    if (ticked.length > 0) {
      setTicks(ticked);
      setMsqChecked(a.checked);
    }
    if (a.showSolution) setShowSolution(true);
    // After Teach me the idea the offer has done its job: the card asks for one more try instead.
    if (trip.source === "offer") dismissMoment(question.id);
    setBackFromNotes(trip);
    trackFunnel("back_to_question_restored", { from: trip.source, how: trip.viaPill ? "pill" : "back" });
    requestAnimationFrame(() => {
      document.getElementById(questionAnchorId(question.id))?.scrollIntoView({ block: "start" });
    });
    // Once, on arrival: a later answer on this card is its own.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  async function toggleSolution() {
    if (showSolution) {
      setShowSolution(false);
      return;
    }
    retryRef.current = () => void toggleSolution();
    if (await tryReveal()) {
      openSolution();
      // The answer opened before any pick: after a hint, that is its outcome.
      if (picked === null && !msqChecked) cardHint.answered("solution");
    }
  }
  function openSolution() {
    setShowSolution(true);
    if (hasChips) trackFunnelOnce("resource_chips_shown", question.id, { page: chipPage(pathname) });
  }
  /** The page's reading of the key, by the server's rule; null if ungradable. */
  function pickIsCorrect(label: OptionLabel): boolean | null {
    // A single pick is A-E; an F exists only on multiple-select rows, which send no pick.
    const pickLabel = toPickLabel(label);
    if (!pickLabel) return null;
    return (
      gradePick(pickLabel, {
        format: question.questionFormat ?? null,
        cancelled,
        options: question.options.map((o) => ({ label: o.label, isCorrect: o.isCorrect })),
      })?.correct ?? null
    );
  }

  // Free reveals spent and this answer not yet seen: show the wall up front.
  const locked = meter.locked && !revealed && !showSolution;
  // The locked link stands in for a reveal button; once a refused option tap
  // has shown the prompt (which carries its own Sign in), one link is enough.
  // Signed in, a lock can only be today's free-answer limit (migration 0134).
  const lockedLink =
    locked && !revealBlocked ? (
      meter.signedIn ? (
        <RevealDailyLink surface={surface} />
      ) : (
        <RevealLockedLink surface={surface} examName={question.exam.name} />
      )
    ) : null;

  const breadcrumb = buildBreadcrumb(question, { includeExam, fixed: breadcrumbFixed });

  // Printed-language choice (MPSC papers carry Marathi). Shared page-wide; an
  // English-only question ignores it and renders exactly as before.
  // The switch itself lives once in the /browse header (QuestionLangSwitch).
  const [langPref] = useQuestionLang(altLangOf(question));
  const stems = stemVersions(question, langPref);
  const solutions = solutionVersions(question, langPref);
  // Officially cancelled (migration 0119): no option is correct, so a pick is
  // never painted right or wrong — the notice says why instead.
  const cancelled = Boolean(question.cancelledNote);
  // The box stays while the pick is wrong; the trap line and Find what's missing wait for the solution.
  const askActive = askHeld && picked !== null && pickIsCorrect(picked) === false;
  const askWaiting = askActive && !showSolution;

  function toggleExpanded() {
    setExpanded((v) => {
      if (v) {
        // Collapsing — reset interactive state so the next expand is a
        // fresh attempt for self-testing.
        setPicked(null);
        setShowSolution(false);
        setRevealBlocked(false);
      }
      return !v;
    });
  }

  const tag = sourceTag(question, { withExam: !compactTag });
  const hintPanelId = `hint-${question.id}`;
  const hintVisible = showHintButton({
    hint: question.hint,
    answered: revealed || showSolution,
    cancelled,
    staffOnly: Boolean(teacherSite || hideCart),
    surface,
  });
  const toggleLabel = isNumeric
    ? showSolution ? "Hide answer" : "Show answer"
    : isSubjective
      ? showSolution ? "Hide model answer" : "Show model answer"
      : showSolution ? "Hide solution" : "Solution";
  const hasToggle = isNumeric || Boolean(question.solution);
  const pillClass = cn(
    "inline-flex max-w-full items-center rounded-full px-2 py-0.5 text-xs font-semibold sm:px-2.5",
    tag.kind === "pyq" ? "bg-brand-accent/10 text-brand-accent" : "bg-muted text-muted-foreground"
  );
  const headerInner = (
    <>
      <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
        {paperHref ? (
          <Link
            href={paperHref}
            prefetch={false}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Open the full paper: ${tag.label}`}
            title={tag.detail}
            className={cn(pillClass, "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2")}
          >
            <span className="truncate">{tag.label}</span>
          </Link>
        ) : (
          <span className={pillClass} title={tag.detail}>
            <span className="truncate">{tag.label}</span>
          </span>
        )}
        <ItemStatChip agg={itemStats} />
      </span>
      {/* Hidden on phones: there the tag pills need the width (the
          difficulty pill was wrapping to a line of its own), and the
          question text below is itself the open/close control. */}
      <ChevronDown
        className={cn(
          "hidden h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 sm:block",
          expanded && "rotate-180"
        )}
        aria-hidden
      />
    </>
  );

  const numberAndDifficulty = (
    <>
      <span className="tabular-nums text-muted-foreground/80">#{index}</span>
      <span aria-hidden> · </span>
      <span className={cn("font-semibold", DIFFICULTY_TEXT[question.difficulty])}>
        {DIFFICULTY_LABEL[question.difficulty]}
      </span>
    </>
  );
  // The line under the tag, its parts joined by " · ". With compactTag the
  // number and difficulty sit in the tag row instead, and the line shows only
  // when something else is left on it.
  const metaParts: ReactNode[] = [];
  if (!compactTag) metaParts.push(numberAndDifficulty);
  if (mark) metaParts.push(<MarkText mark={mark} />);
  if (cardHint.used && (revealed || showSolution)) metaParts.push(<span className="font-semibold text-brand-accent">with a hint</span>);
  if (question.imageUrl)
    metaParts.push(
      <>
        <ImageIcon className="inline h-3.5 w-3.5 align-[-2px]" aria-hidden />
        <span className="sr-only">Has image</span>
      </>
    );
  if (breadcrumb) metaParts.push(breadcrumb);

  return (
    <div
      id={questionAnchorId(question.id)}
      className={cn(
        "scroll-mt-20 overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:border-primary/30 hover:shadow-md",
        flushOnPhone && "max-sm:rounded-none max-sm:border-0 max-sm:shadow-none max-sm:hover:shadow-none",
        inCart && "border-primary/60 ring-2 ring-primary/20"
      )}
    >
      {/* Card layout (2026-10-04): a TAG row (where the question is from +
          difficulty), the subject path in full, then the question. The tag is
          sourceTag(): past papers in brand blue with their sitting and number;
          textbook and practice questions in grey, and a practice question
          never shows a number that could pass for a paper's. */}
      <div className="p-3 sm:p-4">
        <div className="flex items-center gap-1">
          {/* With a paper to open, the source pill is a link (2026-10-10), and a
              link cannot sit inside a button, so this row becomes a plain tap
              area with the same look. Keyboard and screen-reader users toggle
              through the question text below, the same control with the same
              label. */}
          {paperHref ? (
            <div onClick={toggleExpanded} className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded py-0.5 text-left">
              {headerInner}
            </div>
          ) : (
            <button
              type="button"
              onClick={toggleExpanded}
              aria-expanded={expanded}
              aria-label={expanded ? "Collapse question" : "Expand question"}
              className="flex min-w-0 flex-1 items-center gap-2 rounded py-0.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {headerInner}
            </button>
          )}
          {compactTag && (
            <span className="shrink-0 whitespace-nowrap px-1 text-xs text-muted-foreground">{numberAndDifficulty}</span>
          )}
          <PresentButton question={presentable} order={index} surface={surface} staffOnly={flashcardsAbove} />
          {!teacherSite && <BookmarkButton questionId={question.id} />}
          {!hideCart && <CartToggle questionId={question.id} />}
        </div>

        {/* Difficulty and the image mark sit on this line since 2026-11-10: in
            the tag row above they pushed the difficulty pill onto a line of its
            own on a phone, beside the three buttons. */}
        {metaParts.length > 0 && (
          <p className="mt-1.5 text-xs text-muted-foreground">
            {metaParts.map((part, i) => (
              <Fragment key={i}>
                {i > 0 && <span aria-hidden> · </span>}
                {part}
              </Fragment>
            ))}
          </p>
        )}

        <button
          type="button"
          onClick={toggleExpanded}
          aria-expanded={expanded}
          aria-label={expanded ? "Collapse question" : "Expand question"}
          className="-mx-1 mt-2 block w-[calc(100%+0.5rem)] rounded px-1 text-left transition-colors [@media(hover:hover)]:hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <div
            className={cn(
              "font-serif text-base leading-relaxed",
              !expanded ? "line-clamp-2" : "overflow-x-auto [&_.katex]:max-w-full"
            )}
          >
            {expanded ? (
              <div className="space-y-2">
                {stems.map((v, i) => (
                  <div
                    key={v.lang}
                    lang={v.lang}
                    className={cn(i > 0 && "border-t border-dashed pt-2 text-muted-foreground")}
                  >
                    <BlockText text={v.text} />
                  </div>
                ))}
              </div>
            ) : (
              <span lang={stems[0].lang}>
                {/* The two-line preview drops a code fence's ``` lines and keeps the code. */}
                <KatexRenderer text={stripCodeFences(stems[0].text)} />
              </span>
            )}
          </div>
        </button>
      </div>

      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-200 ease-out",
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className={cn("space-y-3 px-3 pb-3 font-serif sm:px-4 sm:pb-4", expanded && "animate-fade-in-up")}>
            {itemStats && (
              <div className="pt-1">
                <ItemStatDetail
                  agg={itemStats}
                  keyLabel={singleItemStatKey(question.options)}
                  optionLabels={question.options.map((o) => o.label)}
                />
              </div>
            )}

            {!hideContext &&
              stems
                .filter((v) => v.context)
                .map((v) => (
                  <div key={v.lang} lang={v.lang} className="text-sm italic text-muted-foreground">
                    <BlockText text={v.context!} />
                  </div>
                ))}

            {question.imageUrl && (
              <div>
                <ZoomableImage
                  src={publicImageUrl(supabaseUrl, question.imageUrl)}
                  alt="Question diagram"
                  className="max-h-64 w-auto rounded border"
                />
              </div>
            )}

            {cancelled && <CancelledNotice note={question.cancelledNote!} alt={altLangOf(question)} />}

            {!isOpenFormat && (
            <ol className="space-y-2">
              {question.options.map((opt) => {
                const isPickedByUser = isMsq ? ticks.includes(opt.label) : picked === opt.label;
                const msqMark = isMsq
                  ? msqOptionMark({ checked: msqChecked, ticked: isPickedByUser, isCorrect: opt.isCorrect, cancelled })
                  : null;
                const mark = isMsq
                  ? msqMark === "right" || msqMark === "missed" ? "correct" : msqMark === "wrong" ? "wrong" : "none"
                  : optionMark({ revealed, picked: isPickedByUser, isCorrect: opt.isCorrect, cancelled });
                const missed = msqMark === "missed";
                const tickedBeforeCheck = isMsq && !msqChecked && isPickedByUser;
                const showCorrect = mark === "correct";
                const showWrong = mark === "wrong";
                // Once answered, the options that are neither the key nor the
                // pick step back, so the eye goes straight to the result.
                const dimmed = revealed && mark === "none";

                const optionContent = (
                  <>
                    <span
                      className={cn(
                        "inline-flex h-7 w-7 shrink-0 items-center justify-center font-sans text-xs font-bold",
                        // Square markers say "tick boxes": more than one may be right.
                        isMsq ? "rounded-md" : "rounded-full",
                        // A missed MSQ option is right but was NOT ticked: outlined, so it never
                        // looks like a tick the student made.
                        showCorrect && missed
                          ? "border-2 border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-300"
                          : showCorrect
                          ? "bg-emerald-600 text-white"
                          : showWrong
                            ? "bg-red-600 text-white"
                            : tickedBeforeCheck
                              ? "bg-brand text-white"
                              : "bg-brand-accent/10 text-brand-accent"
                      )}
                    >
                      {(showCorrect && !missed) || tickedBeforeCheck ? <Check className="h-4 w-4" aria-hidden /> : opt.label}
                      {((showCorrect && !missed) || tickedBeforeCheck) && <span className="sr-only">{opt.label}</span>}
                    </span>
                    <div className="min-w-0 flex-1 overflow-x-auto [&_.katex]:max-w-full">
                      {optionVersions(question, opt, langPref).map((v, i) => (
                        <div key={v.lang} lang={v.lang} className={cn(i > 0 && "text-xs text-muted-foreground")}>
                          <KatexRenderer text={v.text} />
                        </div>
                      ))}
                    </div>
                    {showCorrect && (
                      <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        <Check className="h-3.5 w-3.5" aria-hidden />
                        {missed ? "Missed" : "Correct"}
                      </span>
                    )}
                    {showWrong && (
                      <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-semibold text-red-700 dark:text-red-300">
                        <X className="h-3.5 w-3.5" aria-hidden />
                        Your pick
                      </span>
                    )}
                  </>
                );

                return (
                  <li
                    key={opt.label}
                    className={cn(
                      "overflow-hidden rounded-xl border-[1.5px] bg-card transition-colors",
                      showCorrect && !missed && "border-emerald-400 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-500/10",
                      missed && "border-dashed border-emerald-500 dark:border-emerald-400",
                      showWrong && "border-red-400 bg-red-50 dark:border-red-500 dark:bg-red-500/10",
                      dimmed && "opacity-60"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => (isMsq ? toggleTick(opt.label) : pickOption(opt.label))}
                      aria-pressed={isPickedByUser}
                      aria-busy={revealPending || undefined}
                      className={cn(
                        "flex w-full items-center gap-3 px-3 py-2.5 text-left text-[15px] transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                        revealPending && "cursor-wait"
                      )}
                    >
                      {optionContent}
                    </button>
                    {opt.imageUrl && (
                      <div className="px-3 pb-2.5">
                        <div className="ml-10">
                          <ZoomableImage
                            src={publicImageUrl(supabaseUrl, opt.imageUrl)}
                            alt={`Option ${opt.label} image`}
                            className="max-h-32 w-auto rounded border bg-background"
                          />
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
            )}
            {isMsq && !cancelled && !locked &&
              (msqChecked ? (
                <p role="status" className="font-sans text-sm font-medium text-foreground">
                  {msqVerdictLine(msqVerdict(ticks, correctLabels))}
                </p>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 font-sans">
                  <p className="text-xs text-muted-foreground">More than one option may be right. Select all that apply.</p>
                  <button
                    type="button"
                    onClick={checkMsq}
                    disabled={ticks.length === 0}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Check answer
                  </button>
                </div>
              ))}
            {/* No "tap an option" hint: the options read as buttons. The one
                line that stays is the signed-out wall, because there a tap does
                nothing and, unexplained, earns repeated angry taps. */}
            {/* Signed in, the daily wall's box says "more tomorrow" itself once it shows. */}
            {!isOpenFormat && !revealed && !cancelled && locked && !(meter.signedIn && revealBlocked) && (
              <p className="text-center font-sans text-xs text-muted-foreground">
                {meter.signedIn
                  ? "You've opened today's free answers. More tomorrow."
                  : "Sign in free to check answers."}
              </p>
            )}

            {revealBlocked &&
              !revealed &&
              (meter.signedIn ? (
                <RevealDailyPrompt key={blockedTaps} surface={surface} onUnlocked={() => retryRef.current?.()} />
              ) : (
                <RevealSignInPrompt key={blockedTaps} surface={surface} />
              ))}

            {/* The repeat line (2026-11-12): after the answer only, never before
                (it would be a hint). Rows carry it only where the loader asked. */}
            {question.repeat && !cancelled && (revealed || (isOpenFormat && showSolution)) && (
              <RepeatLineView
                line={question.repeat}
                questionId={question.id}
                from="card"
                record={meter.signedIn ? "all" : "none"}
                correct={picked ? correctLabels.includes(picked) : null}
              />
            )}

            {/* The common trap (lib/questions/commonTrap): after a wrong bank answer
                that picked the option most other students who miss it pick. */}
            {askActive && picked !== null && (
              <AskBox
                questionId={question.id}
                chose={picked}
                hasSolution={Boolean(question.solution)}
                solutionOpen={showSolution}
                onShowSolution={openSolution}
              />
            )}

            {surface === "bank" && revealed && !askWaiting && <BankTrapLine questionId={question.id} />}

            {/* The one line under a bank answer (lib/questions/teachingMoment):
                at most one teaching moment, chosen by the practice route. */}
            {surface === "bank" && revealed && (
              <MomentLine
                questionId={question.id}
                hasSolution={Boolean(question.solution)}
                notesHref={resources?.notes?.href ?? teachNotesHref ?? null}
                onTeach={(offer) => resources?.notes && leaveForNotes(resources.notes.href, "offer", offer)}
              />
            )}
            {/* Find what's missing (lib/diagnose): after a wrong pick on a bank MCQ, where a
                check exists for it. Not in the paper editor (hideCart) or on the teacher site. */}
            {surface === "bank" &&
              !teacherSite &&
              !hideCart &&
              !isMsq &&
              !isOpenFormat &&
              !cancelled &&
              picked !== null &&
              !correctLabels.includes(picked) &&
              !askWaiting && (
                <FindWhatsMissingIfEligible questionId={question.id} source="bank" missedText={question.text} />
              )}
            {backFromNotes && <BackFromNotesLine trip={backFromNotes} />}

            {isSubjective && !question.solution && (
              <p className="text-xs italic text-muted-foreground">Model answer coming soon.</p>
            )}

            {hintVisible && cardHint.open && question.hint && (
              <HintPanel id={hintPanelId} hints={hintVersions(question, langPref)} after={isOpenFormat ? HINT_AFTER_OPEN : HINT_AFTER_MCQ} />
            )}

            {showSolution && (isNumeric || question.solution) && (
              <div className="rounded-xl border border-brand-accent/20 bg-brand-accent/5 p-3 text-sm motion-safe:animate-fade-in-up sm:p-4">
                {/* Animated first where the question has a checked visual, with
                    a switch to Still: the block below, exactly as before. */}
                <SolutionViews
                  visual={question.solutionVisual}
                  track={{ questionId: question.id, surface }}
                  steps={stepsEligible(question.exam.name, question.subject.name)}
                  solution={question.solution}
                  header={
                    <p className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wide text-brand-accent">
                      <Lightbulb className="h-3.5 w-3.5" aria-hidden />
                      {isNumeric ? "Answer" : isSubjective ? "Model answer" : "Solution"}
                    </p>
                  }
                  lead={
                    isNumeric && (
                      <p className="mt-1.5 font-sans">
                        <span className="text-lg font-semibold tabular-nums">
                          {formatNumericKey(question.numericAnswer ?? null, question.numericAnswerMax ?? null)}
                        </span>
                      </p>
                    )
                  }
                  still={
                    <>
                      {question.solution && (
                        /* BlockText (not KatexRenderer) so a GFM pipe-table in a
                           solution, e.g. a truth table, renders as a real <table>. */
                        <div className="mt-1.5 space-y-2">
                          {isNumeric ? (
                            <BlockText text={question.solution} solution />
                          ) : (
                            solutions.map((v, i) => (
                              <div key={v.lang} lang={v.lang} className={i > 0 ? "border-t border-dashed pt-2" : undefined}>
                                <BlockText text={v.text} solution />
                              </div>
                            ))
                          )}
                        </div>
                      )}
                      {question.solutionImageUrl && (
                        <div className="pt-3">
                          <ZoomableImage
                            src={publicImageUrl(supabaseUrl, question.solutionImageUrl)}
                            alt="Solution diagram"
                            className="max-h-64 w-auto rounded border"
                          />
                        </div>
                      )}
                    </>
                  }
                />
              </div>
            )}

            {/* Understood / Review later under a written model answer
                (lib/questions/selfMark). Not in the paper editor, the one
                surface that hides the cart: staff there are building a paper,
                not studying. */}
            {isSubjective && showSolution && question.solution && selfMarkSurface && !hideCart && (
              <SelfMarkButtons questionId={question.id} surface={selfMarkSurface} />
            )}

            {/* The concept notes chip: SHOWN only with the solution, but always
                in the HTML, an internal link to /notes on the crawlable
                /questions pages (growth registry "internal-links"). The
                Strategy chip beside it was retired 2026-11-11 ("resource-chips"):
                the page header links the guide once. */}
            {hasChips && (
              // The `hidden` CLASS, not the attribute: a `flex` class outranks the
              // [hidden] browser style, so the attribute left the chips showing.
              // Wraps: three chips on one phone line cut every label to "Conc…".
              <div className={cn("min-w-0 flex-wrap items-center gap-1.5 font-sans text-xs", showSolution ? "flex" : "hidden")}>
                {resources?.notes && (
                  <ResourceChip
                    href={resources.notes.href}
                    label={resources.notes.label.replace(/^Concept:\s*/, "")}
                    title={resources.notes.label}
                    page={chipPage(pathname)}
                    onFollow={() => resources.notes && leaveForNotes(resources.notes.href, "chip")}
                  />
                )}
              </div>
            )}

            {/* One action row: the solution toggle on the left, Report (and
                Edit, for staff) and the question page on the right. One line on
                a phone (owner, 2026-12-26): Hint and Solution drop their icons,
                the question page is an icon, and a longer label scrolls the
                line sideways. The -m/p pairs leave room for the focus rings,
                which a scrolling box would cut off. */}
            <div className="border-t pt-3 font-sans">
              <div ref={actionRowRef} className="flex flex-wrap items-center gap-1.5 max-sm:-m-1 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:p-1 max-sm:[scrollbar-width:none] max-sm:[&>*]:shrink-0">
                {hintVisible && <HintButton open={cardHint.open} onClick={cardHint.toggle} panelId={hintPanelId} className="px-2.5 max-sm:[&_svg]:hidden" />}
                {hasToggle &&
                  (locked ? (
                    lockedLink
                  ) : (
                    <button
                      type="button"
                      onClick={toggleSolution}
                      aria-label={toggleLabel}
                      aria-expanded={showSolution}
                      aria-busy={revealPending || undefined}
                      className={cn(
                        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border bg-card px-2.5 py-1.5 text-sm font-semibold text-foreground shadow-none transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 max-sm:[&_svg]:hidden",
                        revealPending && "cursor-wait"
                      )}
                    >
                      <span className="sm:hidden">{showSolution ? "Hide" : toggleLabel.replace(/^Show (.)/, (_, c: string) => c.toUpperCase())}</span>
                      <span className="max-sm:hidden">{toggleLabel}</span>
                      {showSolution ? <ChevronUp className="h-4 w-4" aria-hidden /> : <ChevronDown className="h-4 w-4" aria-hidden />}
                    </button>
                  ))}
                {!teacherSite && <AskVButton questionId={question.id} chose={picked} wrong={picked !== null && pickIsCorrect(picked) === false} plain className="px-2.5" />}
                <div className="ml-auto flex items-center gap-1.5">
                  {canEdit && (
                    <Link
                      href={`/dashboard/questions/${question.id}/edit`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                    >
                      <Pencil className="h-3 w-3" aria-hidden />
                      Edit question
                    </Link>
                  )}
                  <ReportQuestionDialog questionId={question.id} iconOnly />
                  {pageHref && (
                    /* Quiet: a chapter page holds 50 cards, and a preloaded question page is a live render. */
                    <QuietLink
                      href={pageHref}
                      title="Question page"
                      aria-label="Open this question on its own page"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-sm font-medium max-sm:h-9 max-sm:w-8 max-sm:justify-center max-sm:px-0 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <FileText className="h-4 w-4" aria-hidden />
                      <span className="max-sm:sr-only">Question page</span>
                    </QuietLink>
                  )}
                </div>
            </div>
              <PreviewSpot
                feature="hint"
                anchorRef={actionRowRef}
                available={hintVisible && !teacherSite}
                done={cardHint.used || picked !== null || showSolution}
                onGotIt={() => focusIn(actionRowRef.current?.querySelector(`[aria-controls="${hintPanelId}"]`))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResourceChip({
  href,
  label,
  title,
  page,
  onFollow,
}: {
  href: string;
  label: string;
  title: string;
  page: "browse" | "questions" | "other";
  /** Saves the way back before the notes open (lib/browse/backToQuestion). */
  onFollow: () => void;
}) {
  const onClick = () => {
    onFollow();
    trackFunnel("resource_chips_click", { chip: "notes", page });
  };
  return (
    <Link
      href={href}
      title={title}
      onClick={onClick}
      className="group inline-flex min-w-0 shrink items-center gap-1 rounded-full border border-input bg-card px-2.5 py-1 font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
    >
      <NotebookPen className="h-3 w-3 shrink-0" aria-hidden />
      <span className="truncate">{label}</span>
      <ArrowUpRight
        className="h-3 w-3 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
    </Link>
  );
}


/** "Right (B)" / "You chose B" / "Answer seen": the viewer's own last answer on this question. */
function MarkText({ mark }: { mark: CardMark }) {
  if (mark.kind === "seen") return <span className="font-semibold">Answer seen</span>;
  if (mark.kind === "right")
    return (
      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
        <Check className="mr-0.5 inline h-3.5 w-3.5 align-[-2px]" aria-hidden />
        Right{mark.chose ? ` (${mark.chose})` : ""}
      </span>
    );
  return (
    <span className="font-semibold text-rose-700 dark:text-rose-400">
      <X className="mr-0.5 inline h-3.5 w-3.5 align-[-2px]" aria-hidden />
      {mark.chose ? `You chose ${mark.chose}` : "Wrong"}
    </span>
  );
}
