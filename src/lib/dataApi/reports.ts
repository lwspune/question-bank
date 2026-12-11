/**
 * Data API Phase 6b, reports back (migration 0348): a partner tells us a
 * question is wrong through POST /v1/reports and reads what we did about it.
 * The rules here need no database: the categories and statuses (mirrored by
 * the table's CHECKs), what a report must look like, how it goes back out,
 * the list cursor, and what the superadmin may set when closing one.
 */

/** What a partner can say is wrong. Keys are the API's values, labels are ours. */
export const REPORT_CATEGORIES = {
  wrong_answer: "Wrong answer",
  wrong_solution: "Wrong solution",
  typo: "Typo or missing text",
  figure: "Figure missing or wrong",
  classification: "Wrong subject, chapter or topic",
  sitting_details: "Wrong year or sitting",
  other: "Something else",
} as const;
export type ReportCategory = keyof typeof REPORT_CATEGORIES;

/** Where a report stands. Only we move it out of open. */
export const REPORT_STATUSES = {
  open: "Open",
  fixed: "Fixed",
  no_change: "No change needed",
  duplicate: "Duplicate",
} as const;
export type ReportStatus = keyof typeof REPORT_STATUSES;
export type ClosingStatus = Exclude<ReportStatus, "open">;

export const REPORT_DETAILS_MAX = 2000;
export const REPORT_REFERENCE_MAX = 100;
export const REPORT_NOTE_MAX = 1000;
/** Reports a company can send a day, reset at 00:00 IST (data_api_authorize). */
export const REPORT_DAILY_CAP = 200;
/** How far back GET /v1/reports and the portal's Reports page look. */
export const REPORTS_LIST_DAYS = 90;
export const REPORTS_LIST_DEFAULT = 50;
export const REPORTS_LIST_MAX = 100;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(v: unknown): v is string {
  return typeof v === "string" && UUID_RE.test(v);
}

export function isReportCategory(v: unknown): v is ReportCategory {
  return typeof v === "string" && Object.prototype.hasOwnProperty.call(REPORT_CATEGORIES, v);
}

export function isReportStatus(v: unknown): v is ReportStatus {
  return typeof v === "string" && Object.prototype.hasOwnProperty.call(REPORT_STATUSES, v);
}

export function categoryLabel(c: string): string {
  return isReportCategory(c) ? REPORT_CATEGORIES[c] : c;
}

export function statusLabel(s: string): string {
  return isReportStatus(s) ? REPORT_STATUSES[s] : s;
}

type Fail = { ok: false; message: string };

export type ReportInput = { questionId: string; category: ReportCategory; details: string; reference: string | null };

/** A POST /v1/reports body, checked before any database work. */
export function parseReportInput(body: unknown): { ok: true; value: ReportInput } | Fail {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { ok: false, message: "Send a JSON object with question_id, category and details." };
  }
  const b = body as Record<string, unknown>;
  if (!isUuid(b.question_id)) return { ok: false, message: "question_id is missing or not a question id." };
  if (!isReportCategory(b.category)) {
    return { ok: false, message: `category must be one of ${Object.keys(REPORT_CATEGORIES).join(", ")}.` };
  }
  if (typeof b.details !== "string" || b.details.trim().length === 0) {
    return { ok: false, message: "details is missing: say what is wrong." };
  }
  const details = b.details.trim();
  if (details.length > REPORT_DETAILS_MAX) return { ok: false, message: `details is longer than ${REPORT_DETAILS_MAX} characters.` };
  let reference: string | null = null;
  if (b.reference !== undefined && b.reference !== null) {
    if (typeof b.reference !== "string") return { ok: false, message: "reference must be text." };
    const r = b.reference.trim();
    if (r.length > REPORT_REFERENCE_MAX) return { ok: false, message: `reference is longer than ${REPORT_REFERENCE_MAX} characters.` };
    reference = r || null;
  }
  return { ok: true, value: { questionId: b.question_id.toLowerCase(), category: b.category, details, reference } };
}

/** A data_partner_reports row as the API and the portal read it. */
export type ReportRow = {
  id: string;
  question_id: string;
  exam_id: string;
  category: string;
  details: string;
  reference: string | null;
  status: string;
  resolution_note: string | null;
  created_at: string;
  resolved_at: string | null;
};

export const REPORT_COLUMNS = "id, question_id, exam_id, category, details, reference, status, resolution_note, created_at, resolved_at";

/** A report as the API sends it back. */
export function reportReply(row: ReportRow, examSlug: string) {
  return {
    id: row.id,
    question_id: row.question_id,
    exam: examSlug,
    category: row.category,
    details: row.details,
    reference: row.reference,
    status: row.status,
    note: row.resolution_note,
    created_at: row.created_at,
    resolved_at: row.resolved_at,
  };
}

export type ReportCursor = { at: string; id: string };

export function encodeReportCursor(c: ReportCursor): string {
  return Buffer.from(JSON.stringify({ at: c.at, id: c.id })).toString("base64url");
}

export function decodeReportCursor(raw: string | null): ReportCursor | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(Buffer.from(raw, "base64url").toString("utf8")) as Record<string, unknown>;
    if (typeof v.at !== "string" || Number.isNaN(Date.parse(v.at)) || !isUuid(v.id)) return null;
    return { at: v.at, id: v.id };
  } catch {
    return null;
  }
}

/** GET /v1/reports?limit=&status=&cursor= */
export function parseReportsQuery(
  params: URLSearchParams,
): { ok: true; limit: number; status: ReportStatus | null; cursor: ReportCursor | null } | Fail {
  const rawLimit = params.get("limit");
  const limit = rawLimit === null ? REPORTS_LIST_DEFAULT : Number(rawLimit);
  if (!Number.isInteger(limit) || limit < 1 || limit > REPORTS_LIST_MAX) {
    return { ok: false, message: `limit must be 1 to ${REPORTS_LIST_MAX}.` };
  }
  const rawStatus = params.get("status");
  if (rawStatus !== null && !isReportStatus(rawStatus)) {
    return { ok: false, message: `status must be one of ${Object.keys(REPORT_STATUSES).join(", ")}.` };
  }
  const rawCursor = params.get("cursor");
  const cursor = decodeReportCursor(rawCursor);
  if (rawCursor !== null && !cursor) return { ok: false, message: "cursor is not one of ours." };
  return { ok: true, limit, status: (rawStatus as ReportStatus | null) ?? null, cursor };
}

/** What the superadmin sets when closing a report. The note is what the partner reads. */
export function validateResolution(status: unknown, note: unknown): { ok: true; status: ClosingStatus; note: string | null } | Fail {
  if (!isReportStatus(status) || status === "open") {
    return { ok: false, message: "Pick Fixed, No change needed or Duplicate." };
  }
  if (note !== null && note !== undefined && typeof note !== "string") return { ok: false, message: "The note must be text." };
  const n = typeof note === "string" ? note.trim() : "";
  if (n.length > REPORT_NOTE_MAX) return { ok: false, message: `The note is longer than ${REPORT_NOTE_MAX} characters.` };
  return { ok: true, status, note: n || null };
}
