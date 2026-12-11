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
import { SNAPSHOT_BUCKET, SNAPSHOT_LINK_SECONDS, snapshotReply } from "./snapshot";
import { buildExamSnapshot, dueSnapshotExams, latestSnapshot } from "./snapshotService";
import {
  authorizeCall,
  examForSlug,
  loadExamSummaries,
  loadSharedQuestions,
  readFeed,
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

function ok(data: unknown): Response {
  return Response.json({ ok: true, data }, { status: 200, headers: NO_STORE });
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
    const summaries = await loadExamSummaries(ctx.admin, listed.map((e) => e.exam_id));
    const exams = listed.flatMap((e) => {
      const s = summaries.get(e.exam_id);
      if (!s) return [];
      return [{
        slug: getExamByName(s.name)?.slug ?? slugifyName(s.name),
        name: s.name,
        subjects: s.subjects,
        question_count: s.questionCount,
        access_until: e.ends_on,
        status: e.status,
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
    const questions = await loadSharedQuestions(ctx.admin, upsertIds);
    const changes = page.changes.flatMap((c) => {
      if (c.action === "remove") return [{ action: "remove", id: c.question_id, reasons: c.reasons }];
      const q = questions.get(c.question_id);
      // Not shared any more since this entry was logged: its remove follows later in the feed.
      if (!q || q.examId !== exam.id) return [];
      const question = buildDataQuestion(q.row, ctx.supabaseUrl);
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
    const q = (await loadSharedQuestions(ctx.admin, [id])).get(id);
    const licensed = q && g.auth.exams.some((e) => e.exam_id === q.examId && e.status === "active");
    if (!q || !licensed) {
      await recordRows(ctx.admin, g.auth.requestId, 0);
      return fail("not_found");
    }
    await recordRows(ctx.admin, g.auth.requestId, 1);
    return ok(buildDataQuestion(q.row, ctx.supabaseUrl));
  });
}

/** GET /v1/exams/{exam}/snapshot */
export function handleSnapshot(req: Request, slug: string, ctx: DataApiContext): Promise<Response> {
  return guarded("snapshot", async () => {
    // Host and key first, so a stranger learns nothing about our exams.
    if (!isDataApiRequestHost(requestHost(req))) return fail("not_found");
    if (!keyHashFromHeader(req.headers.get("authorization"))) return fail("invalid_key");
    const exam = await examForSlug(ctx.admin, slug);
    if (!exam) return fail("bad_request", `No exam is called "${slug}".`);

    const g = await gate(req, ctx, "snapshot", exam.id);
    if ("response" in g) return g.response;

    const row = await latestSnapshot(ctx.admin, exam.id);
    if (!row) {
      await recordRows(ctx.admin, g.auth.requestId, 0);
      return fail("snapshot_not_ready");
    }
    // Signed by Supabase with the project's own secret, so the link lasts its full 24 hours.
    const expiresAt = new Date(Date.now() + SNAPSHOT_LINK_SECONDS * 1000);
    const { data: link, error } = await ctx.admin.storage
      .from(SNAPSHOT_BUCKET)
      .createSignedUrl(row.path, SNAPSHOT_LINK_SECONDS, { download: `${slug}-${row.built_at.slice(0, 10)}.jsonl.gz` });
    if (error || !link) throw new Error(`snapshot link ${row.path}: ${error?.message ?? "none"}`);
    await recordRows(ctx.admin, g.auth.requestId, row.question_count);
    return ok(snapshotReply(row, slug, link.signedUrl, expiresAt));
  });
}

export type SnapshotCronContext = { admin: SupabaseClient; supabaseUrl: string; secret: string | undefined; now?: Date };

/**
 * GET /api/cron/data-snapshots: builds the next exam due tonight, one per
 * call, and says how many remain. The AWS stack's DataSnapshotFunction calls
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
    const due = await dueSnapshotExams(ctx.admin, ctx.now);
    if (due.length === 0) return Response.json({ ok: true, built: null, remaining: 0 }, { headers: NO_STORE });
    const started = Date.now();
    const rec = await buildExamSnapshot(ctx.admin, due[0], ctx.supabaseUrl, ctx.now);
    const built = { exam_id: rec.exam_id, question_count: rec.question_count, bytes: rec.bytes, seconds: (Date.now() - started) / 1000 };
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
