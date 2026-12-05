/**
 * Pure onboarding helpers for STUDENT ACCOUNTS — the "intent capture" step shown
 * once right after sign-up (target exam(s) + stage). No I/O; unit-tested in
 * tests/profile-onboarding.test.ts. Sibling of mobile.ts: same "ask once, then
 * never again" shape, but the gate signal here is `onboarded_at` (set on BOTH
 * Continue and Skip) rather than a stored value.
 */
import { isExamSlug, TIER_LABELS, type ExamSlug, type ExamTier } from "@/lib/exam/examContext";

/** The self-reported stage of preparation. Closed set — mirrored by the DB
 *  CHECK on student_profiles.stage (migration 0048). */
export const STAGES = ["class-9-10", "class-11", "class-12", "dropper", "college"] as const;
export type Stage = (typeof STAGES)[number];

/** Human labels for the stage chips (shared by /welcome + /account). */
export const STAGE_LABELS: Record<Stage, string> = {
  // The school tier's label (2026-12-05, was "Class 9–10"): the stage also
  // covers Class 4-8 scholarship and Sainik entrances. The stored value
  // stays `class-9-10` (migration 0048's CHECK); only the words changed.
  "class-9-10": TIER_LABELS.school,
  "class-11": "Class 11",
  "class-12": "Class 12",
  dropper: "Repeating a year",
  college: "College / other",
};

const STAGE_SET = new Set<string>(STAGES);

/**
 * The exam tier a stated stage belongs to (EXAM_TIER_SPEC.md §3.2). The five
 * stages collapse onto three tiers; a dropper is re-sitting a Class 11–12 exam.
 */
/**
 * The stages that fit an exam's tier, in chip order: the reverse of
 * tierOfStage. The welcome confirm screen (2026-11-13) offers only these, so
 * MHT-CET never shows "College / other"; a school or graduate exam has one,
 * which the screen does not ask (the exam already says it).
 */
export function stagesForTier(tier: ExamTier): Stage[] {
  return STAGES.filter((s) => tierOfStage(s) === tier);
}

export function tierOfStage(stage: Stage | null | undefined): ExamTier | null {
  switch (stage) {
    case "class-9-10":
      return "school";
    case "class-11":
    case "class-12":
    case "dropper":
      return "senior";
    case "college":
      return "graduate";
    default:
      return null;
  }
}

/** Stages that move up a class each academic year, and so go stale. */
const STAGES_THAT_DRIFT = new Set<Stage>(["class-9-10", "class-11", "class-12"]);

/** IST is a fixed UTC+5:30 — India has no daylight saving. */
const IST_OFFSET_MS = 330 * 60 * 1000;

/**
 * Should /me ask "Still in Class 11?" (EXAM_TIER_SPEC.md §4.2)? True from
 * 1 April to 30 June — when the school year turns over — for a stage that
 * moves up a class each year. Read in IST, the cohort's calendar.
 */
export function needsStageNudge(input: { stage: Stage | null; now: Date }): boolean {
  if (!input.stage || !STAGES_THAT_DRIFT.has(input.stage)) return false;
  const month = new Date(input.now.getTime() + IST_OFFSET_MS).getUTCMonth(); // 0 = Jan
  return month >= 3 && month <= 5; // April, May, June
}

export function isStage(value: unknown): value is Stage {
  return typeof value === "string" && STAGE_SET.has(value);
}

/** Most students prep for one or two exams; cap the array so a tampered request
 *  can't store an unbounded list. */
const MAX_TARGET_EXAMS = 6;

/**
 * Keep only valid registry slugs, deduped, first-seen order preserved, capped.
 * Anything that isn't an array (or is empty) yields `[]` — which the caller
 * treats as a skip.
 */
export function sanitizeTargetExams(input: unknown): ExamSlug[] {
  if (!Array.isArray(input)) return [];
  const out: ExamSlug[] = [];
  const seen = new Set<string>();
  for (const raw of input) {
    if (!isExamSlug(raw) || seen.has(raw)) continue;
    seen.add(raw);
    out.push(raw);
    if (out.length >= MAX_TARGET_EXAMS) break;
  }
  return out;
}

/** The row shape the gate cares about — just whether onboarding was done. */
export type OnboardingState = { onboardedAt: string | null } | null | undefined;

/**
 * Gate decision: should we show the post-signup intent screen? True when there's
 * no profile row yet, or the row was never onboarded. Once `onboarded_at` is
 * stamped (completed OR skipped) we never auto-show it again — remaining fields
 * resurface only on the (opt-in) account profile meter.
 */
export function needsOnboarding(state: OnboardingState): boolean {
  return !state?.onboardedAt;
}

/** The exam that drives the personalised default (the `qb_exam` cookie) — the
 *  first picked exam, or null on a skip. */
export function primaryExam(targetExams: readonly ExamSlug[]): ExamSlug | null {
  return targetExams[0] ?? null;
}

export type OnboardingSubmission = { targetExams: unknown; stage: unknown };
export type CleanOnboarding = { targetExams: ExamSlug[]; stage: Stage | null };

/**
 * Sanitise an onboarding submission into a persistable shape. Deliberately never
 * rejects (the screen is skippable): unknown exams are dropped, an unknown/absent
 * stage becomes null, an empty submission is a valid skip.
 */
export function validateOnboardingSubmission(input: OnboardingSubmission): CleanOnboarding {
  return {
    targetExams: sanitizeTargetExams(input.targetExams),
    stage: isStage(input.stage) ? input.stage : null,
  };
}

/**
 * /welcome step 1: whether the exam question shows yet. Spec:
 * tests/profile-onboarding.test.ts. Once a class is picked (the chips then
 * narrow to it), at once when an exam is already selected (the one they were
 * browsing, so a pick is never hidden), or on request. The first view used to
 * show all ~30 exam chips before a class was picked.
 */
export function examQuestionVisible(input: {
  stage: Stage | null;
  selectedCount: number;
  showAnyway: boolean;
}): boolean {
  return input.stage !== null || input.selectedCount > 0 || input.showAnyway;
}
