/**
 * Data API, phase 2: the three calls end to end against the test database,
 * through the same handlers the route files call. The clock is fixed inside
 * the 01:00-04:00 IST sync window where the feed needs it.
 *
 * Contract: the partner guide, https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { handleChanges, handleExams, handleNotFound, handleQuestion, type DataApiContext } from "@/lib/dataApi/handlers";
import { encodeCursor } from "@/lib/dataApi/cursor";
import { newApiKey } from "@/lib/dataApi/keys";
import { getExamByName } from "@/lib/exam/examContext";
import { testRunId } from "./helpers/runId";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const RUN_ID = testRunId();
const IN_WINDOW = new Date("2031-02-03T02:00:00+05:30");
const MIDDAY = new Date("2031-02-03T12:00:00+05:30");

type Body = { ok: boolean; data?: Record<string, unknown>; error?: { code: string; message: string } };

describe.skipIf(!HAS_ENV)("data API calls (phase 2)", () => {
  let admin: SupabaseClient;
  let ctx: (now: Date) => DataApiContext;
  let orgId = "";
  let userId = "";
  let examId = "";
  let examSlug = "";
  let otherExamId = "";
  let subjectId = "";
  let chapterId = "";
  let partnerId = "";
  let key = "";
  const questions: string[] = [];

  async function question(extra: Record<string, unknown> = {}, exam = { exam_id: examId, subject_id: subjectId, chapter_id: chapterId }) {
    const n = questions.length;
    const { data, error } = await admin
      .from("questions")
      .insert({
        org_id: orgId,
        ...exam,
        text: `data-api-route ${RUN_ID} ${n}`,
        difficulty: "MODERATE",
        content_hash: `data-api-route-${RUN_ID}-${n}`,
        created_by: userId,
        visibility: "PUBLIC",
        question_kind: "pyq",
        pyq_year: 2024,
        pyq_month: "May",
        solution: "Because.",
        ...extra,
      })
      .select("id")
      .single();
    if (error) throw new Error(`question: ${error.message}`);
    questions.push(data!.id);
    await admin.from("options").insert(
      ["A", "B", "C", "D"].map((label) => ({ question_id: data!.id, label, text: `opt ${label}`, is_correct: label === "B" })),
    );
    return data!.id as string;
  }

  const call = (path: string, opts: { key?: string | null; host?: string } = {}) =>
    new Request(`http://localhost${path}`, {
      headers: {
        host: opts.host ?? "data.localhost:3000",
        ...(opts.key === null ? {} : { authorization: `Bearer ${opts.key ?? key}` }),
      },
    });
  const body = async (r: Response) => (await r.json()) as Body;

  /** A cursor just before the first logged change of these questions. */
  async function startCursor(ids: string[] = questions): Promise<string> {
    const { data } = await admin.from("data_changes").select("xid").in("question_id", ids).order("id").limit(1).single();
    return encodeCursor({ xid: String(BigInt(data!.xid) - 1n), id: "0" });
  }

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    ctx = (now) => ({ admin, supabaseUrl: url, now });
    const { data: u } = await admin.auth.admin.createUser({ email: `data-api-route-${RUN_ID}@test.local`, password: `pw-${RUN_ID}-x`, email_confirm: true });
    userId = u.user!.id;
    const { data: org } = await admin.from("organizations").insert({ name: `Data API Routes ${RUN_ID}` }).select("id").single();
    orgId = org!.id;
    // An exam the registry knows, so the call can be made by its slug.
    const { data: exams } = await admin.from("exams").select("id, name");
    const known = (exams ?? []).filter((e) => getExamByName(e.name as string));
    examId = known[0].id as string;
    examSlug = getExamByName(known[0].name as string)!.slug;
    otherExamId = known[1].id as string;
    const { data: sb } = await admin.from("subjects").select("id").eq("exam_id", examId).limit(1).single();
    subjectId = sb!.id;
    const { data: ch } = await admin.from("chapters").select("id").eq("subject_id", subjectId).limit(1).single();
    chapterId = ch!.id;

    const { data: p } = await admin
      .from("data_partners")
      .insert({ name: `Routes Co ${RUN_ID}`, contact_email: `routes-${RUN_ID}@test.local` })
      .select("id")
      .single();
    partnerId = p!.id;
    const k = newApiKey();
    key = k.raw;
    await admin.from("data_api_keys").insert({ partner_id: partnerId, name: "routes", key_prefix: k.prefix, key_hash: k.hash });
    await admin.from("data_partner_grants").insert({ partner_id: partnerId, exam_id: examId, starts_on: "2031-01-01", ends_on: "2031-12-31" });
  });

  afterAll(async () => {
    if (!admin) return;
    if (partnerId) await admin.from("data_partners").delete().eq("id", partnerId);
    if (questions.length) {
      await admin.from("questions").delete().in("id", questions);
      await admin.from("data_changes").delete().in("question_id", questions);
      await admin.from("data_question_versions").delete().in("question_id", questions);
    }
    if (orgId) await admin.from("organizations").delete().eq("id", orgId);
    if (userId) await admin.auth.admin.deleteUser(userId);
  });

  it("refuses a missing key, and answers nothing on another host", async () => {
    const r = await handleExams(call("/v1/exams", { key: null }), ctx(MIDDAY));
    expect(r.status).toBe(401);
    expect(await body(r)).toMatchObject({ ok: false, error: { code: "invalid_key" } });
    const www = await handleExams(call("/v1/exams", { host: "www.pyqvault.com" }), ctx(MIDDAY));
    expect(www.status).toBe(404);
    expect(www.headers.get("cache-control")).toBe("no-store");
  });

  it("lists the licensed exams with their counts", async () => {
    await question();
    const r = await handleExams(call("/v1/exams"), ctx(MIDDAY));
    expect(r.status).toBe(200);
    const b = await body(r);
    const exams = (b.data as { exams: Record<string, unknown>[] }).exams;
    expect(exams).toHaveLength(1);
    expect(exams[0]).toMatchObject({ slug: examSlug, access_until: "2031-12-31", status: "active" });
    expect(exams[0].question_count as number).toBeGreaterThan(0);
    expect((exams[0].subjects as string[]).length).toBeGreaterThan(0);
  });

  it("gives one question in the guide's shape, and 404 outside the licence", async () => {
    const id = await question({ pyq_note: "Paper 1 Shift 2" });
    const r = await handleQuestion(call(`/v1/questions/${id}`), id, ctx(MIDDAY));
    expect(r.status).toBe(200);
    const q = (await body(r)).data as Record<string, unknown>;
    expect(q).toMatchObject({
      id,
      version: expect.any(Number),
      exam: { slug: examSlug },
      sitting: { year: 2024, month: 5 },
      format: "mcq",
      difficulty: "moderate",
      correct_options: ["B"],
      numeric_answer: null,
      solution: "Because.",
      free_mark: false,
    });
    expect((q.options as unknown[]).length).toBe(4);

    const { data: sb } = await admin.from("subjects").select("id").eq("exam_id", otherExamId).limit(1).single();
    const { data: ch } = await admin.from("chapters").select("id").eq("subject_id", sb!.id).limit(1).single();
    const elsewhere = await question({}, { exam_id: otherExamId, subject_id: sb!.id, chapter_id: ch!.id });
    expect((await handleQuestion(call(`/v1/questions/${elsewhere}`), elsewhere, ctx(MIDDAY))).status).toBe(404);
    const priv = await question({ visibility: "PRIVATE" });
    expect((await handleQuestion(call(`/v1/questions/${priv}`), priv, ctx(MIDDAY))).status).toBe(404);
    expect((await handleQuestion(call("/v1/questions/nope"), "nope", ctx(MIDDAY))).status).toBe(404);
  });

  it("feeds an exam's changes in the window, a page at a time, with removes", async () => {
    const a = await question();
    const b = await question();
    await admin.from("questions").update({ visibility: "PRIVATE" }).eq("id", a);
    const cursor = await startCursor([a, b]);

    const outside = await handleChanges(call(`/v1/changes?exam=${examSlug}&cursor=${cursor}`), ctx(MIDDAY));
    expect(outside.status).toBe(403);
    expect((await body(outside)).error?.code).toBe("outside_sync_window");

    const seen: { action: string; id: string; reasons: string[]; question?: { id: string } }[] = [];
    let next = cursor;
    for (let i = 0; i < 300; i++) {
      const r = await handleChanges(call(`/v1/changes?exam=${examSlug}&cursor=${next}&limit=50`), ctx(IN_WINDOW));
      expect(r.status).toBe(200);
      const d = (await body(r)).data as { changes: typeof seen; next_cursor: string; has_more: boolean };
      seen.push(...d.changes);
      next = d.next_cursor;
      if (!d.has_more) break;
    }
    const ofA = seen.filter((c) => c.id === a).map((c) => c.action);
    expect(ofA.at(-1)).toBe("remove");
    // a's upserts are skipped once it is private: only its remove is served.
    expect(ofA).toEqual(["remove"]);
    const ofB = seen.filter((c) => c.id === b);
    expect(ofB.map((c) => c.action)).toContain("upsert");
    expect(ofB.find((c) => c.action === "upsert")!.question!.id).toBe(b);
  });

  it("refuses a bad cursor, a bad limit and an unknown exam", async () => {
    const bad = await handleChanges(call(`/v1/changes?exam=${examSlug}&cursor=c_nope`), ctx(IN_WINDOW));
    expect(bad.status).toBe(400);
    expect((await body(bad)).error?.code).toBe("bad_request");
    const cursor = await startCursor();
    expect((await handleChanges(call(`/v1/changes?exam=${examSlug}&cursor=${cursor}&limit=501`), ctx(IN_WINDOW))).status).toBe(400);
    expect((await handleChanges(call(`/v1/changes?exam=not-an-exam&cursor=${cursor}`), ctx(IN_WINDOW))).status).toBe(400);
  });

  it("answers any other path with the API's own 404", async () => {
    const r = handleNotFound();
    expect(r.status).toBe(404);
    expect(await body(r)).toMatchObject({ ok: false, error: { code: "not_found" } });
  });
});
