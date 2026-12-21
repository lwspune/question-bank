"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProfileChips from "@/components/ProfileChips";
import HowItWorks from "@/components/HowItWorks";
import { getExamBySlug, isExamSlug, type ExamSlug } from "@/lib/exam/examContext";
import WelcomeExamPicker from "./WelcomeExamPicker";
import FirstQuestionCard from "@/components/firstQuestion/FirstQuestionCard";
import { setExamCookie } from "@/lib/exam/examCookie";
import { STAGES, STAGE_LABELS, stagesForTier, type Stage } from "@/lib/profile/onboarding";
import { loopFor, showsLoopAfterWelcome, welcomeDestination } from "@/lib/education/howItWorks";

/**
 * Post-signup intent capture — the first "staggered" ask, now TWO screens.
 *
 * Screen 1: stage, then exam(s), SKIPPABLE. Since 2026-12-22 the exam part is
 * WelcomeExamPicker: once a class is picked it folds to one line, and the exam
 * question is a short board row and a short exam row for that class (from what
 * the class actually picks) plus a search over every exam, with Continue
 * pinned to the bottom. Before, 18-36 chips plus "Show all exams" pushed
 * Continue two screens down on a phone. On Continue we persist
 * + set the qb_exam cookie so /browse, notes and mocks personalise the same
 * second. Asked once — onboarded_at is stamped on both Continue and Skip.
 *
 * Screen 2 (2026-09-24, STUDENT_EDUCATION_SPEC.md §4 item 2): the three-step
 * loop for the exam they just chose, and one button into step 1 of it: 149 of
 * 193 mock-takers had used a mock and nothing else.
 *
 * WHO SEES SCREEN 2 (owner, 2026-11-13): only a student with no specific page
 * to go back to, where step 1 is the main button (showsLoopAfterWelcome). A
 * student who came from a chapter page or tapped a paper goes straight back to
 * it after screen 1. Until 2026-11-13 the Continue button refreshed the page,
 * the server then saw an onboarded student and redirected, so from 2026-09-24
 * nobody who picked an exam ever saw screen 2; only skippers did.
 *
 * `onboarded_at` is stamped by screen 1, so a student who closes the tab on
 * screen 2 is never asked the exam question again and simply misses the loop
 * once, the cheaper failure. See welcomeDestination() for the buttons.
 *
 * Screen 1 as a CONFIRM (2026-11-13): when the page they came from names an
 * exam (`guess`, lib/exam/examFromPath), screen 1 asks "Preparing for
 * MHT-CET?" with one button instead of class-then-exam chips. 35% of sign-ups
 * left screen 1 without an answer and 46% of students have no exam; they never
 * pick one later. The class stays, as one OPTIONAL row of only the classes that
 * fit the exam (stagesForTier: no "College / other" for MHT-CET; none shown for
 * a school or graduate exam, which has one): 95% gave it on the old screen, and
 * the GoPost leads feed, staff rosters and /me's stage nudge read it. "Choose a different exam" opens the old screen, empty.
 */
const STAGE_OPTIONS = STAGES.map((s) => ({ value: s, label: STAGE_LABELS[s] }));

