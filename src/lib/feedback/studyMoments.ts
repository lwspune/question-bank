/**
 * "How was this?" at the end of a study moment (migration 0314): the rules.
 * Pure. Validation mirrors study_feedback's CHECKs; the once-a-day rule
 * decides whether a prompt may show; the summary feeds /dashboard/feedback.
 * Spec: tests/study-moments.test.ts.
 */

export const STUDY_MOMENTS = ["drill", "notes_checkpoint", "learn_lesson", "download"] as const;
export type StudyMoment = (typeof STUDY_MOMENTS)[number];

export const STUDY_RATINGS = ["useful", "okay", "not_useful"] as const;
export type StudyRating = (typeof STUDY_RATINGS)[number];

export const STUDY_RATING_LABELS: Record<StudyRating, string> = {
  useful: "Useful",
  okay: "Okay",
  not_useful: "Not useful",
};

export const STUDY_MOMENT_LABELS: Record<StudyMoment, string> = {
  drill: "Drills",
  notes_checkpoint: "Notes checkpoints",
  learn_lesson: "Learn lessons",
  download: "Downloads",
};

/** Mirror the DB CHECKs. */
export const REF_MAX = 500;
export const COMMENT_MAX = 500;

export function isStudyMoment(v: unknown): v is StudyMoment {
  return typeof v === "string" && (STUDY_MOMENTS as readonly string[]).includes(v);
}

export function isStudyRating(v: unknown): v is StudyRating {
  return typeof v === "string" && (STUDY_RATINGS as readonly string[]).includes(v);
}

export type StudyFeedback = { moment: StudyMoment; ref: string; rating: StudyRating; comment: string | null };

export type StudyFeedbackValidation = { ok: true; value: StudyFeedback } | { ok: false; message: string };

export function validateStudyFeedback(input: {
  moment: unknown;
  ref: unknown;
  rating: unknown;
  comment?: unknown;
}): StudyFeedbackValidation {
  if (!isStudyMoment(input.moment)) return { ok: false, message: "Unknown moment." };
  if (!isStudyRating(input.rating)) return { ok: false, message: "Pick Useful, Okay or Not useful." };
  const ref = typeof input.ref === "string" ? input.ref.trim() : "";
  if (!ref || ref.length > REF_MAX) return { ok: false, message: "Unknown item." };
  let comment: string | null = null;
  if (input.comment != null) {
    if (typeof input.comment !== "string") return { ok: false, message: "Comment must be text." };
    const t = input.comment.trim();
    if (t.length > COMMENT_MAX) return { ok: false, message: `Keep it under ${COMMENT_MAX} characters.` };
    comment = t || null;
  }
  return { ok: true, value: { moment: input.moment, ref, rating: input.rating, comment } };
}

/** What the browser remembers about the last prompt it showed. */
export type ShownPrompt = { day: string; ref: string };

/**
 * One prompt a day: show unless a DIFFERENT moment was already shown today.
 * The same moment keeps showing (a re-render, or coming back to the screen,
 * must not hide a prompt the student is in the middle of answering).
 */
export function shouldShowMomentPrompt(stored: ShownPrompt | null, today: string, ref: string): boolean {
  if (!stored || typeof stored.day !== "string" || typeof stored.ref !== "string") return true;
  if (stored.day !== today) return true;
  return stored.ref === ref;
}

/**
 * A drill's ref: its question ids, sorted, so the same set gives the same row.
 * Cut to REF_MAX for a very long drill (a drill serves five today).
 */
export function drillRef(questionIds: readonly string[]): string {
  return [...questionIds].sort().join(",").slice(0, REF_MAX);
}

/** A download's ref: the surface it came from and the paper's name, cut to REF_MAX. */
export function downloadRef(source: "browse" | "mock" | "board" | "sheet", name: string): string {
  return `${source}:${name}`.slice(0, REF_MAX);
}

export type StudyFeedbackRow = StudyFeedback & { createdAt: string; who: string };

type MomentTally = { count: number } & Record<StudyRating, number>;

export type StudyFeedbackSummary = {
  count: number;
  byMoment: Record<StudyMoment, MomentTally>;
  /** Rows with a comment, newest first. */
  comments: StudyFeedbackRow[];
};

/** The dashboard's numbers. Rows with an unknown moment or rating are skipped. */
export function summarizeStudyFeedback(
  rows: readonly { moment: string; ref: string; rating: string; comment: string | null; createdAt: string; who: string }[]
): StudyFeedbackSummary {
  const empty = (): MomentTally => ({ count: 0, useful: 0, okay: 0, not_useful: 0 });
  const byMoment = Object.fromEntries(STUDY_MOMENTS.map((m) => [m, empty()])) as Record<StudyMoment, MomentTally>;
  const comments: StudyFeedbackRow[] = [];
  let count = 0;
  for (const r of rows) {
    if (!isStudyMoment(r.moment) || !isStudyRating(r.rating)) continue;
    count += 1;
    byMoment[r.moment].count += 1;
    byMoment[r.moment][r.rating] += 1;
    if (r.comment) comments.push({ ...r, moment: r.moment, rating: r.rating });
  }
  comments.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return { count, byMoment, comments };
}
