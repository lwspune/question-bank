/**
 * The partner portal's pure core (data.pyqvault.com, Phase 4): key names, the
 * daily limits a company sees against its use, an exam's access, and the
 * changes page's reasons and paging. The limits and statuses MIRROR
 * data_api_authorize in migration 0344, which is what enforces them; these
 * only show them.
 */

/** Working (not cancelled) keys a company may hold at once; migration 0346 enforces it. */
export const PORTAL_MAX_ACTIVE_KEYS = 5;

export type KeyNameResult = { ok: true; name: string } | { ok: false; message: string };

/** 1 to 60 characters once trimmed, like the data_api_keys.name CHECK. */
export function validateKeyName(raw: unknown): KeyNameResult {
  if (typeof raw !== "string") return { ok: false, message: "Give the key a name." };
  const name = raw.trim();
  if (name.length === 0) return { ok: false, message: "Give the key a name, such as Production server." };
  if (name.length > 60) return { ok: false, message: "Keep the name to 60 characters." };
  return { ok: true, name };
}

export type DataEndpointName = "exams" | "snapshot" | "changes" | "question" | "reports" | "report";

/**
 * Each company's daily caps, reset at 00:00 IST. exams, question and reading
 * reports share one; sending reports has its own (migration 0348).
 */
export const DAILY_LIMITS = [
  { id: "changes", label: "Changes feed calls", endpoints: ["changes"], cap: 500 },
  { id: "snapshot", label: "Full-copy links", endpoints: ["snapshot"], cap: 20 },
  { id: "lookups", label: "Exam list, single-question and report-reading calls", endpoints: ["exams", "question", "reports"], cap: 500 },
  { id: "reports", label: "Reports sent", endpoints: ["report"], cap: 200 },
] as const satisfies readonly { id: string; label: string; endpoints: readonly DataEndpointName[]; cap: number }[];

/** Every endpoint a daily limit counts, in the order the limits list them. */
export const USAGE_ENDPOINTS: DataEndpointName[] = DAILY_LIMITS.flatMap((l) => [...l.endpoints]);

export type UsageLine = { id: string; label: string; used: number; cap: number };

/**
 * Today's calls against each cap, from the count of ANSWERED calls per
 * endpoint (refused calls do not count, as in the cap itself).
 */
export function usageLines(okCounts: Partial<Record<DataEndpointName, number>>): UsageLine[] {
  return DAILY_LIMITS.map((l) => ({
    id: l.id,
    label: l.label,
    cap: l.cap,
    used: l.endpoints.reduce((sum, e) => sum + (okCounts[e] ?? 0), 0),
  }));
}

const IST_OFFSET_MS = 330 * 60 * 1000;

/** Today's date in India, YYYY-MM-DD. */
export function istToday(now: Date): string {
  return new Date(now.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

/** The instant today began in India (00:00 IST). */
export function istDayStart(now: Date): Date {
  return new Date(Date.parse(`${istToday(now)}T00:00:00Z`) - IST_OFFSET_MS);
}

export type AccessStatus = "active" | "not_started" | "ended" | "paused";

/** One exam's access today, as data_api_authorize decides it. */
export function grantStatus(
  grant: { starts_on: string; ends_on: string },
  partner: { status: string; licence_ends_on: string | null },
  today: string,
): AccessStatus {
  if (partner.status === "ended" || (partner.licence_ends_on !== null && today > partner.licence_ends_on)) return "ended";
  if (partner.status === "suspended") return "paused";
  if (today < grant.starts_on) return "not_started";
  if (today > grant.ends_on) return "ended";
  return "active";
}

/** Every reason migration 0344 can log against a change, in plain words. */
export const CHANGE_REASONS = {
  added: "New question",
  answer_changed: "Answer corrected",
  text_changed: "Question or option text fixed",
  solution_changed: "Solution changed",
  figure_changed: "Figure changed",
  classification_changed: "Moved to another subject, chapter or topic",
  details_changed: "Sitting or format details changed",
  free_mark: "Now a free mark",
  no_longer_shared: "Removed from your licence",
  translation_changed: "Translation added or changed",
} as const;

export type ChangeReason = keyof typeof CHANGE_REASONS;

export function isChangeReason(r: unknown): r is ChangeReason {
  return typeof r === "string" && Object.prototype.hasOwnProperty.call(CHANGE_REASONS, r);
}

export function reasonLabel(r: string): string {
  return isChangeReason(r) ? CHANGE_REASONS[r] : r;
}

export const CHANGES_PAGE_SIZE = 50;
/** How far back the changes page looks. */
export const CHANGES_DAYS = 14;
const MAX_PAGE = 200;

function first(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

/** The changes page's filters from its query: a known reason (or none) and a page, 1 to 200. */
export function parseChangesQuery(q: { reason?: string | string[]; page?: string | string[] }): {
  reason: ChangeReason | null;
  page: number;
} {
  const reason = first(q.reason);
  const n = Number.parseInt(first(q.page) ?? "", 10);
  return {
    reason: isChangeReason(reason) ? reason : null,
    page: Number.isFinite(n) && n >= 1 ? Math.min(n, MAX_PAGE) : 1,
  };
}
