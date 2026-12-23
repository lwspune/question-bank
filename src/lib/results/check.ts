/**
 * "Did you clear it?": the card a student sees on /me after an exam's result
 * is announced (migration 0149, 2026-10-10). Pure: no I/O.
 *
 * A "yes" with consent is only a REQUEST to be shown: it is stored unpublished
 * and a superadmin reviews it, because we cannot verify a result.
 */
import type { ExamSlug } from "@/lib/exam/examContext";
import type { ResultStage } from "./summary";

export type OpenAnnouncement = {
  id: string;
  examSlug: ExamSlug;
  examName: string;
  sitting: string;
  stage: ResultStage;
  /** The score stage's line, "90% or more"; null for every other stage. */
  scoreLine: string | null;
  /** YYYY-MM-DD */
  announcedOn: string;
  /** YYYY-MM-DD, the last day the card is shown. */
  askUntil: string;
};

/**
 * not_out_yet (0375): the card opened before the result came out (the daily
 * job opens it on the exam's usual wait). It is not an answer: the card comes
 * back after SNOOZE_DAYS, and the review page counts it, which shows how often
 * a wait is too short.
 */
export const RESULT_OUTCOMES = ["cleared", "not_cleared", "did_not_appear", "dismissed", "not_out_yet"] as const;
export type ResultOutcome = (typeof RESULT_OUTCOMES)[number];

/** How long "Result not out yet" holds the card back. */
export const SNOOZE_DAYS = 7;

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * The announcements a student has answered, as far as the asking goes: every
 * answer, a dismissal included, except a "not out yet" tapped SNOOZE_DAYS or
 * more ago, which asks again. `updatedOn` is the answer's IST day.
 */
export function answeredIds(
  rows: readonly { announcementId: string; outcome: ResultOutcome; updatedOn: string }[],
  todayIso: string
): Set<string> {
  const askAgainFrom = addDays(todayIso, -SNOOZE_DAYS);
  return new Set(
    rows.filter((r) => r.outcome !== "not_out_yet" || r.updatedOn > askAgainFrom).map((r) => r.announcementId)
  );
}

export type ResultAnswer = {
  announcementId: string;
  outcome: ResultOutcome;
  showPublicly: boolean;
  displayName: string | null;
};

/**
 * The announcements to ask this student about today: inside the window (both
 * ends included), of an exam they chose, not answered yet. Any answer, a
 * dismissal included, stops the asking. Newest first.
 */
export function pendingChecks(
  announcements: readonly OpenAnnouncement[],
  targetExams: readonly string[],
  answered: ReadonlySet<string>,
  todayIso: string
): OpenAnnouncement[] {
  const mine = new Set(targetExams);
  return announcements
    .filter((a) => mine.has(a.examSlug) && !answered.has(a.id) && a.announcedOn <= todayIso && todayIso <= a.askUntil)
    .sort((a, b) => b.announcedOn.localeCompare(a.announcedOn));
}

/** Collapse spaces and trim: "  Ratnesh   Garg " -> "Ratnesh Garg". */
function tidy(name: string): string {
  return name.trim().replace(/\s+/g, " ");
}

/** The same rule as the database CHECK on student_results.display_name. */
export function isShowableName(name: string): boolean {
  const n = tidy(name);
  return n.length >= 2 && n.length <= 60 && !/[0-9_@]/.test(n);
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Check a posted answer before anything is written (fail fast). */
export function validateResultAnswer(
  input: unknown
): { ok: true; value: ResultAnswer } | { ok: false; error: string } {
  if (!input || typeof input !== "object") return { ok: false, error: "Send an answer." };
  const b = input as Record<string, unknown>;
  if (typeof b.announcementId !== "string" || !UUID.test(b.announcementId)) {
    return { ok: false, error: "Unknown result." };
  }
  if (typeof b.outcome !== "string" || !(RESULT_OUTCOMES as readonly string[]).includes(b.outcome)) {
    return { ok: false, error: "Unknown answer." };
  }
  const outcome = b.outcome as ResultOutcome;
  const showPublicly = b.showPublicly === true;
  if (showPublicly && outcome !== "cleared") return { ok: false, error: "Only a cleared result can be shown." };
  let displayName: string | null = null;
  if (showPublicly) {
    if (typeof b.displayName !== "string" || !isShowableName(b.displayName)) {
      return { ok: false, error: "Enter your name as it should appear: letters and spaces only." };
    }
    displayName = tidy(b.displayName);
  }
  return { ok: true, value: { announcementId: b.announcementId, outcome, showPublicly, displayName } };
}

/** The account's name, filled in on the card; blank when it looks like a handle. */
export function suggestDisplayName(meta: Record<string, unknown> | null | undefined): string {
  const raw = meta?.full_name ?? meta?.name;
  if (typeof raw !== "string") return "";
  return isShowableName(raw) ? tidy(raw) : "";
}

/** The card's question: "Did you clear the NDA 2 2026 written exam?" */
export function checkQuestion(a: Pick<OpenAnnouncement, "sitting" | "stage" | "scoreLine">): string {
  switch (a.stage) {
    case "cleared":
      return `Did you clear ${a.sitting}?`;
    case "score":
      return `Did you score ${a.scoreLine ?? "the line"} in ${a.sitting}?`;
    case "written":
      return `Did you clear the ${a.sitting} written exam?`;
    case "ssb":
      return `Were you recommended at the ${a.sitting} SSB?`;
    case "final":
      return `Did you make the ${a.sitting} final merit list?`;
  }
}

/** The card's yes button. */
export function yesLabel(a: Pick<OpenAnnouncement, "stage">): string {
  return a.stage === "score" ? "Yes" : "Yes, I cleared it";
}

/** Who a shown name joins on /results: "who cleared NDA 2 2026". */
export function sharePhrase(a: Pick<OpenAnnouncement, "sitting" | "stage" | "scoreLine">): string {
  return a.stage === "score" ? `who scored ${a.scoreLine ?? "the line"} in ${a.sitting}` : `who cleared ${a.sitting}`;
}

/** How many students gave each answer: the review page's counts. */
export function tallyOutcomes(outcomes: readonly string[]): Record<ResultOutcome, number> {
  const out = Object.fromEntries(RESULT_OUTCOMES.map((o) => [o, 0])) as Record<ResultOutcome, number>;
  for (const o of outcomes) if (o in out) out[o as ResultOutcome]++;
  return out;
}
