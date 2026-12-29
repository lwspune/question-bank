/**
 * The data API's calls (v1), as plain functions of a Request: the route files
 * under src/app/api/data are one line each. The clock is an input so tests
 * can stand inside or outside the 01:00-04:00 IST sync window; production
 * passes none and the database uses its own.
 *
 * Contract: the partner guide, https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX
 * (envelope, calls, errors, the question object). Replies are never cached.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { timingSafeEqual } from "node:crypto";
import { decodeCursor, encodeCursor } from "./cursor";
import { errorBody, errorStatus, type DataApiErrorCode } from "./errors";
import { keyHashFromHeader } from "./keys";
import { buildDataQuestion } from "./payload";
import { SNAPSHOT_BUCKET, SNAPSHOT_LINK_SECONDS, snapshotFileName, snapshotReply } from "./snapshot";
import { buildExamSnapshot, dueSnapshots, latestSnapshot } from "./snapshotService";
import { languageName, parseSnapshotLang } from "./languages";
import { isUuid, parseReportInput, parseReportsQuery, encodeReportCursor, reportReply } from "./reports";
import { examSlugs, fileReport, getPartnerReport, listPartnerReports } from "./reportsService";
import {
  authorizeCall,
  examForSlug,
  loadExamSummaries,
  loadPartnerLanguages,
  loadSharedQuestions,
  loadTranslationCounts,
  readFeed,
  recordOutcome,
  recordRows,
  type AuthResult,
  type DataEndpoint,
} from "./service";
import { getExamByName } from "@/lib/exam/examContext";
import { slugifyName } from "@/lib/questions/slugs";
import { isDataApiRequestHost } from "@/lib/sites/data";

export type DataApiContext = { admin: SupabaseClient; supabaseUrl: string; now?: Date };

const NO_STORE = { "Cache-Control": "no-store" };
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** An ended exam stays in /v1/exams this long, so a partner's job notices it (guide, Licence rules). */
const ENDED_LISTED_DAYS = 30;
const FEED_DEFAULT_LIMIT = 200;
const FEED_MAX_LIMIT = 500;

function ok(data: unknown, status = 200): Response {
  return Response.json({ ok: true, data }, { status, headers: NO_STORE });
}

function fail(code: DataApiErrorCode, message?: string, retryAfter?: number | null): Response {
  const headers: Record<string, string> = { ...NO_STORE };
  if (retryAfter) headers["Retry-After"] = String(retryAfter);
  return Response.json(errorBody(code, message), { status: errorStatus(code), headers });
}

function requestHost(req: Request): string | null {
  return req.headers.get("x-forwarded-host") ?? req.headers.get("host");
}

/** The host and key checks every call shares, then the database's own check. */
type Gate = { response: Response } | { auth: Extract<AuthResult, { ok: true }> };

async function gate(req: Request, ctx: DataApiContext, endpoint: DataEndpoint, examId: string | null): Promise<Gate> {
  if (!isDataApiRequestHost(requestHost(req))) return { response: fail("not_found") };
  const keyHash = keyHashFromHeader(req.headers.get("authorization"));
  if (!keyHash) return { response: fail("invalid_key") };
  const auth = await authorizeCall(ctx.admin, keyHash, endpoint, examId, ctx.now ?? null);
  if (!auth.ok) return { response: fail(auth.error, undefined, auth.retryAfter) };
  return { auth };
}

/** Any failure we did not expect: logged here, at the boundary, and answered as the guide's 500. */
async function guarded(what: string, run: () => Promise<Response>): Promise<Response> {
  try {
    return await run();
  } catch (e) {
    console.error(`data api ${what}:`, e instanceof Error ? e.message : e);
    return fail("server_error");
  }
}

function todayIst(now: Date): string {
  return new Date(now.getTime() + 330 * 60_000).toISOString().slice(0, 10);
}