export default function ExamOnboarding({
  next,
  guess,
  firstQuestion = false,
}: {
  next: string;
  /** The exam the page they came from names, to confirm; null asks cold. */
  guess: ExamSlug | null;
  /** Show one question after the exam step (experiment first-question, lib/firstQuestion/rules). */
  firstQuestion?: boolean;
}) {
  const guessed = guess && isExamSlug(guess) ? getExamBySlug(guess) : null;
  // The confirm view while there is a guess and they have not asked to choose.
  const [confirming, setConfirming] = useState(guessed !== null);
  // Only the classes that fit the exam (no "College / other" for MHT-CET); a
  // school or graduate exam has one, so its row is not shown at all.
  const confirmStages = guessed ? stagesForTier(guessed.tier) : [];
  const [exams, setExams] = useState<ExamSlug[]>([]);
  const [stage, setStage] = useState<Stage | null>(null);
  // The class chips fold into one line once a class is picked; Change opens them.
  const [changingClass, setChangingClass] = useState(false);
  const [submitting, setSubmitting] = useState<"continue" | "skip" | null>(null);
  // null = still on screen 1; a slug or "none" = screen 2 for that exam.
  const [primary, setPrimary] = useState<ExamSlug | "none" | null>(null);
  // The exam whose first question is on screen, before moving on.
  const [questionFor, setQuestionFor] = useState<ExamSlug | null>(null);

  function toggleExam(slug: ExamSlug) {
    setExams((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }

  async function save(targetExams: ExamSlug[], stageValue: Stage | null) {
    const res = await fetch("/api/profile/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetExams, stage: stageValue }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      primaryExam?: ExamSlug | null;
      error?: string;
    };
    if (!res.ok || !data.ok) throw new Error(data.error ?? "Could not save.");
    return data.primaryExam ?? null;
  }

  async function onContinue(targets: ExamSlug[]) {
    setSubmitting("continue");
    try {
      const chosen = await save(targets, stage);
      if (chosen && isExamSlug(chosen)) setExamCookie(chosen);
      toast.success("You're all set.");
      // No router.refresh() here (2026-11-13): it re-ran this page on the
      // server, which now saw an onboarded student and redirected to `next`,
      // so nobody who picked an exam ever saw screen 2 (from 2026-09-24).
      if (firstQuestion && chosen && isExamSlug(chosen)) setQuestionFor(chosen);
      else after(chosen && isExamSlug(chosen) ? chosen : "none");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save. Please try again.");
    } finally {
      setSubmitting(null);
    }
  }

  async function onSkip() {
    setSubmitting("skip");
    try {
      // Skip still stamps onboarded_at so we never ask again; the remaining
      // fields resurface later on the account profile, never as a nag.
      await save([], null);
    } catch {
      /* skipping should never block entry — swallow and continue */
    } finally {
      setSubmitting(null);
    }
    after("none");
  }

  /**
   * Where a student goes once screen 1 is answered: back to the specific page
   * they came from, with a full load so the header reads the new exam cookie
   * (what the old refresh was for), or on to screen 2 when they have nowhere
   * specific to go (showsLoopAfterWelcome, owner 2026-11-13).
   */
  function after(chosen: ExamSlug | "none") {
    const loop = loopFor(chosen === "none" ? null : getExamBySlug(chosen));
    if (showsLoopAfterWelcome(next, loop)) {
      setPrimary(chosen);
      return;
    }
    window.location.assign(next);
  }

  const busy = submitting !== null;

  if (primary !== null) {
    const exam = primary === "none" ? null : getExamBySlug(primary);
    const loop = loopFor(exam);
    const dest = welcomeDestination(next, loop);
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-12 sm:px-6">
        <div className="w-full max-w-lg rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
          <BrandMark />

          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Step 2 of 2</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            {loop.examLabel ? `How ${loop.examLabel} prep works here` : "How it works"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {loop.kind === "mock"
              ? "Three steps, about five minutes a day after the first sitting."
              : "Three habits that make the textbook stick."}
          </p>

          <div className="mt-6">
            <HowItWorks loop={loop} compact linkSteps={false} variant="list" />
          </div>

          <div className="mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:items-center">
            {/* w-full on a phone, flex-1 only from sm: in the stacked (column)
                row, flex-1 collapsed the button to its text height (~24 px). */}
            <Button asChild variant="brand" size="lg" className="h-12 w-full rounded-xl text-base sm:w-auto sm:flex-1">
              <Link href={dest.primary.href} prefetch={false}>
                {dest.primary.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="h-12 rounded-xl">
              <Link href={dest.secondary.href} prefetch={false}>
                {dest.secondary.label}
              </Link>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            This page is always at{" "}
            <Link href="/start" className="underline underline-offset-2">
              pyqvault.com/start
            </Link>
            .
          </p>
        </div>
      </main>
    );
  }

  // One real question from the exam just chosen; Continue (or no card) moves on.
  if (questionFor !== null) {
    const exam = questionFor;
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-12 sm:px-6">
        <div className="w-full max-w-2xl rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
          <BrandMark />
          <FirstQuestionCard
            request={{ place: "welcome", exam }}
            variant="welcome"
            onEmpty={() => after(exam)}
            onDone={() => after(exam)}
          />
        </div>
      </main>
    );
  }

  if (confirming && guessed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-12 sm:px-6">
        <div className="w-full max-w-lg rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
          <BrandMark />
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Step 1 of 2</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Preparing for {guessed.displayName}?</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            We&apos;ll put its questions, notes and past papers first. You can change this anytime.
          </p>
          <div className="mt-6">
            <Button
              type="button"
              variant="brand"
              size="lg"
              className="h-12 w-full rounded-xl text-base"
              disabled={busy}
              onClick={() => onContinue([guessed.slug])}
            >
              {submitting === "continue" ? "Saving…" : "Yes, continue"}
              {submitting !== "continue" && <ArrowRight className="h-4 w-4" aria-hidden />}
            </Button>
          </div>
          {confirmStages.length > 1 && (
            <div className="mt-7">
              <ProfileChips
                legend="Your class (optional)"
                legendStyle="question"
                options={confirmStages.map((s) => ({ value: s, label: STAGE_LABELS[s] }))}
                selected={stage ? [stage] : []}
                onToggle={(v) => setStage(stage === v ? null : (v as Stage))}
                disabled={busy}
              />
            </div>
          )}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setConfirming(false);
                setExams([]);
              }}
              className="rounded-sm text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
            >
              Choose a different exam
            </button>
            <Button type="button" variant="ghost" disabled={busy} onClick={onSkip}>
              {submitting === "skip" ? "…" : "Skip for now"}
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const showClassChips = stage === null || changingClass;
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-12 sm:px-6">
      <div className="w-full max-w-lg rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
        <BrandMark />

        <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Step 1 of 2</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Two quick questions</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We&apos;ll put your questions, notes and mocks first. You can change this anytime.
        </p>

        <div className="mt-7">
          {showClassChips ? (
            <ProfileChips
              legend="Which class are you in?"
              legendStyle="question"
              options={STAGE_OPTIONS}
              selected={stage ? [stage] : []}
              onToggle={(v) => {
                setStage(stage === v ? null : (v as Stage));
                setChangingClass(false);
              }}
              disabled={busy}
            />
          ) : (
            <div className="flex items-center justify-between gap-3 rounded-xl border bg-muted/40 px-4 py-2.5 text-sm">
              <span>
                Class: <span className="font-semibold">{STAGE_LABELS[stage]}</span>
              </span>
              <button
                type="button"
                disabled={busy}
                onClick={() => setChangingClass(true)}
                aria-label={`Change class (now ${STAGE_LABELS[stage]})`}
                className="rounded-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              >
                Change
              </button>
            </div>
          )}
        </div>

        {/* The short rows for the class, then search over every exam
            (WelcomeExamPicker, 2026-12-22). With no class yet, only search. */}
        <div className="mt-7">
          {stage === null && (
            <p className="mb-5 text-sm text-muted-foreground">Pick your class and we&apos;ll show the exams that fit it.</p>
          )}
          <WelcomeExamPicker stage={stage} selected={exams} onToggle={(v) => toggleExam(v as ExamSlug)} disabled={busy} />
        </div>

        {/* Pinned to the bottom of the screen while the card runs past it, so
            Continue is never a scroll away. The negative margins run the bar
            to the card's edges; the padding puts the content back. */}
        <div className="sticky bottom-0 -mx-6 -mb-6 mt-8 rounded-b-2xl border-t bg-card px-6 pb-6 pt-4 sm:-mx-8 sm:-mb-8 sm:px-8 sm:pb-8">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="brand"
              className="h-11 flex-1 rounded-xl"
              disabled={busy || exams.length === 0}
              onClick={() => onContinue(exams)}
            >
              {submitting === "continue" ? "Saving…" : exams.length > 0 ? `Continue · ${exams.length} picked` : "Continue"}
            </Button>
            <Button type="button" variant="ghost" className="h-11" disabled={busy} onClick={onSkip}>
              {submitting === "skip" ? "Skipping…" : "Skip for now"}
            </Button>
          </div>
          {/* A disabled button says nothing on its own. */}
          {exams.length === 0 && (
            <p className="mt-2 text-xs text-muted-foreground">Pick at least one exam to continue, or skip for now.</p>
          )}
        </div>
      </div>
    </main>
  );
}

/** The brand V and name (the open-book icon predated the V logo). */
function BrandMark() {
  return (
    <div className="mb-6 flex items-center gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static mark, as in HeaderBar */}
      <img src="/icons/mark-96.png" alt="" aria-hidden width={24} height={24} className="h-6 w-6 shrink-0" />
      <span className="text-sm font-semibold tracking-tight">PYQ Vault</span>
    </div>
  );
}
