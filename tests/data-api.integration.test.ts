/**
 * Data API, phase 1 (migration 0344): the rules the DATABASE keeps for data
 * partners (startups licensing the PYQ bank for their own apps).
 *
 * - The change log: every edit a partner would receive is logged by triggers,
 *   whatever wrote it (an ingest script, an admin edit, a bulk fix), and
 *   nothing else is (answer stats, search text, animated solutions).
 * - Each question's version goes up by one per logged change.
 * - The feed reads the log in commit-safe order and expires old cursors.
 * - One checking function decides every API call: key, licence, exam grant,
 *   the 01:00-04:00 IST sync window, 60 calls a minute and the daily caps.
 * - Partner logins read only their own company's rows; never the key hashes,
 *   the change log or the never-shared list.
 *
 * Error codes and limits are the partner guide's (the API contract):
 * https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createHash, randomBytes } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn, SIGN_IN_TEST_TIMEOUT_MS } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const RUN_ID = testRunId();
const PASSWORD = `data-api-${RUN_ID}-pw`;
/** Fixture questions carry this year, so a never-shared rule can match them alone. */
const FIXTURE_YEAR = 1901;

type Change = { question_id: string; exam_id: string; action: string; reasons: string[] };

/** An IST wall-clock time as the timestamptz the checking function takes. */
const ist = (date: string, time: string) => new Date(`${date}T${time}:00+05:30`).toISOString();
const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