/** GET /v1/exams */
export function handleExams(req: Request, ctx: DataApiContext): Promise<Response> {
  return guarded("exams", async () => {
    const g = await gate(req, ctx, "exams", null);
    if ("response" in g) return g.response;
    const today = todayIst(ctx.now ?? new Date());
    const cutoff = new Date(Date.parse(`${today}T00:00:00Z`) - ENDED_LISTED_DAYS * 86_400_000).toISOString().slice(0, 10);
    const listed = g.auth.exams.filter((e) => e.status === "active" || (e.status === "ended" && e.ends_on >= cutoff));
    const langs = await loadPartnerLanguages(ctx.admin, g.auth.partnerId);
    const [summaries, counts] = await Promise.all([
      loadExamSummaries(ctx.admin, listed.map((e) => e.exam_id)),
      loadTranslationCounts(ctx.admin, listed.map((e) => e.exam_id), langs),
    ]);
    const exams = listed.flatMap((e) => {
      const s = summaries.get(e.exam_id);
      if (!s) return [];
      const perLang = counts.get(e.exam_id);
      return [{
        slug: getExamByName(s.name)?.slug ?? slugifyName(s.name),
        name: s.name,
        subjects: s.subjects,
        question_count: s.questionCount,
        access_until: e.ends_on,
        status: e.status,
        languages: langs.map((code) => ({ code, name: languageName(code), question_count: perLang?.get(code) ?? 0 })),
      }];
    });
    await recordRows(ctx.admin, g.auth.requestId, exams.length);
    return ok({ exams });
  });
}

/** GET /v1/changes?exam=&cursor=&limit= */
export function handleChanges(req: Request, ctx: DataApiContext): Promise<Response> {
  return guarded("changes", async () => {
    const params = new URL(req.url).searchParams;
    const slug = params.get("exam");
    const cursor = decodeCursor(params.get("cursor"));
    const rawLimit = params.get("limit");
    const limit = rawLimit === null ? FEED_DEFAULT_LIMIT : Number(rawLimit);

    // Host and key first, so a stranger learns nothing about our exams.
    if (!isDataApiRequestHost(requestHost(req))) return fail("not_found");
    if (!keyHashFromHeader(req.headers.get("authorization"))) return fail("invalid_key");
    if (!slug) return fail("bad_request", "exam is missing.");
    if (!cursor) return fail("bad_request", "cursor is missing or not one of ours.");
    if (!Number.isInteger(limit) || limit < 1 || limit > FEED_MAX_LIMIT) return fail("bad_request", "limit must be 1 to 500.");
    const exam = await examForSlug(ctx.admin, slug);
    if (!exam) return fail("bad_request", `No exam is called "${slug}".`);

    const g = await gate(req, ctx, "changes", exam.id);
    if ("response" in g) return g.response;

    const page = await readFeed(ctx.admin, exam.id, cursor, limit);
    if (!page.ok) return fail("cursor_expired");

    const upsertIds = page.changes.filter((c) => c.action === "upsert").map((c) => c.question_id);
    const langs = await loadPartnerLanguages(ctx.admin, g.auth.partnerId);
    const questions = await loadSharedQuestions(ctx.admin, upsertIds, langs);
    const changes = page.changes.flatMap((c) => {
      if (c.action === "remove") return [{ action: "remove", id: c.question_id, reasons: c.reasons }];
      const q = questions.get(c.question_id);
      // Not shared any more since this entry was logged: its remove follows later in the feed.
      if (!q || q.examId !== exam.id) return [];
      const question = buildDataQuestion(q.row, ctx.supabaseUrl, langs);
      return [{ action: "upsert", id: c.question_id, version: question.version, reasons: c.reasons, question }];
    });
    await recordRows(ctx.admin, g.auth.requestId, changes.length);
    return ok({ changes, next_cursor: encodeCursor(page.next), has_more: page.hasMore });
  });
}

/** GET /v1/questions/{id} */
export function handleQuestion(req: Request, id: string, ctx: DataApiContext): Promise<Response> {
  return guarded("question", async () => {
    const g = await gate(req, ctx, "question", null);
    if ("response" in g) return g.response;
    if (!UUID_RE.test(id)) return fail("not_found");
    const langs = await loadPartnerLanguages(ctx.admin, g.auth.partnerId);
    const q = (await loadSharedQuestions(ctx.admin, [id], langs)).get(id);
    const licensed = q && g.auth.exams.some((e) => e.exam_id === q.examId && e.status === "active");
    if (!q || !licensed) {
      await recordRows(ctx.admin, g.auth.requestId, 0);
      return fail("not_found");
    }
    await recordRows(ctx.admin, g.auth.requestId, 1);
    return ok(buildDataQuestion(q.row, ctx.supabaseUrl, langs));
  });
}

