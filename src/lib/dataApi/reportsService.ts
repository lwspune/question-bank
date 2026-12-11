/**
 * Data API Phase 6b, reports back (migration 0348): the reads and writes.
 *
 * - The API (fileReport, listPartnerReports, getPartnerReport) runs on the
 *   service-role client, scoped to the company data_api_authorize returned.
 * - The superadmin queue (listOpenReports, listRecentReports, resolveReport,
 *   countOpenReports) is service-role too, behind the page's superadmin check.
 * - The portal (listPortalReports) reads with the partner's own signed-in
 *   client, so RLS keeps each company to its own rows.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { getExamByName } from "@/lib/exam/examContext";
import { slugifyName } from "@/lib/questions/slugs";
import { readInChunks } from "@/lib/supabase/readInChunks";
import {
  REPORT_COLUMNS,
  REPORTS_LIST_DAYS,
  validateResolution,
  type ReportCursor,
  type ReportInput,
  type ReportRow,
  type ReportStatus,
} from "./reports";

const DAY_MS = 86_400_000;

/** Files a report, or hands back the one already filed under the same reference. */
export async function fileReport(
  admin: SupabaseClient,
  input: { partnerId: string; keyId: string; examId: string; report: ReportInput },
): Promise<{ created: boolean; row: ReportRow }> {
  const { partnerId, keyId, examId, report } = input;
  const existing = async () => {
    const { data, error } = await admin
      .from("data_partner_reports")
      .select(REPORT_COLUMNS)
      .eq("partner_id", partnerId)
      .eq("reference", report.reference!)
      .maybeSingle<ReportRow>();
    if (error) throw new Error(`report lookup: ${error.message}`);
    return data;
  };
  if (report.reference) {
    const found = await existing();
    if (found) return { created: false, row: found };
  }
  const { data, error } = await admin
    .from("data_partner_reports")
    .insert({
      partner_id: partnerId,
      key_id: keyId,
      question_id: report.questionId,
      exam_id: examId,
      category: report.category,
      details: report.details,
      reference: report.reference,
    })
    .select(REPORT_COLUMNS)
    .single<ReportRow>();
  if (error) {
    // Two retries at once: the second loses the unique index and reads the first.
    if (error.code === "23505" && report.reference) {
      const found = await existing();
      if (found) return { created: false, row: found };
    }
    throw new Error(`report insert: ${error.message}`);
  }
  return { created: true, row: data };
}

/** The company's reports of the last 90 days, newest first, one page. */
export async function listPartnerReports(
  admin: SupabaseClient,
  input: { partnerId: string; limit: number; status: ReportStatus | null; cursor: ReportCursor | null; now: Date },
): Promise<{ rows: ReportRow[]; next: ReportCursor | null }> {
  const since = new Date(input.now.getTime() - REPORTS_LIST_DAYS * DAY_MS).toISOString();
  let q = admin
    .from("data_partner_reports")
    .select(REPORT_COLUMNS)
    .eq("partner_id", input.partnerId)
    .gte("created_at", since);
  if (input.status) q = q.eq("status", input.status);
  if (input.cursor) {
    const { at, id } = input.cursor;
    q = q.or(`created_at.lt.${at},and(created_at.eq.${at},id.lt.${id})`);
  }
  const { data, error } = await q
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(input.limit + 1)
    .returns<ReportRow[]>();
  if (error) throw new Error(`reports: ${error.message}`);
  const rows = (data ?? []).slice(0, input.limit);
  const last = rows[rows.length - 1];
  const next = (data ?? []).length > input.limit && last ? { at: last.created_at, id: last.id } : null;
  return { rows, next };
}

/** One of the company's own reports, or null. */
export async function getPartnerReport(admin: SupabaseClient, partnerId: string, id: string): Promise<ReportRow | null> {
  const { data, error } = await admin
    .from("data_partner_reports")
    .select(REPORT_COLUMNS)
    .eq("partner_id", partnerId)
    .eq("id", id)
    .maybeSingle<ReportRow>();
  if (error) throw new Error(`report: ${error.message}`);
  return data;
}

/** Each exam id's API slug, as /v1/exams names it. */
export async function examSlugs(admin: SupabaseClient, examIds: string[]): Promise<Map<string, string>> {
  const ids = [...new Set(examIds)];
  if (ids.length === 0) return new Map();
  const { data, error } = await admin.from("exams").select("id, name").in("id", ids).returns<{ id: string; name: string }[]>();
  if (error) throw new Error(`exam names: ${error.message}`);
  return new Map((data ?? []).map((e) => [e.id, getExamByName(e.name)?.slug ?? slugifyName(e.name)]));
}

// ─── Our side ───────────────────────────────────────────────────────────────

export type AdminReport = {
  id: string;
  partnerId: string;
  partnerName: string;
  questionId: string;
  /** The question's stem, cut short; null when the question is gone. */
  questionText: string | null;
  examName: string;
  category: string;
  details: string;
  reference: string | null;
  status: string;
  note: string | null;
  createdAt: string;
  resolvedAt: string | null;
};

