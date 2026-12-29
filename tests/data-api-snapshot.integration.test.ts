/**
 * Data API, phase 3: the nightly snapshot file end to end against the test
 * database and its storage. The feed position a build records, which exams
 * are due tonight, the file itself (it must hold exactly the shared
 * questions and match its sha256), the pruning of old files, the
 * /v1/exams/{exam}/snapshot call and the nightly route.
 *
 * Contract: the partner guide, https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX
 * ("GET /v1/exams/{exam}/snapshot", "Keeping in sync").
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { handleSnapshot, handleSnapshotCron, type DataApiContext } from "@/lib/dataApi/handlers";
import { buildExamSnapshot, dueSnapshots, snapshotHead } from "@/lib/dataApi/snapshotService";
import { SNAPSHOT_BUCKET, SNAPSHOT_KEEP, type SnapshotRecord } from "@/lib/dataApi/snapshot";
import { decodeCursor, encodeCursor } from "@/lib/dataApi/cursor";
import { readFeed } from "@/lib/dataApi/service";
import { newApiKey } from "@/lib/dataApi/keys";
import { getExamByName } from "@/lib/exam/examContext";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { testRunId } from "./helpers/runId";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const RUN_ID = testRunId();
const SECRET = `snapshot-cron-${RUN_ID}`;

type Body = { ok: boolean; data?: Record<string, unknown>; error?: { code: string; message: string } };

describe.skipIf(!HAS_ENV)("data API snapshots (phase 3)", { timeout: 120_000 }, () => {
  let admin: SupabaseClient;
  let url = "";
  let ctx: DataApiContext;
  let orgId = "";
  let userId = "";
  let examId = "";
  let examSlug = "";
  let otherExamId = "";
  let otherExamSlug = "";
  let subjectId = "";
  let chapterId = "";
  const partners: string[] = [];
  let mainPartner = "";
  let key = "";
  const questions: string[] = [];

  async function question(extra: Record<string, unknown> = {}) {
    const n = questions.length;
    const { data, error } = await admin
      .from("questions")
      .insert({
        org_id: orgId,
        exam_id: examId,
        subject_id: subjectId,
        chapter_id: chapterId,
        text: `data-api-snapshot ${RUN_ID} ${n}`,
        difficulty: "EASY",
        content_hash: `data-api-snapshot-${RUN_ID}-${n}`,
        created_by: userId,
        visibility: "PUBLIC",
        question_kind: "pyq",
        pyq_year: 2025,
        solution: "Because.",
        ...extra,
      })
      .select("id")
      .single();
    if (error) throw new Error(`question: ${error.message}`);
    questions.push(data!.id);
    await admin.from("options").insert(
      ["A", "B", "C", "D"].map((label) => ({ question_id: data!.id, label, text: `opt ${label}`, is_correct: label === "C" })),
    );
    return data!.id as string;
  }

  async function partner(status: "active" | "suspended", exam: string): Promise<string> {
    const { data, error } = await admin
      .from("data_partners")
      .insert({ name: `Snapshot Co ${RUN_ID} ${partners.length}`, contact_email: `snap-${RUN_ID}-${partners.length}@test.local`, status })
      .select("id")
      .single();
    if (error) throw new Error(`partner: ${error.message}`);
    partners.push(data!.id);
    await admin.from("data_partner_grants").insert({ partner_id: data!.id, exam_id: exam, starts_on: "2026-01-01", ends_on: "2099-12-31" });
    return data!.id as string;
  }

  async function snapshotsOf(exam: string, lang = "en"): Promise<SnapshotRecord[]> {
    const { data } = await admin
      .from("data_snapshots")
      .select("*")
      .eq("exam_id", exam)
      .eq("lang", lang)
      .order("built_at", { ascending: false });
    return (data ?? []) as SnapshotRecord[];
  }

  async function allSnapshotsOf(exam: string): Promise<SnapshotRecord[]> {
    const { data } = await admin.from("data_snapshots").select("*").eq("exam_id", exam);
    return (data ?? []) as SnapshotRecord[];
  }

  async function clearSnapshots(exam: string) {
    const rows = await allSnapshotsOf(exam);
    if (rows.length) await admin.storage.from(SNAPSHOT_BUCKET).remove(rows.map((r) => r.path));
    await admin.from("data_snapshots").delete().eq("exam_id", exam);
  }

  const call = (path: string, opts: { key?: string | null; host?: string } = {}) =>
    new Request(`http://localhost${path}`, {
      headers: {
        host: opts.host ?? "data.localhost:3000",
        ...(opts.key === null ? {} : { authorization: `Bearer ${opts.key ?? key}` }),
      },
    });
  const body = async (r: Response) => (await r.json()) as Body;

  beforeAll(async () => {
    url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    ctx = { admin, supabaseUrl: url };
    const { data: u } = await admin.auth.admin.createUser({ email: `data-api-snap-${RUN_ID}@test.local`, password: `pw-${RUN_ID}-x`, email_confirm: true });
    userId = u.user!.id;
    const { data: org } = await admin.from("organizations").insert({ name: `Data API Snapshots ${RUN_ID}` }).select("id").single();
    orgId = org!.id;
    const { data: exams } = await admin.from("exams").select("id, name").order("name");
    const known = (exams ?? []).filter((e) => getExamByName(e.name as string));
    examId = known[0].id as string;
    examSlug = getExamByName(known[0].name as string)!.slug;
    otherExamId = known[1].id as string;
    otherExamSlug = getExamByName(known[1].name as string)!.slug;
    const { data: sb } = await admin.from("subjects").select("id").eq("exam_id", examId).limit(1).single();
    subjectId = sb!.id;
    const { data: ch } = await admin.from("chapters").select("id").eq("subject_id", subjectId).limit(1).single();
    chapterId = ch!.id;
    await clearSnapshots(examId);

    const p = await partner("active", examId);
    mainPartner = p;
    const k = newApiKey();
    key = k.raw;
    await admin.from("data_api_keys").insert({ partner_id: p, name: "snapshots", key_prefix: k.prefix, key_hash: k.hash });
  });

  afterAll(async () => {
    if (!admin) return;
    if (examId) await clearSnapshots(examId);
    if (partners.length) await admin.from("data_partners").delete().in("id", partners);
    if (questions.length) {
      await admin.from("questions").delete().in("id", questions);
      await admin.from("data_changes").delete().in("question_id", questions);
      await admin.from("data_question_versions").delete().in("question_id", questions);
    }
    if (orgId) await admin.from("organizations").delete().eq("id", orgId);
    if (userId) await admin.auth.admin.deleteUser(userId);
  });

  it("records a feed position after every change already made, and before every change to come", async () => {
    const id = await question();
    const head = await snapshotHead(admin, examId);
    const before = await readFeed(admin, examId, head, 500);
    expect(before.ok && before.changes.some((c) => c.question_id === id)).toBe(false);

    await admin.from("questions").update({ solution: "Because, again." }).eq("id", id);
    const after = await readFeed(admin, examId, head, 500);
    expect(after.ok && after.changes.some((c) => c.question_id === id)).toBe(true);
  });

  it("lists an exam as due when an active partner holds it and it has no file today", async () => {
    await partner("suspended", otherExamId);
    const due = await dueSnapshots(admin);
    expect(due).toContainEqual({ examId, lang: "en" });

    const { data: others } = await admin
      .from("data_partner_grants")
      .select("partner_id, data_partners!inner(status)")
      .eq("exam_id", otherExamId)
      .eq("data_partners.status", "active");
    // A suspended partner alone does not make an exam due (another run's active grant would).
    if ((others ?? []).length === 0) expect(due.map((d) => d.examId)).not.toContain(otherExamId);
  });

  it("answers snapshot_not_ready before the first build, and 403 for an exam it does not hold", async () => {
    const r = await handleSnapshot(call(`/v1/exams/${examSlug}/snapshot`), examSlug, ctx);
    expect(r.status).toBe(503);
    expect(await body(r)).toMatchObject({ ok: false, error: { code: "snapshot_not_ready" } });

    const other = await handleSnapshot(call(`/v1/exams/${otherExamSlug}/snapshot`), otherExamSlug, ctx);
    expect(other.status).toBe(403);
    expect(await body(other)).toMatchObject({ error: { code: "exam_not_licensed" } });

    const bad = await handleSnapshot(call("/v1/exams/no-such-exam/snapshot"), "no-such-exam", ctx);
    expect(bad.status).toBe(400);
    const www = await handleSnapshot(call(`/v1/exams/${examSlug}/snapshot`, { host: "www.pyqvault.com" }), examSlug, ctx);
    expect(www.status).toBe(404);
  });

  it("builds a file of exactly the exam's shared questions, matching its sha256", async () => {
    const shared = await question();
    const hidden = await question({ visibility: "PRIVATE" });
    const practice = await question({ question_kind: "practice" });

    const sharedNow = async () =>
      new Set(
        (
          await readAllPages<{ id: string }>((f, t) =>
            admin.from("data_shared_questions").select("id").eq("exam_id", examId).order("id").range(f, t),
          )
        ).map((r) => r.id),
      );
    // Other test files write to the same exams at the same time, so the file is
    // checked against the shared set just before AND just after the build.
    const before = await sharedNow();
    const rec = await buildExamSnapshot(admin, examId, url);
    const after = await sharedNow();
    const { data: blob, error } = await admin.storage.from(SNAPSHOT_BUCKET).download(rec.path);
    expect(error).toBeNull();
    const gz = Buffer.from(await blob!.arrayBuffer());
    expect(gz.length).toBe(rec.bytes);
    expect(createHash("sha256").update(gz).digest("hex")).toBe(rec.sha256);

    const lines = gunzipSync(gz).toString("utf8").trimEnd().split("\n").map((l) => JSON.parse(l) as Record<string, unknown>);
    const ids = lines.map((l) => l.id as string);
    expect(rec.question_count).toBe(lines.length);
    expect([...ids].sort()).toEqual(ids);
    for (const id of before) if (after.has(id)) expect(ids).toContain(id);
    for (const id of ids) expect(before.has(id) || after.has(id)).toBe(true);
    expect(ids).toContain(shared);
    expect(ids).not.toContain(hidden);
    expect(ids).not.toContain(practice);
    const mine = lines.find((l) => l.id === shared)!;
    expect(mine).toMatchObject({ format: "mcq", correct_options: ["C"], version: expect.any(Number) });

    // The file and the feed meet: a change after the build arrives from the file's cursor.
    await admin.from("questions").update({ text: `data-api-snapshot ${RUN_ID} fixed` }).eq("id", shared);
    const feed = await readFeed(admin, examId, { xid: rec.cursor_xid, id: String(rec.cursor_id) }, 500);
    expect(feed.ok && feed.changes.some((c) => c.question_id === shared)).toBe(true);
  });

  it(`keeps only the newest ${SNAPSHOT_KEEP} files of an exam`, async () => {
    const built: SnapshotRecord[] = [];
    for (let i = 0; i < SNAPSHOT_KEEP + 1; i++) built.push(await buildExamSnapshot(admin, examId, url, new Date(Date.now() + (i + 1) * 1000)));
    const rows = await snapshotsOf(examId);
    expect(rows).toHaveLength(SNAPSHOT_KEEP);
    expect(rows.map((r) => r.id)).toEqual(built.slice(1).reverse().map((r) => r.id));
    const { data: gone } = await admin.storage.from(SNAPSHOT_BUCKET).download(built[0].path);
    expect(gone).toBeNull();
  });

  it("answers the newest file with a working 24-hour link", async () => {
    const r = await handleSnapshot(call(`/v1/exams/${examSlug}/snapshot`), examSlug, ctx);
    expect(r.status).toBe(200);
    expect(r.headers.get("cache-control")).toBe("no-store");
    const data = (await body(r)).data as Record<string, string | number>;
    const newest = (await snapshotsOf(examId))[0];
    expect(data).toMatchObject({
      exam: examSlug,
      question_count: newest.question_count,
      file_format: "jsonl.gz",
      file_sha256: newest.sha256,
      cursor: encodeCursor({ xid: newest.cursor_xid, id: String(newest.cursor_id) }),
    });
    expect(decodeCursor(data.cursor as string)).not.toBeNull();
    const hours = (Date.parse(data.file_expires_at as string) - Date.now()) / 3_600_000;
    expect(hours).toBeGreaterThan(23.9);
    expect(hours).toBeLessThanOrEqual(24);
    const file = await fetch(data.file_url as string);
    expect(file.status).toBe(200);
    const bytes = Buffer.from(await file.arrayBuffer());
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(newest.sha256);
  });

  it("the nightly route refuses a caller without the secret", async () => {
    const cronCall = (auth: string | null) =>
      new Request("http://localhost/api/cron/data-snapshots", { headers: auth ? { authorization: auth } : {} });
    expect((await handleSnapshotCron(cronCall(null), { ...ctx, secret: SECRET })).status).toBe(401);
    expect((await handleSnapshotCron(cronCall("Bearer wrong"), { ...ctx, secret: SECRET })).status).toBe(401);
    expect((await handleSnapshotCron(cronCall(`Bearer ${SECRET}`), { ...ctx, secret: undefined })).status).toBe(503);
  });

  it("the nightly route builds one due exam a call until none remain", async () => {
    await clearSnapshots(examId);
    const cronCall = () => new Request("http://localhost/api/cron/data-snapshots", { headers: { authorization: `Bearer ${SECRET}` } });
    let remaining = Infinity;
    for (let i = 0; i < 25 && remaining > 0; i++) {
      const r = await handleSnapshotCron(cronCall(), { ...ctx, secret: SECRET });
      expect(r.status).toBe(200);
      const b = (await r.json()) as { ok: boolean; remaining: number; built: { exam_id: string } | null };
      expect(b.ok).toBe(true);
      remaining = b.remaining;
    }
    expect(remaining).toBe(0);
    expect(await dueSnapshots(admin)).not.toContainEqual({ examId, lang: "en" });
    expect((await snapshotsOf(examId)).length).toBe(1);
  });

  // ---- Phase 6: a file per language a partner holds (migration 0347) ----

  async function translate(id: string, lang: string, labels: string[]) {
    await admin.from("question_translations").insert({ question_id: id, lang, text: `${lang} text ${id}`, solution: `${lang} solution` });
    const { data: opts } = await admin.from("options").select("id, label").eq("question_id", id).in("label", labels);
    if ((opts ?? []).length) {
      await admin
        .from("option_translations")
        .insert((opts ?? []).map((o) => ({ option_id: o.id, lang, text: `${lang} ${o.label}` })));
    }
  }

  const setLanguages = (languages: string[]) => admin.from("data_partners").update({ languages }).eq("id", mainPartner);

  it("lists a language as due when an active partner holds the exam in that language", async () => {
    // The nightly-route test above may have built one already, for another file's partner.
    const built = (await allSnapshotsOf(examId)).filter((r) => r.lang !== "en");
    if (built.length) {
      await admin.storage.from(SNAPSHOT_BUCKET).remove(built.map((r) => r.path));
      await admin.from("data_snapshots").delete().in("id", built.map((r) => r.id));
    }
    await setLanguages(["hi"]);
    await translate(await question(), "hi", []);
    const due = await dueSnapshots(admin);
    expect(due).toContainEqual({ examId, lang: "hi" });
  });

  it("does not list a language none of the exam's shared questions has (migration 0393)", async () => {
    await setLanguages(["ml"]);
    expect(await dueSnapshots(admin)).not.toContainEqual({ examId, lang: "ml" });
    // A translation of a question we do not share gives the partner nothing either.
    await translate(await question({ visibility: "PRIVATE" }), "ml", []);
    expect(await dueSnapshots(admin)).not.toContainEqual({ examId, lang: "ml" });
    // English is always built.
    const tomorrow = await dueSnapshots(admin, new Date(Date.now() + 24 * 3_600_000));
    expect(tomorrow).toContainEqual({ examId, lang: "en" });
    expect(tomorrow).not.toContainEqual({ examId, lang: "ml" });
  });

  it("builds a language once more after its last translation goes, so the old file is not served for good", async () => {
    await setLanguages(["ml"]);
    const yesterday = new Date(Date.now() - 24 * 3_600_000);
    const stamp = yesterday.toISOString().replace(/[-:]|\.\d+/g, "");
    const { error } = await admin.from("data_snapshots").insert({
      exam_id: examId, lang: "ml", built_at: yesterday.toISOString(), path: `${examId}/ml/${stamp}.jsonl.gz`,
      question_count: 2, bytes: 20, sha256: "0".repeat(64), cursor_xid: "1", cursor_id: 1,
    });
    expect(error).toBeNull();
    expect(await dueSnapshots(admin)).toContainEqual({ examId, lang: "ml" });
    const rec = await buildExamSnapshot(admin, examId, url, new Date(), "ml");
    expect(rec.question_count).toBe(0);
    // The day after, with an empty file newest, it is not built again.
    expect(await dueSnapshots(admin, new Date(Date.now() + 24 * 3_600_000))).not.toContainEqual({ examId, lang: "ml" });
  });

  it("answers no_translations, uncounted, for a language the exam has nothing in", async () => {
    await setLanguages(["ml", "te"]);
    // ml has an old empty file (the test above), te has none: both answer the same.
    for (const lang of ["ml", "te"]) {
      const r = await handleSnapshot(call(`/v1/exams/${examSlug}/snapshot?lang=${lang}`), examSlug, ctx);
      expect(r.status, lang).toBe(404);
      expect(await body(r), lang).toMatchObject({ ok: false, error: { code: "no_translations" } });
    }
    const { data: calls } = await admin
      .from("data_api_requests")
      .select("outcome")
      .eq("partner_id", mainPartner)
      .eq("endpoint", "snapshot")
      .order("id", { ascending: false })
      .limit(2);
    expect((calls ?? []).map((c) => c.outcome)).toEqual(["no_translations", "no_translations"]);

    // Translated today: its first file comes tonight.
    // The old empty ml file is not handed over meanwhile.
    for (const lang of ["ml", "te"]) {
      await translate(await question(), lang, []);
      const soon = await handleSnapshot(call(`/v1/exams/${examSlug}/snapshot?lang=${lang}`), examSlug, ctx);
      expect(soon.status, lang).toBe(503);
      expect(await body(soon), lang).toMatchObject({ error: { code: "snapshot_not_ready" } });
    }
    await setLanguages([]);
  });

  it("builds a language file of the shared questions translated into it, beside the English files", async () => {
    const englishBefore = (await snapshotsOf(examId)).map((r) => r.id);
    const done = await question();
    await translate(done, "hi", ["A", "B"]);
    const untranslated = await question();

    const rec = await buildExamSnapshot(admin, examId, url, new Date(), "hi");
    expect(rec.lang).toBe("hi");
    expect(rec.path.startsWith(`${examId}/hi/`)).toBe(true);
    const { data: blob } = await admin.storage.from(SNAPSHOT_BUCKET).download(rec.path);
    const gz = Buffer.from(await blob!.arrayBuffer());
    expect(createHash("sha256").update(gz).digest("hex")).toBe(rec.sha256);
    const lines = gunzipSync(gz).toString("utf8").trimEnd().split("\n").filter(Boolean).map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(rec.question_count).toBe(lines.length);
    for (const l of lines) expect(l.lang).toBe("hi");
    const mine = lines.find((l) => l.id === done)!;
    expect(mine).toMatchObject({
      lang: "hi",
      version: expect.any(Number),
      text: `hi text ${done}`,
      context: null,
      solution: "hi solution",
      options: [
        { label: "A", text: "hi A" },
        { label: "B", text: "hi B" },
        { label: "C", text: null },
        { label: "D", text: null },
      ],
    });
    expect(lines.map((l) => l.id)).not.toContain(untranslated);

    // A language build never prunes the English files.
    expect((await snapshotsOf(examId)).map((r) => r.id)).toEqual(englishBefore);
  });

  it("serves a language file only to a partner that holds the language", async () => {
    await setLanguages([]);
    const refused = await handleSnapshot(call(`/v1/exams/${examSlug}/snapshot?lang=hi`), examSlug, ctx);
    expect(refused.status).toBe(403);
    expect(await body(refused)).toMatchObject({ error: { code: "language_not_licensed" } });

    const unknown = await handleSnapshot(call(`/v1/exams/${examSlug}/snapshot?lang=fr`), examSlug, ctx);
    expect(unknown.status).toBe(400);
    expect(await body(unknown)).toMatchObject({ error: { code: "bad_request" } });

    await setLanguages(["hi"]);
    const ok = await handleSnapshot(call(`/v1/exams/${examSlug}/snapshot?lang=hi`), examSlug, ctx);
    expect(ok.status).toBe(200);
    const data = (await body(ok)).data as Record<string, string | number>;
    const newest = (await snapshotsOf(examId, "hi"))[0];
    expect(data).toMatchObject({ exam: examSlug, lang: "hi", file_sha256: newest.sha256, question_count: newest.question_count });

    const english = await handleSnapshot(call(`/v1/exams/${examSlug}/snapshot`), examSlug, ctx);
    expect(english.status).toBe(200);
    expect((await body(english)).data).not.toHaveProperty("lang");
    await setLanguages([]);
  });
});