/** GET /v1/exams/{exam}/snapshot?lang= */
export function handleSnapshot(req: Request, slug: string, ctx: DataApiContext): Promise<Response> {
  return guarded("snapshot", async () => {
    // Host and key first, so a stranger learns nothing about our exams.
    if (!isDataApiRequestHost(requestHost(req))) return fail("not_found");
    if (!keyHashFromHeader(req.headers.get("authorization"))) return fail("invalid_key");
    const exam = await examForSlug(ctx.admin, slug);
    if (!exam) return fail("bad_request", `No exam is called "${slug}".`);
    const lang = parseSnapshotLang(new URL(req.url).searchParams.get("lang"));
    if (!lang.ok) return fail("bad_request", "lang must be one of hi, mr, te, bn, ml, or left out for English.");

    const g = await gate(req, ctx, "snapshot", exam.id);
    if ("response" in g) return g.response;
    if (lang.lang !== "en" && !(await loadPartnerLanguages(ctx.admin, g.auth.partnerId)).includes(lang.lang)) {
      // Not counted against the day's snapshot calls.
      await recordOutcome(ctx.admin, g.auth.requestId, "language_not_licensed");
      return fail("language_not_licensed");
    }

    let row = await latestSnapshot(ctx.admin, exam.id, lang.lang);
    // No file is built for a language the exam has nothing in (migration 0393), and an old empty one
    // is not served: its cursor would age for ever.
    if (lang.lang !== "en" && !row?.question_count) {
      const count = (await loadTranslationCounts(ctx.admin, [exam.id], [lang.lang])).get(exam.id)?.get(lang.lang) ?? 0;
      if (count === 0) {
        // Not counted against the day's snapshot calls.
        await recordOutcome(ctx.admin, g.auth.requestId, "no_translations");
        return fail("no_translations");
      }
      row = null; // translated since: tonight's file is the first with anything in it
    }
    if (!row) {
      await recordRows(ctx.admin, g.auth.requestId, 0);
      return fail("snapshot_not_ready");
    }
    // Signed by Supabase with the project's own secret, so the link lasts its full 24 hours.
    const expiresAt = new Date(Date.now() + SNAPSHOT_LINK_SECONDS * 1000);
    const { data: link, error } = await ctx.admin.storage
      .from(SNAPSHOT_BUCKET)
      .createSignedUrl(row.path, SNAPSHOT_LINK_SECONDS, { download: snapshotFileName(slug, row) });
    if (error || !link) throw new Error(`snapshot link ${row.path}: ${error?.message ?? "none"}`);
    await recordRows(ctx.admin, g.auth.requestId, row.question_count);
    return ok(snapshotReply(row, slug, link.signedUrl, expiresAt));
  });
}

/** POST /v1/reports: a partner tells us a question is wrong (migration 0348). */
export function handleFileReport(req: Request, ctx: DataApiContext): Promise<Response> {
  return guarded("file report", async () => {
    // Host and key first, so a stranger learns nothing about what we take.
    if (!isDataApiRequestHost(requestHost(req))) return fail("not_found");
    if (!keyHashFromHeader(req.headers.get("authorization"))) return fail("invalid_key");
    let raw: unknown;
    try {
      raw = await req.json();
    } catch {
      return fail("bad_request", "The body is not JSON.");
    }
    const input = parseReportInput(raw);
    if (!input.ok) return fail("bad_request", input.message);

    const g = await gate(req, ctx, "report", null);
    if ("response" in g) return g.response;
    const q = (await loadSharedQuestions(ctx.admin, [input.value.questionId])).get(input.value.questionId);
    const licensed = q && g.auth.exams.some((e) => e.exam_id === q.examId && e.status === "active");
    if (!q || !licensed) {
      // Not counted against the day's reports.
      await recordOutcome(ctx.admin, g.auth.requestId, "not_found");
      return fail("not_found");
    }
    const { created, row } = await fileReport(ctx.admin, {
      partnerId: g.auth.partnerId,
      keyId: g.auth.keyId,
      examId: q.examId,
      report: input.value,
    });
    const slugs = await examSlugs(ctx.admin, [row.exam_id]);
    await recordRows(ctx.admin, g.auth.requestId, 1);
    return ok(reportReply(row, slugs.get(row.exam_id) ?? ""), created ? 201 : 200);
  });
}