describe.skipIf(!HAS_ENV)("data API database rules (migration 0344)", () => {
  let admin: SupabaseClient;
  let orgId = "";
  let userId = "";
  let examId = "";
  let otherExamId = "";
  let subjectId = "";
  let chapterId = "";
  const questions: string[] = [];
  const partners: string[] = [];

  async function question(extra: Record<string, unknown> = {}): Promise<string> {
    const n = questions.length;
    const { data, error } = await admin
      .from("questions")
      .insert({
        org_id: orgId,
        exam_id: examId,
        subject_id: subjectId,
        chapter_id: chapterId,
        text: `data-api-test ${RUN_ID} ${n}`,
        difficulty: "EASY",
        content_hash: `data-api-${RUN_ID}-${n}`,
        created_by: userId,
        visibility: "PUBLIC",
        question_kind: "pyq",
        pyq_year: FIXTURE_YEAR,
        ...extra,
      })
      .select("id")
      .single();
    if (error) throw new Error(`question: ${error.message}`);
    questions.push(data!.id);
    return data!.id as string;
  }

  /** The change rows logged for one question, oldest first. */
  async function changes(questionId: string): Promise<Change[]> {
    const { data, error } = await admin
      .from("data_changes")
      .select("question_id, exam_id, action, reasons")
      .eq("question_id", questionId)
      .order("id");
    if (error) throw new Error(`changes: ${error.message}`);
    return (data ?? []) as Change[];
  }

  async function version(questionId: string): Promise<number | null> {
    const { data } = await admin
      .from("data_question_versions")
      .select("version")
      .eq("question_id", questionId)
      .maybeSingle();
    return (data?.version as number | undefined) ?? null;
  }

  async function must(p: PromiseLike<{ error: { message: string } | null }>, what: string) {
    const { error } = await p;
    if (error) throw new Error(`${what}: ${error.message}`);
  }

  async function partner(name: string, extra: Record<string, unknown> = {}): Promise<string> {
    const { data, error } = await admin
      .from("data_partners")
      .insert({ name: `${name} ${RUN_ID}`, contact_email: `partner-${RUN_ID}@test.local`, ...extra })
      .select("id")
      .single();
    if (error) throw new Error(`partner: ${error.message}`);
    partners.push(data!.id);
    return data!.id as string;
  }

  /** A key for a partner; returns the raw key (what the partner sends) and its id. */
  async function key(partnerId: string, extra: Record<string, unknown> = {}): Promise<{ raw: string; id: string }> {
    const raw = `pqv_live_${randomBytes(18).toString("hex")}`;
    const { data, error } = await admin
      .from("data_api_keys")
      .insert({ partner_id: partnerId, name: "test key", key_prefix: raw.slice(0, 12), key_hash: sha256(raw), ...extra })
      .select("id")
      .single();
    if (error) throw new Error(`key: ${error.message}`);
    return { raw, id: data!.id as string };
  }

  async function grant(partnerId: string, exam: string, startsOn: string, endsOn: string) {
    await must(
      admin.from("data_partner_grants").insert({ partner_id: partnerId, exam_id: exam, starts_on: startsOn, ends_on: endsOn }),
      "grant",
    );
  }

  type Auth = { ok: boolean; error?: string; retry_after?: number; partner_id?: string; key_id?: string; request_id?: number; exams?: { exam_id: string; status: string }[] };
  async function authorize(raw: string, endpoint: string, now: string, exam: string | null = null): Promise<Auth> {
    const { data, error } = await admin.rpc("data_api_authorize", {
      p_key_hash: sha256(raw),
      p_endpoint: endpoint,
      p_exam_id: exam,
      p_now: now,
    });
    if (error) throw new Error(`authorize: ${error.message}`);
    return data as Auth;
  }

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const { data: u, error: uErr } = await admin.auth.admin.createUser({
      email: `data-api-${RUN_ID}@test.local`,
      password: PASSWORD,
      email_confirm: true,
    });
    if (uErr) throw new Error(`user: ${uErr.message}`);
    userId = u.user!.id;
    const { data: org } = await admin.from("organizations").insert({ name: `Data API Org ${RUN_ID}` }).select("id").single();
    orgId = org!.id;
    const { data: exams } = await admin.from("exams").select("id").limit(2);
    examId = exams![0].id;
    otherExamId = exams![1].id;
    const { data: sb } = await admin.from("subjects").select("id").eq("exam_id", examId).limit(1).single();
    subjectId = sb!.id;
    // Our own chapter, so renaming it cannot disturb another test file.
    const { data: ch, error: chErr } = await admin
      .from("chapters")
      .insert({ subject_id: subjectId, name: `Data API Chapter ${RUN_ID}` })
      .select("id")
      .single();
    if (chErr) throw new Error(`chapter: ${chErr.message}`);
    chapterId = ch!.id;
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("data_never_shared").delete().like("reason", `%${RUN_ID}%`);
    if (partners.length) await admin.from("data_partners").delete().in("id", partners);
    if (questions.length) await admin.from("questions").delete().in("id", questions);
    if (questions.length) await admin.from("data_changes").delete().in("question_id", questions);
    if (questions.length) await admin.from("data_question_versions").delete().in("question_id", questions);
    if (chapterId) await admin.from("chapters").delete().eq("id", chapterId);
    if (orgId) await admin.from("organizations").delete().eq("id", orgId);
    if (userId) await admin.auth.admin.deleteUser(userId);
  });

  describe("the change log", () => {
    it("logs a new shared question as added, at version 1", async () => {
      const id = await question();
      expect(await changes(id)).toEqual([{ question_id: id, exam_id: examId, action: "upsert", reasons: ["added"] }]);
      expect(await version(id)).toBe(1);
    });

    it("logs nothing for a private question or a practice question", async () => {
      const priv = await question({ visibility: "PRIVATE" });
      const practice = await question({ question_kind: "practice" });
      // A blocked question is always PRIVATE too (questions_publish_blocked_private).
      const blocked = await question({ publish_blocked: "test: copyright", visibility: "PRIVATE" });
      expect(await changes(priv)).toEqual([]);
      expect(await changes(practice)).toEqual([]);
      expect(await changes(blocked)).toEqual([]);
    });

    it("ignores columns a partner never receives", async () => {
      const id = await question();
      await must(admin.from("questions").update({ attempt_stats: { n: 5 }, plain_text: "x", derived_model: "m" }).eq("id", id), "update");
      // Not in the payload either: marks, question numbers, set ids.
      await must(admin.from("questions").update({ marks: 4, neg_marks: 1, question_number: "Q7", set_id: "s1" }).eq("id", id), "marks");
      expect(await changes(id)).toHaveLength(1);
      expect(await version(id)).toBe(1);
    });

    it("names what changed, one reason per kind, and bumps the version", async () => {
      const id = await question();
      await must(admin.from("questions").update({ text: `edited ${RUN_ID}` }).eq("id", id), "text");
      await must(
        admin.from("questions").update({ solution: "worked", image_url: "https://example.test/f.png" }).eq("id", id),
        "solution + figure",
      );
      await must(admin.from("questions").update({ difficulty: "HARD" }).eq("id", id), "difficulty");
      await must(admin.from("questions").update({ pyq_month: "May", pyq_note: "Shift 1" }).eq("id", id), "sitting");
      await must(admin.from("questions").update({ numeric_answer: 4 }).eq("id", id), "numeric answer");
      const log = await changes(id);
      expect(log.map((c) => [c.action, [...c.reasons].sort()])).toEqual([
        ["upsert", ["added"]],
        ["upsert", ["text_changed"]],
        ["upsert", ["figure_changed", "solution_changed"]],
        ["upsert", ["classification_changed"]],
        ["upsert", ["details_changed"]],
        ["upsert", ["answer_changed"]],
      ]);
      expect(await version(id)).toBe(6);
    });

    it("logs option edits against their question", async () => {
      const id = await question();
      await must(
        admin.from("options").insert(["A", "B", "C", "D"].map((label) => ({ question_id: id, label, text: label, is_correct: false }))),
        "options",
      );
      await must(admin.from("options").update({ is_correct: true }).eq("question_id", id).eq("label", "B"), "key");
      await must(admin.from("options").update({ text: "fixed" }).eq("question_id", id).eq("label", "C"), "option text");
      const log = await changes(id);
      expect(log.map((c) => c.reasons)).toEqual([["added"], ["text_changed"], ["answer_changed"], ["text_changed"]]);
      expect(await version(id)).toBe(4);
    });

    it("logs a withdrawn question as free_mark", async () => {
      const id = await question();
      await must(admin.from("questions").update({ cancelled_note: "Dropped by the exam body." }).eq("id", id), "cancel");
      expect((await changes(id)).at(-1)).toMatchObject({ action: "upsert", reasons: ["free_mark"] });
    });

    it("removes a question that goes private, is blocked or is deleted, and re-adds it when shared again", async () => {
      const a = await question();
      await must(admin.from("questions").update({ visibility: "PRIVATE" }).eq("id", a), "private");
      await must(admin.from("questions").update({ text: `while private ${RUN_ID}` }).eq("id", a), "private edit");
      await must(admin.from("questions").update({ visibility: "PUBLIC" }).eq("id", a), "public");
      expect((await changes(a)).map((c) => [c.action, c.reasons])).toEqual([
        ["upsert", ["added"]],
        ["remove", ["no_longer_shared"]],
        ["upsert", ["added"]],
      ]);

      const b = await question();
      await must(admin.from("questions").update({ publish_blocked: "test: copyright", visibility: "PRIVATE" }).eq("id", b), "block");
      expect((await changes(b)).at(-1)).toMatchObject({ action: "remove", reasons: ["no_longer_shared"] });

      const c = await question();
      await must(admin.from("questions").delete().eq("id", c), "delete");
      expect((await changes(c)).at(-1)).toMatchObject({ question_id: c, exam_id: examId, action: "remove" });
    });

    it("moves a question between exams as a remove there and an add here", async () => {
      const { data: sbj } = await admin.from("subjects").select("id").eq("exam_id", otherExamId).limit(1).single();
      const { data: chp } = await admin.from("chapters").select("id").eq("subject_id", sbj!.id).limit(1).single();
      const id = await question();
      await must(
        admin.from("questions").update({ exam_id: otherExamId, subject_id: sbj!.id, chapter_id: chp!.id }).eq("id", id),
        "move",
      );
      const log = await changes(id);
      expect(log.slice(1).map((c) => [c.exam_id, c.action])).toEqual([
        [examId, "remove"],
        [otherExamId, "upsert"],
      ]);
    });

    it("logs a chapter rename as classification_changed for its shared questions", async () => {
      const id = await question();
      await must(admin.from("chapters").update({ name: `Data API Chapter renamed ${RUN_ID}` }).eq("id", chapterId), "rename");
      expect((await changes(id)).at(-1)).toMatchObject({ action: "upsert", reasons: ["classification_changed"] });
    });

    it("a never-shared rule removes its questions, silences their edits, and lifting it adds them back", async () => {
      const id = await question();
      const { data: rule, error } = await admin
        .from("data_never_shared")
        .insert({ exam_id: examId, year_from: FIXTURE_YEAR, year_to: FIXTURE_YEAR, reason: `test rule ${RUN_ID}` })
        .select("id")
        .single();
      if (error) throw new Error(`rule: ${error.message}`);
      await must(admin.from("questions").update({ text: `hidden edit ${RUN_ID}` }).eq("id", id), "edit");
      const { data: shared } = await admin.from("data_shared_questions").select("id").eq("id", id);
      expect(shared).toEqual([]);
      await must(admin.from("data_never_shared").delete().eq("id", rule!.id), "lift");
      expect((await changes(id)).map((c) => [c.action, c.reasons])).toEqual([
        ["upsert", ["added"]],
        ["remove", ["no_longer_shared"]],
        ["upsert", ["added"]],
      ]);
      const { data: back } = await admin.from("data_shared_questions").select("id, exam_id").eq("id", id);
      expect(back).toEqual([{ id, exam_id: examId }]);
    });

    it("refuses to edit a never-shared rule in place", async () => {
      const { data: rule } = await admin
        .from("data_never_shared")
        .insert({ exam_id: otherExamId, year_from: 1800, year_to: 1800, reason: `edit test ${RUN_ID}` })
        .select("id")
        .single();
      const { error } = await admin.from("data_never_shared").update({ year_to: 1801 }).eq("id", rule!.id);
      expect(error?.message).toMatch(/delete .* and add/i);
    });
  });

  describe("translations (migration 0347)", () => {
    async function options(id: string): Promise<{ id: string; label: string }[]> {
      await must(
        admin.from("options").insert(["A", "B"].map((label) => ({ question_id: id, label, text: label, is_correct: label === "A" }))),
        "options",
      );
      const { data } = await admin.from("options").select("id, label").eq("question_id", id).order("label");
      return (data ?? []) as { id: string; label: string }[];
    }

    it("logs a translation added, edited or removed as translation_changed, and bumps the version", async () => {
      const id = await question();
      const opts = await options(id);
      await must(admin.from("question_translations").insert({ question_id: id, lang: "hi", text: `प्रश्न ${RUN_ID}`, solution: "क्योंकि" }), "add");
      await must(
        admin.from("option_translations").insert(opts.map((o) => ({ option_id: o.id, lang: "hi", text: `विकल्प ${o.label}` }))),
        "add options",
      );
      await must(admin.from("question_translations").update({ solution: "सुधारा" }).eq("question_id", id).eq("lang", "hi"), "edit");
      await must(admin.from("option_translations").update({ text: "नया" }).eq("option_id", opts[0].id).eq("lang", "hi"), "edit option");
      await must(admin.from("option_translations").delete().eq("option_id", opts[1].id).eq("lang", "hi"), "remove option");
      await must(admin.from("question_translations").delete().eq("question_id", id).eq("lang", "hi"), "remove");
      expect((await changes(id)).map((c) => c.reasons)).toEqual([
        ["added"],
        ["text_changed"],
        ["translation_changed"],
        ["translation_changed"],
        ["translation_changed"],
        ["translation_changed"],
        ["translation_changed"],
        ["translation_changed"],
      ]);
      expect(await version(id)).toBe(8);
    });

    it("logs nothing when a translation is saved again unchanged, or only its time moves", async () => {
      const id = await question();
      await must(admin.from("question_translations").insert({ question_id: id, lang: "mr", text: `मराठी ${RUN_ID}` }), "add");
      const before = (await changes(id)).length;
      await must(admin.from("question_translations").update({ text: `मराठी ${RUN_ID}` }).eq("question_id", id).eq("lang", "mr"), "same");
      await must(
        admin.from("question_translations").update({ updated_at: new Date().toISOString() }).eq("question_id", id).eq("lang", "mr"),
        "time",
      );
      expect(await changes(id)).toHaveLength(before);
    });

    it("logs nothing for a question that is not shared", async () => {
      const id = await question({ visibility: "PRIVATE" });
      await must(admin.from("question_translations").insert({ question_id: id, lang: "te", text: "తెలుగు" }), "add");
      expect(await changes(id)).toEqual([]);
    });

    it("lets a partner hold only the languages we translate into", async () => {
      const p = await partner("Languages Co");
      await must(admin.from("data_partners").update({ languages: ["hi", "mr", "te", "bn", "ml"] }).eq("id", p), "all five");
      const { error } = await admin.from("data_partners").update({ languages: ["hi", "fr"] }).eq("id", p);
      expect(error?.code).toBe("23514");
      const { data } = await admin.from("data_partners").select("languages").eq("id", p).single();
      expect(data?.languages).toEqual(["hi", "mr", "te", "bn", "ml"]);
    });

    it("counts each exam's shared questions with a translation, per language", async () => {
      const shared = await question();
      const hidden = await question({ visibility: "PRIVATE" });
      for (const q of [shared, hidden]) {
        await must(admin.from("question_translations").insert({ question_id: q, lang: "bn", text: `বাংলা ${q}` }), "bn");
      }
      const count = async () => {
        const { data, error } = await admin.rpc("data_translation_counts", { p_exam_ids: [examId], p_langs: ["bn", "ml"] });
        if (error) throw new Error(`counts: ${error.message}`);
        return (data as { exam_id: string; lang: string; question_count: number }[]).find((r) => r.lang === "bn")?.question_count ?? 0;
      };
      const withOne = await count();
      await must(admin.from("question_translations").delete().eq("question_id", shared).eq("lang", "bn"), "drop");
      expect(withOne - (await count())).toBe(1);
    });
  });

  describe("the feed reader", () => {
    it("returns an exam's changes after a cursor in order, a page at a time", async () => {
      const first = await question();
      const second = await question();
      const { data: rows } = await admin
        .from("data_changes")
        .select("id, xid")
        .in("question_id", [first, second])
        .order("id");
      // Start just before our first row.
      const start = { xid: String(BigInt(rows![0].xid) - 1n), id: 0 };
      const page1 = await admin.rpc("data_api_changes", { p_exam_id: examId, p_after_xid: start.xid, p_after_id: start.id, p_limit: 1 });
      if (page1.error) throw new Error(page1.error.message);
      const p1 = page1.data as { ok: boolean; changes: { question_id: string }[]; next_xid: string; next_id: number; has_more: boolean };
      expect(p1.ok).toBe(true);
      expect(p1.changes).toHaveLength(1);
      expect(p1.has_more).toBe(true);
      const page2 = await admin.rpc("data_api_changes", { p_exam_id: examId, p_after_xid: p1.next_xid, p_after_id: p1.next_id, p_limit: 500 });
      const p2 = page2.data as { changes: { question_id: string }[] };
      const seen = [p1.changes[0].question_id, ...p2.changes.map((c) => c.question_id)];
      expect(seen.indexOf(first)).toBeGreaterThanOrEqual(0);
      expect(seen.indexOf(second)).toBeGreaterThan(seen.indexOf(first));
    });

    it("expires a cursor older than what has been pruned", async () => {
      const id = await question();
      const { data: row } = await admin.from("data_changes").select("id, xid").eq("question_id", id).single();
      const { error } = await admin.rpc("data_prune_logs", { p_before: new Date(Date.now() + 60_000).toISOString() });
      if (error) throw new Error(error.message);
      // A cursor just before a pruned row: the row it still needed is gone.
      const res = await admin.rpc("data_api_changes", { p_exam_id: examId, p_after_xid: row!.xid, p_after_id: row!.id - 1, p_limit: 10 });
      expect(res.data).toMatchObject({ ok: false, error: "cursor_expired" });
    });
  });

  describe("the checking function", () => {
    it("refuses an unknown key and a cancelled key", async () => {
      const p = await partner("Keys Co");
      const k = await key(p, { revoked_at: new Date().toISOString() });
      expect(await authorize("pqv_live_nope", "exams", ist("2030-03-01", "10:00"))).toMatchObject({ ok: false, error: "invalid_key" });
      expect(await authorize(k.raw, "exams", ist("2030-03-01", "10:00"))).toMatchObject({ ok: false, error: "key_cancelled" });
    });

    it("refuses an ended or suspended partner", async () => {
      const ended = await partner("Ended Co", { status: "ended" });
      const paused = await partner("Paused Co", { status: "suspended" });
      const late = await partner("Late Co", { licence_ends_on: "2030-02-28" });
      expect(await authorize((await key(ended)).raw, "exams", ist("2030-03-01", "10:00"))).toMatchObject({ error: "licence_ended" });
      expect(await authorize((await key(paused)).raw, "exams", ist("2030-03-01", "10:00"))).toMatchObject({ error: "licence_suspended" });
      expect(await authorize((await key(late)).raw, "exams", ist("2030-03-01", "10:00"))).toMatchObject({ error: "licence_ended" });
    });

    it("checks the exam grant by the IST date", async () => {
      const p = await partner("Grant Co");
      const k = await key(p);
      await grant(p, examId, "2030-01-01", "2030-06-30");
      expect(await authorize(k.raw, "snapshot", ist("2030-03-01", "10:00"), examId)).toMatchObject({ ok: true });
      expect(await authorize(k.raw, "snapshot", ist("2030-03-01", "10:00"), otherExamId)).toMatchObject({ error: "exam_not_licensed" });
      // 00:30 IST on 1 July is still 30 June in UTC: the IST date decides.
      expect(await authorize(k.raw, "snapshot", ist("2030-07-01", "00:30"), examId)).toMatchObject({ error: "licence_ended" });
      expect(await authorize(k.raw, "snapshot", ist("2029-12-31", "23:00"), examId)).toMatchObject({ error: "exam_not_licensed" });
      const ok = await authorize(k.raw, "exams", ist("2030-03-01", "10:00"));
      expect(ok).toMatchObject({ ok: true, partner_id: p, key_id: k.id });
      expect(ok.exams).toEqual([expect.objectContaining({ exam_id: examId, status: "active" })]);
    });

    it("answers the changes feed only from 01:00 to 04:00 IST", async () => {
      const p = await partner("Window Co");
      const k = await key(p);
      await grant(p, examId, "2030-01-01", "2030-12-31");
      const at = (t: string) => authorize(k.raw, "changes", ist("2030-04-02", t), examId);
      expect(await at("00:59")).toMatchObject({ error: "outside_sync_window" });
      expect(await at("01:00")).toMatchObject({ ok: true });
      expect(await at("03:59")).toMatchObject({ ok: true });
      expect(await at("04:00")).toMatchObject({ error: "outside_sync_window" });
      expect(await authorize(k.raw, "snapshot", ist("2030-04-02", "14:00"), examId)).toMatchObject({ ok: true });
    });

    it("allows 60 calls a minute per key, then says how long to wait", async () => {
      const p = await partner("Rate Co");
      const k = await key(p);
      const now = ist("2030-05-01", "12:00");
      for (let i = 0; i < 60; i++) expect(await authorize(k.raw, "exams", now)).toMatchObject({ ok: true });
      const over = await authorize(k.raw, "exams", now);
      expect(over).toMatchObject({ ok: false, error: "rate_limited" });
      expect(over.retry_after).toBeGreaterThanOrEqual(1);
      expect(await authorize(k.raw, "exams", ist("2030-05-01", "12:02"))).toMatchObject({ ok: true });
    }, 60_000);

    it("caps snapshot calls at 20 a day per company, resetting at 00:00 IST", async () => {
      const p = await partner("Daily Co");
      const k1 = await key(p);
      const k2 = await key(p);
      await grant(p, examId, "2030-01-01", "2030-12-31");
      for (let i = 0; i < 20; i++) {
        const k = i % 2 ? k1 : k2;
        expect(await authorize(k.raw, "snapshot", ist("2030-06-10", `1${Math.floor(i / 10)}:${String(i % 10).padStart(2, "0")}`), examId)).toMatchObject({ ok: true });
      }
      expect(await authorize(k1.raw, "snapshot", ist("2030-06-10", "23:59"), examId)).toMatchObject({ error: "daily_limit" });
      expect(await authorize(k1.raw, "snapshot", ist("2030-06-11", "00:00"), examId)).toMatchObject({ ok: true });
    }, 60_000);

    it("logs each call and stamps the key's last use", async () => {
      const p = await partner("Log Co");
      const k = await key(p);
      const res = await authorize(k.raw, "exams", ist("2030-08-01", "09:00"));
      const { data: req } = await admin.from("data_api_requests").select("partner_id, key_id, endpoint, outcome").eq("id", res.request_id!).single();
      expect(req).toEqual({ partner_id: p, key_id: k.id, endpoint: "exams", outcome: "ok" });
      const { data: kk } = await admin.from("data_api_keys").select("last_used_at").eq("id", k.id).single();
      expect(kk!.last_used_at).not.toBeNull();
    });

    it("refuses an endpoint it does not know", async () => {
      const p = await partner("Bad Co");
      const k = await key(p);
      const { error } = await admin.rpc("data_api_authorize", {
        p_key_hash: sha256(k.raw),
        p_endpoint: "everything",
        p_exam_id: null,
        p_now: ist("2030-08-01", "09:00"),
      });
      expect(error?.message).toMatch(/endpoint/i);
    });
  });

  describe("who can read what", { timeout: SIGN_IN_TEST_TIMEOUT_MS }, () => {
    it("a partner login reads its own company only, never key hashes, the log or the never-shared list", async () => {
      const mine = await partner("Mine Co");
      const theirs = await partner("Theirs Co");
      await key(mine);
      await key(theirs);
      await grant(mine, examId, "2030-01-01", "2030-12-31");
      await must(admin.from("data_partner_members").insert({ partner_id: mine, user_id: userId, role: "owner" }), "member");

      const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
      const me = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      await mustSignIn("data partner", me, { email: `data-api-${RUN_ID}@test.local`, password: PASSWORD });

      const ps = await me.from("data_partners").select("id");
      expect(ps.data?.map((r) => r.id)).toEqual([mine]);
      const keys = await me.from("data_api_keys").select("id, partner_id, key_prefix");
      expect(keys.data?.every((r) => r.partner_id === mine)).toBe(true);
      expect(keys.data).toHaveLength(1);
      const hash = await me.from("data_api_keys").select("key_hash");
      expect(hash.error).not.toBeNull();
      const grants = await me.from("data_partner_grants").select("partner_id");
      expect(grants.data).toEqual([{ partner_id: mine }]);
      expect((await me.from("data_changes").select("id").limit(1)).data ?? []).toEqual([]);
      expect((await me.from("data_never_shared").select("id").limit(1)).data ?? []).toEqual([]);
      const rpc = await me.rpc("data_api_authorize", { p_key_hash: "x", p_endpoint: "exams", p_exam_id: null, p_now: null });
      expect(rpc.error).not.toBeNull();

      const anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      expect((await anon.from("data_partners").select("id")).data ?? []).toEqual([]);
    });
  });
});