const QUEUE_LIMIT = 200;
const STEM_CHARS = 240;

type AdminRaw = ReportRow & { partner_id: string; data_partners: { name: string } | null; exams: { name: string } | null };

async function withQuestions(admin: SupabaseClient, rows: AdminRaw[]): Promise<AdminReport[]> {
  const qids = rows.map((r) => r.question_id);
  const found = await readInChunks<{ id: string; text: string }>(qids, (part, from, to) =>
    admin.from("questions").select("id, text").in("id", part).order("id").range(from, to).returns<{ id: string; text: string }[]>(),
  );
  const stems = new Map(found.map((q) => [q.id, q.text.length > STEM_CHARS ? `${q.text.slice(0, STEM_CHARS)}…` : q.text]));
  return rows.map((r) => ({
    id: r.id,
    partnerId: r.partner_id,
    partnerName: r.data_partners?.name ?? "",
    questionId: r.question_id,
    questionText: stems.get(r.question_id) ?? null,
    examName: r.exams?.name ?? "",
    category: r.category,
    details: r.details,
    reference: r.reference,
    status: r.status,
    note: r.resolution_note,
    createdAt: r.created_at,
    resolvedAt: r.resolved_at,
  }));
}

const ADMIN_COLUMNS = `${REPORT_COLUMNS}, partner_id, data_partners(name), exams(name)`;

/** Open reports across every company, oldest first: the queue to work through. */
export async function listOpenReports(admin: SupabaseClient): Promise<AdminReport[]> {
  const { data, error } = await admin
    .from("data_partner_reports")
    .select(ADMIN_COLUMNS)
    .eq("status", "open")
    .order("created_at", { ascending: true })
    .limit(QUEUE_LIMIT)
    .returns<AdminRaw[]>();
  if (error) throw new Error(`open reports: ${error.message}`);
  return withQuestions(admin, data ?? []);
}

/** The most recently closed reports, newest first. */
export async function listRecentReports(admin: SupabaseClient, limit = 30): Promise<AdminReport[]> {
  const { data, error } = await admin
    .from("data_partner_reports")
    .select(ADMIN_COLUMNS)
    .neq("status", "open")
    .order("resolved_at", { ascending: false })
    .limit(limit)
    .returns<AdminRaw[]>();
  if (error) throw new Error(`closed reports: ${error.message}`);
  return withQuestions(admin, data ?? []);
}

/** How many reports wait for us, for the /superadmin card. */
export async function countOpenReports(admin: SupabaseClient): Promise<number> {
  const { count, error } = await admin
    .from("data_partner_reports")
    .select("id", { count: "exact", head: true })
    .eq("status", "open");
  if (error) throw new Error(`open report count: ${error.message}`);
  return count ?? 0;
}

/** Closes a report (or changes how it was closed) with a note the partner reads. */
export async function resolveReport(
  admin: SupabaseClient,
  input: { id: string; status: unknown; note: unknown; now?: Date },
): Promise<{ ok: true } | { ok: false; message: string }> {
  const v = validateResolution(input.status, input.note);
  if (!v.ok) return v;
  const { data, error } = await admin
    .from("data_partner_reports")
    .update({ status: v.status, resolution_note: v.note, resolved_at: (input.now ?? new Date()).toISOString() })
    .eq("id", input.id)
    .select("id");
  if (error) throw new Error(`resolve report: ${error.message}`);
  if (!data || data.length === 0) return { ok: false, message: "That report no longer exists." };
  return { ok: true };
}

// ─── The portal ─────────────────────────────────────────────────────────────

export type PortalReport = {
  id: string;
  questionId: string;
  examId: string;
  category: string;
  details: string;
  reference: string | null;
  status: string;
  note: string | null;
  createdAt: string;
  resolvedAt: string | null;
};

const PORTAL_LIMIT = 200;

/** The company's reports of the last 90 days, newest first, read under the login's own RLS. */
export async function listPortalReports(client: SupabaseClient, partnerId: string, now: Date): Promise<PortalReport[]> {
  const since = new Date(now.getTime() - REPORTS_LIST_DAYS * DAY_MS).toISOString();
  const { data, error } = await client
    .from("data_partner_reports")
    .select(REPORT_COLUMNS)
    .eq("partner_id", partnerId)
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(PORTAL_LIMIT)
    .returns<ReportRow[]>();
  if (error) throw new Error(`portal reports: ${error.message}`);
  return (data ?? []).map((r) => ({
    id: r.id,
    questionId: r.question_id,
    examId: r.exam_id,
    category: r.category,
    details: r.details,
    reference: r.reference,
    status: r.status,
    note: r.resolution_note,
    createdAt: r.created_at,
    resolvedAt: r.resolved_at,
  }));
}