/** GET /v1/reports?limit=&status=&cursor= */
export function handleReports(req: Request, ctx: DataApiContext): Promise<Response> {
  return guarded("reports", async () => {
    if (!isDataApiRequestHost(requestHost(req))) return fail("not_found");
    if (!keyHashFromHeader(req.headers.get("authorization"))) return fail("invalid_key");
    const query = parseReportsQuery(new URL(req.url).searchParams);
    if (!query.ok) return fail("bad_request", query.message);

    const g = await gate(req, ctx, "reports", null);
    if ("response" in g) return g.response;
    const page = await listPartnerReports(ctx.admin, {
      partnerId: g.auth.partnerId,
      limit: query.limit,
      status: query.status,
      cursor: query.cursor,
      now: ctx.now ?? new Date(),
    });
    const slugs = await examSlugs(ctx.admin, page.rows.map((r) => r.exam_id));
    await recordRows(ctx.admin, g.auth.requestId, page.rows.length);
    return ok({
      reports: page.rows.map((r) => reportReply(r, slugs.get(r.exam_id) ?? "")),
      next_cursor: page.next ? encodeReportCursor(page.next) : null,
      has_more: page.next !== null,
    });
  });
}

/** GET /v1/reports/{id} */
export function handleReport(req: Request, id: string, ctx: DataApiContext): Promise<Response> {
  return guarded("report", async () => {
    const g = await gate(req, ctx, "reports", null);
    if ("response" in g) return g.response;
    const row = isUuid(id) ? await getPartnerReport(ctx.admin, g.auth.partnerId, id.toLowerCase()) : null;
    await recordRows(ctx.admin, g.auth.requestId, row ? 1 : 0);
    if (!row) return fail("not_found", "No such report, or it is not your company's.");
    const slugs = await examSlugs(ctx.admin, [row.exam_id]);
    return ok(reportReply(row, slugs.get(row.exam_id) ?? ""));
  });
}

export type SnapshotCronContext = { admin: SupabaseClient; supabaseUrl: string; secret: string | undefined; now?: Date };

/**
 * GET /api/cron/data-snapshots: builds the next file due tonight (an exam in
 * English or in one of its partners' languages), one per call, and says how
 * many remain. The AWS stack's DataSnapshotFunction calls
 * it at 00:30 IST until none remain (scripts/aws/prod-template.mjs). Refuses
 * every call without CRON_SECRET set, rather than run open.
 */
export async function handleSnapshotCron(req: Request, ctx: SnapshotCronContext): Promise<Response> {
  if (!ctx.secret) {
    console.error("data snapshots cron: CRON_SECRET not set");
    return Response.json({ ok: false, error: "not configured" }, { status: 503, headers: NO_STORE });
  }
  const given = Buffer.from(req.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${ctx.secret}`);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401, headers: NO_STORE });
  }
  try {
    const due = await dueSnapshots(ctx.admin, ctx.now);
    if (due.length === 0) return Response.json({ ok: true, built: null, remaining: 0 }, { headers: NO_STORE });
    const started = Date.now();
    const rec = await buildExamSnapshot(ctx.admin, due[0].examId, ctx.supabaseUrl, ctx.now, due[0].lang);
    const built = { exam_id: rec.exam_id, lang: rec.lang, question_count: rec.question_count, bytes: rec.bytes, seconds: (Date.now() - started) / 1000 };
    return Response.json({ ok: true, built, remaining: due.length - 1 }, { headers: NO_STORE });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error("data snapshots cron: failed", message);
    return Response.json({ ok: false, error: message }, { status: 500, headers: NO_STORE });
  }
}

/** Every other path on the data host. */
export function handleNotFound(): Response {
  return fail("not_found", "No such call. The calls are listed in the partner guide.");
}
