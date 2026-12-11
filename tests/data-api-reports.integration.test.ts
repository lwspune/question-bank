/**
 * Data API Phase 6b, reports back (migration 0348), against the test
 * database: the table's rules, the report calls' own daily bucket, the three
 * calls end to end through the same handlers the route files call, the
 * superadmin's resolve, and what a partner login can read.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createHash } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { handleFileReport, handleReport, handleReports, type DataApiContext } from "@/lib/dataApi/handlers";
import { newApiKey } from "@/lib/dataApi/keys";
import { countOpenReports, listOpenReports, listPortalReports, resolveReport } from "@/lib/dataApi/reportsService";
import { getExamByName } from "@/lib/exam/examContext";
import { istDayStart } from "@/lib/dataApi/portal";
import { mustSignIn, SIGN_IN_TEST_TIMEOUT_MS } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const RUN_ID = testRunId();
const PASSWORD = `data-reports-${RUN_ID}-pw`;
// The real clock: report rows are stamped by the database's own now(), and
// the 90-day list window is measured from the call's time.
const NOW = new Date();
const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

type Body = { ok: boolean; data?: Record<string, unknown>; error?: { code: string; message: string } };
type Report = { id: string; question_id: string; exam: string; category: string; status: string; note: string | null; reference: string | null };

describe.skipIf(!HAS_ENV)("data API reports back (migration 0348)", () => {
  let admin: SupabaseClient;
  let ctx: DataApiContext;
  let orgId = "";
  let userId = "";
  let examId = "";
  let examSlug = "";
  let otherExamId = "";
  let subjectId = "";
  let chapterId = "";
  let otherSubjectId = "";
  let otherChapterId = "";
  const partners: string[] = [];
  const questions: string[] = [];

  type Row = { id: string } & Record<string, unknown>;
  /** The data of a call that must succeed, typed by the caller (the client here is untyped). */
  async function must<T = Row>(p: PromiseLike<{ data: unknown; error: { message: string } | null }>, what: string): Promise<T> {
    const { data, error } = await p;
    if (error) throw new Error(`${what}: ${error.message}`);
    return data as T;
  }

  async function partner(name: string): Promise<{ id: string; key: string; keyId: string }> {
    const p = await must(
      admin.from("data_partners").insert({ name: `${name} ${RUN_ID}`, contact_email: `reports-${RUN_ID}@test.local` }).select("id").single(),
      "partner",
    );
    partners.push(p.id);
    const k = newApiKey();
    const row = await must(
      admin.from("data_api_keys").insert({ partner_id: p.id, name: "reports", key_prefix: k.prefix, key_hash: k.hash }).select("id").single(),
      "key",
    );
    await must(admin.from("data_partner_grants").insert({ partner_id: p.id, exam_id: examId, starts_on: "2020-01-01", ends_on: "2099-12-31" }), "grant");
    return { id: p.id, key: k.raw, keyId: row.id };
  }

  async function question(extra: Record<string, unknown> = {}, exam = { exam_id: examId, subject_id: subjectId, chapter_id: chapterId }) {
    const n = questions.length;
    const q = await must(
      admin
        .from("questions")
        .insert({
          org_id: orgId,
          ...exam,
          text: `data-reports ${RUN_ID} ${n}`,
          difficulty: "MODERATE",
          content_hash: `data-reports-${RUN_ID}-${n}`,
          created_by: userId,
          visibility: "PUBLIC",
          question_kind: "pyq",
          pyq_year: 2024,
          ...extra,
        })
        .select("id")
        .single(),
      "question",
    );
    questions.push(q.id);
    return q.id as string;
  }

  const post = (key: string, payload: unknown, raw = false) =>
    new Request("http://localhost/v1/reports", {
      method: "POST",
      headers: { host: "data.localhost:3000", authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: raw ? (payload as string) : JSON.stringify(payload),
    });
  const get = (key: string, path: string) =>
    new Request(`http://localhost${path}`, { headers: { host: "data.localhost:3000", authorization: `Bearer ${key}` } });
  const body = async (r: Response) => (await r.json()) as Body;

  async function file(key: string, payload: Record<string, unknown>): Promise<{ status: number; report: Report; b: Body }> {
    const r = await handleFileReport(post(key, payload), ctx);
    const b = await body(r);
    return { status: r.status, report: b.data as unknown as Report, b };
  }

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    ctx = { admin, supabaseUrl: url, now: NOW };
    const { data: u } = await admin.auth.admin.createUser({ email: `data-reports-${RUN_ID}@test.local`, password: PASSWORD, email_confirm: true });
    userId = u.user!.id;
    const org = await must<{ id: string }>(admin.from("organizations").insert({ name: `Data Reports ${RUN_ID}` }).select("id").single(), "org");
    orgId = org.id;
    const { data: exams } = await admin.from("exams").select("id, name");
    const known = (exams ?? []).filter((e) => getExamByName(e.name as string));
    examId = known[0].id as string;
    examSlug = getExamByName(known[0].name as string)!.slug;
    otherExamId = known[1].id as string;
    subjectId = (await must<{ id: string }>(admin.from("subjects").select("id").eq("exam_id", examId).limit(1).single(), "subject")).id;
    chapterId = (await must<{ id: string }>(admin.from("chapters").select("id").eq("subject_id", subjectId).limit(1).single(), "chapter")).id;
    otherSubjectId = (await must<{ id: string }>(admin.from("subjects").select("id").eq("exam_id", otherExamId).limit(1).single(), "subject 2")).id;
    otherChapterId = (await must<{ id: string }>(admin.from("chapters").select("id").eq("subject_id", otherSubjectId).limit(1).single(), "chapter 2")).id;
  });

  afterAll(async () => {
    if (!admin) return;
    if (partners.length) await admin.from("data_partners").delete().in("id", partners);
    if (questions.length) {
      await admin.from("questions").delete().in("id", questions);
      await admin.from("data_changes").delete().in("question_id", questions);
      await admin.from("data_question_versions").delete().in("question_id", questions);
    }
    if (orgId) await admin.from("organizations").delete().eq("id", orgId);
    if (userId) await admin.auth.admin.deleteUser(userId);
  });

  describe("the table's rules", () => {
    it("takes only our categories, statuses and lengths, and a closed report has a time", async () => {
      const p = await partner("Rules Co");
      const qid = await question();
      const base = { partner_id: p.id, question_id: qid, exam_id: examId, category: "typo", details: "x" };
      expect((await admin.from("data_partner_reports").insert({ ...base, category: "wrong-answer" })).error).not.toBeNull();
      expect((await admin.from("data_partner_reports").insert({ ...base, details: "  " })).error).not.toBeNull();
      expect((await admin.from("data_partner_reports").insert({ ...base, details: "d".repeat(2001) })).error).not.toBeNull();
      expect((await admin.from("data_partner_reports").insert({ ...base, reference: "r".repeat(101) })).error).not.toBeNull();
      expect((await admin.from("data_partner_reports").insert({ ...base, status: "closed" })).error).not.toBeNull();
      expect((await admin.from("data_partner_reports").insert({ ...base, status: "fixed" })).error).not.toBeNull();
      expect((await admin.from("data_partner_reports").insert({ ...base, status: "fixed", resolved_at: NOW.toISOString() })).error).toBeNull();
    });

    it("keeps a reference unique per company, not across companies", async () => {
      const a = await partner("Ref A");
      const b = await partner("Ref B");
      const qid = await question();
      const row = (partner_id: string) => ({ partner_id, question_id: qid, exam_id: examId, category: "other", details: "d", reference: "T-1" });
      expect((await admin.from("data_partner_reports").insert(row(a.id))).error).toBeNull();
      expect((await admin.from("data_partner_reports").insert(row(a.id))).error).not.toBeNull();
      expect((await admin.from("data_partner_reports").insert(row(b.id))).error).toBeNull();
    });

    it("gives report calls their own 200 a day, apart from the lookups", async () => {
      const p = await partner("Cap Co");
      const at = new Date(NOW.getTime() - 1000).toISOString();
      const rows = Array.from({ length: 200 }, () => ({ partner_id: p.id, endpoint: "report", outcome: "ok", at }));
      await must(admin.from("data_api_requests").insert(rows), "requests");
      const auth = (endpoint: string) =>
        admin.rpc("data_api_authorize", { p_key_hash: sha256(p.key), p_endpoint: endpoint, p_exam_id: null, p_now: NOW.toISOString() });
      expect((await auth("report")).data).toMatchObject({ ok: false, error: "daily_limit" });
      expect((await auth("reports")).data).toMatchObject({ ok: true });
      expect((await auth("question")).data).toMatchObject({ ok: true });
      // The next day in India starts the count again.
      const tomorrow = await admin.rpc("data_api_authorize", {
        p_key_hash: sha256(p.key), p_endpoint: "report", p_exam_id: null, p_now: new Date(istDayStart(NOW).getTime() + 86_400_000).toISOString(),
      });
      expect(tomorrow.data).toMatchObject({ ok: true });
    });
  });

  describe("POST /v1/reports", () => {
    it("files a report on a licensed question and logs the call", async () => {
      const p = await partner("File Co");
      const qid = await question();
      const { status, report } = await file(p.key, { question_id: qid, category: "wrong_answer", details: "Key B, working gives C." });
      expect(status).toBe(201);
      expect(report).toMatchObject({ question_id: qid, exam: examSlug, category: "wrong_answer", status: "open", note: null, reference: null });
      const saved = await must<Record<string, unknown>>(admin.from("data_partner_reports").select("partner_id, key_id, exam_id").eq("id", report.id).single(), "saved");
      expect(saved).toEqual({ partner_id: p.id, key_id: p.keyId, exam_id: examId });
      const log = await must<Record<string, unknown>[]>(admin.from("data_api_requests").select("endpoint, outcome, rows").eq("partner_id", p.id), "log");
      expect(log).toEqual([{ endpoint: "report", outcome: "ok", rows: 1 }]);
    });

    it("answers a retry with the same reference with the report it already has", async () => {
      const p = await partner("Retry Co");
      const qid = await question();
      const first = await file(p.key, { question_id: qid, category: "typo", details: "Stray bracket.", reference: "JIRA-7" });
      const again = await file(p.key, { question_id: qid, category: "typo", details: "Stray bracket.", reference: "JIRA-7" });
      expect(first.status).toBe(201);
      expect(again.status).toBe(200);
      expect(again.report.id).toBe(first.report.id);
      const { count } = await admin.from("data_partner_reports").select("id", { count: "exact", head: true }).eq("partner_id", p.id);
      expect(count).toBe(1);
    });

    it("says not_found for a question outside the licence, and does not count it", async () => {
      const p = await partner("Outside Co");
      const elsewhere = await question({}, { exam_id: otherExamId, subject_id: otherSubjectId, chapter_id: otherChapterId });
      const hidden = await question({ visibility: "PRIVATE" });
      for (const qid of [elsewhere, hidden, "00000000-0000-4000-8000-000000000000"]) {
        const r = await file(p.key, { question_id: qid, category: "other", details: "d" });
        expect(r.status, qid).toBe(404);
        expect(r.b.error?.code).toBe("not_found");
      }
      const log = await must<Record<string, unknown>[]>(admin.from("data_api_requests").select("outcome").eq("partner_id", p.id), "log");
      expect(log.map((l) => l.outcome)).toEqual(["not_found", "not_found", "not_found"]);
      const { count } = await admin.from("data_partner_reports").select("id", { count: "exact", head: true }).eq("partner_id", p.id);
      expect(count).toBe(0);
    });

    it("refuses a bad body with bad_request, and a missing key first", async () => {
      const p = await partner("Bad Body Co");
      const qid = await question();
      const bad = await handleFileReport(post(p.key, "{not json", true), ctx);
      expect(bad.status).toBe(400);
      const cat = await file(p.key, { question_id: qid, category: "nonsense", details: "d" });
      expect(cat.status).toBe(400);
      expect(cat.b.error?.message).toContain("wrong_answer");
      const nokey = await handleFileReport(
        new Request("http://localhost/v1/reports", { method: "POST", headers: { host: "data.localhost:3000" }, body: "{}" }),
        ctx,
      );
      expect(nokey.status).toBe(401);
      const www = await handleFileReport(
        new Request("http://localhost/v1/reports", { method: "POST", headers: { host: "www.pyqvault.com", authorization: `Bearer ${p.key}` }, body: "{}" }),
        ctx,
      );
      expect(www.status).toBe(404);
    });
  });

  describe("GET /v1/reports and /v1/reports/{id}", () => {
    it("lists the company's own reports, newest first, a page at a time, by status", async () => {
      const p = await partner("List Co");
      const other = await partner("List Other Co");
      const ids: string[] = [];
      for (let i = 0; i < 3; i++) {
        const qid = await question();
        ids.push((await file(p.key, { question_id: qid, category: "other", details: `report ${i}` })).report.id);
      }
      await file(other.key, { question_id: questions[questions.length - 1], category: "other", details: "theirs" });

      const page1 = await body(await handleReports(get(p.key, "/v1/reports?limit=2"), ctx));
      const d1 = page1.data as { reports: Report[]; next_cursor: string | null; has_more: boolean };
      expect(d1.reports.map((r) => r.id)).toEqual([ids[2], ids[1]]);
      expect(d1.has_more).toBe(true);
      const page2 = await body(await handleReports(get(p.key, `/v1/reports?limit=2&cursor=${d1.next_cursor}`), ctx));
      const d2 = page2.data as { reports: Report[]; has_more: boolean; next_cursor: string | null };
      expect(d2.reports.map((r) => r.id)).toEqual([ids[0]]);
      expect(d2.has_more).toBe(false);
      expect(d2.next_cursor).toBeNull();

      await resolveReport(admin, { id: ids[1], status: "no_change", note: "The key is right: see step 2.", now: NOW });
      const open = await body(await handleReports(get(p.key, "/v1/reports?status=open"), ctx));
      expect((open.data as { reports: Report[] }).reports.map((r) => r.id)).toEqual([ids[2], ids[0]]);

      const bad = await handleReports(get(p.key, "/v1/reports?status=closed"), ctx);
      expect(bad.status).toBe(400);
    });

    it("gives one report with our status and note, and nobody else's", async () => {
      const p = await partner("One Co");
      const other = await partner("One Other Co");
      const qid = await question();
      const { report } = await file(p.key, { question_id: qid, category: "figure", details: "Figure missing." });
      await resolveReport(admin, { id: report.id, status: "fixed", note: "Figure added.", now: NOW });

      const mine = await handleReport(get(p.key, `/v1/reports/${report.id}`), report.id, ctx);
      expect(mine.status).toBe(200);
      expect((await body(mine)).data).toMatchObject({ id: report.id, status: "fixed", note: "Figure added.", exam: examSlug });
      const theirs = await handleReport(get(other.key, `/v1/reports/${report.id}`), report.id, ctx);
      expect(theirs.status).toBe(404);
      const junk = await handleReport(get(p.key, "/v1/reports/42"), "42", ctx);
      expect(junk.status).toBe(404);
      const log = await must<Record<string, unknown>[]>(admin.from("data_api_requests").select("endpoint").eq("partner_id", p.id).neq("endpoint", "report"), "log");
      expect(log.map((l) => l.endpoint)).toEqual(["reports", "reports"]);
    });
  });

  describe("our side", () => {
    it("lists open reports with the company and question, counts them, and closes one with a note", async () => {
      const p = await partner("Queue Co");
      const qid = await question();
      const { report } = await file(p.key, { question_id: qid, category: "wrong_solution", details: "Step 3 drops a sign.", reference: "Q-9" });
      const before = await countOpenReports(admin);
      const queue = await listOpenReports(admin);
      const row = queue.find((r) => r.id === report.id);
      expect(row).toMatchObject({ partnerName: `Queue Co ${RUN_ID}`, questionId: qid, category: "wrong_solution", reference: "Q-9" });
      expect(row?.questionText).toContain(`data-reports ${RUN_ID}`);

      expect(await resolveReport(admin, { id: report.id, status: "open", note: null, now: NOW })).toMatchObject({ ok: false });
      expect(await resolveReport(admin, { id: report.id, status: "fixed", note: "  Sign fixed in step 3. ", now: NOW })).toEqual({ ok: true });
      const saved = await must<{ status: string; resolution_note: string | null; resolved_at: string }>(admin.from("data_partner_reports").select("status, resolution_note, resolved_at").eq("id", report.id).single(), "saved");
      expect(saved).toMatchObject({ status: "fixed", resolution_note: "Sign fixed in step 3." });
      expect(new Date(saved.resolved_at as string).toISOString()).toBe(NOW.toISOString());
      expect(await countOpenReports(admin)).toBe(before - 1);
      expect((await listOpenReports(admin)).some((r) => r.id === report.id)).toBe(false);
      expect(await resolveReport(admin, { id: "00000000-0000-4000-8000-000000000000", status: "fixed", note: null, now: NOW })).toMatchObject({ ok: false });
    });
  });

  describe("a partner login", { timeout: SIGN_IN_TEST_TIMEOUT_MS }, () => {
    it("reads its own company's reports only, and writes none", async () => {
      const mine = await partner("Login Mine Co");
      const theirs = await partner("Login Theirs Co");
      const qid = await question();
      const { report } = await file(mine.key, { question_id: qid, category: "typo", details: "Mine." });
      await file(theirs.key, { question_id: qid, category: "typo", details: "Theirs." });
      await resolveReport(admin, { id: report.id, status: "duplicate", note: "Same as your earlier report.", now: NOW });
      await must(admin.from("data_partner_members").insert({ partner_id: mine.id, user_id: userId, role: "owner" }), "member");

      const me = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      await mustSignIn("data partner", me, { email: `data-reports-${RUN_ID}@test.local`, password: PASSWORD });
      const rows = await listPortalReports(me, mine.id, NOW);
      expect(rows.map((r) => [r.id, r.status, r.note])).toEqual([[report.id, "duplicate", "Same as your earlier report."]]);
      expect(await listPortalReports(me, theirs.id, NOW)).toEqual([]);
      const write = await me.from("data_partner_reports").insert({ partner_id: mine.id, question_id: qid, exam_id: examId, category: "other", details: "x" });
      expect(write.error).not.toBeNull();
      const edit = await me.from("data_partner_reports").update({ status: "open" }).eq("id", report.id).select("id");
      expect(edit.data ?? []).toEqual([]);
    });
  });
});
