/**
 * The free-mock limit (migration 0120), enforced by a BEFORE INSERT trigger on
 * mock_attempts. It lives in the database, not the start route, because a
 * student's own JWT can insert an attempt straight through PostgREST — an
 * app-only check would be a button, not a limit.
 *
 * Rules pinned here:
 *   - limit NULL (the shipped default) = off; nothing is blocked
 *   - a student may START `free_mock_limit` DIFFERENT mocks from `counts_from`
 *   - a mock already started (any time) can be retaken without using a slot
 *   - a mock first started BEFORE `counts_from` does not use a slot
 *   - a mock pass, a teacher pass, and org staff are never blocked
 *   - the refusal is SQLSTATE PT402, which PostgREST serves as HTTP 402
 *   - my_mock_quota() reports the same numbers the trigger uses
 *   - a chapter test (scope 'sectional') counts against its OWN limit
 *     (free_chapter_test_limit, migration 0134), never against the mocks
 *   - my_mock_quota() also reports the practice-test day (migration 0156;
 *     its own rules are in practice-tests.integration.test.ts)
 *   - a paper a friend sent (migration 0166: a mock_invite_joins row) starts
 *     free past either limit and is not counted, unless the student had
 *     already started it before joining; someone else's join frees nobody
 *   - a pass covers the EXAMS it is for (migration 0206): the www pass
 *     (`mocks`) does not let a student past the limit on an IMAT mock, and
 *     the IMAT pass does not on an Indian one; my_mock_quota lists the
 *     user's passes as `passScopes`
 *   - an exam that frees MARKED papers only (migration 0256, IMAT): its papers
 *     marked free always start, every other full mock there needs the exam's
 *     pass, and none of its papers use the shared free mocks; the limit off
 *     still blocks nothing
 *   - an exam that turned paid (migration 0357, exams.paid_since): a test on
 *     it first started before paid_since uses no slot, one started after does
 *
 * The settings row is global, so this suite restores it in afterAll. Other
 * suites start at most one mock per user, so the limit cannot trip them.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { seedExamId } from "./helpers/seedExam";
import { takeSettingsTurn } from "./helpers/settingsTurn";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const PASSWORD = "free-mock-limit-pw-1234";
const RUN_ID = testRunId();
const FUTURE = new Date(Date.now() + 3600_000).toISOString();
const ROLES = [
  "student", "early", "mockpass", "teacherpass", "staff", "off", "invited", "inviter", "imatpass", "mocksonimat",
  "freeexam", "practicepass", "pathstudent", "marked", "markedpass", "markedoff", "turnedpaid",
] as const;
type Role = (typeof ROLES)[number];

describe.skipIf(!HAS_ENV)("free-mock limit (migration 0120)", () => {
  let admin: SupabaseClient;
  const ids = {} as Record<Role, string>;
  const clients = {} as Record<Role, SupabaseClient>;
  const mockIds: string[] = [];
  let orgId = "";
  const chapterIds: string[] = [];
  // An exam that asks for the IMAT pass (0206), and four full mocks in it.
  let imatExamId = "";
  const imatMockIds: string[] = [];
  // An exam that frees marked papers only (0256): paper 0 is marked free.
  let markedExamId = "";
  const markedMockIds: string[] = [];
  // A free exam (0210; ENEM today): its full mocks, chapter tests and
  // practice tests (practice tests are their owner's, so "freeexam"'s).
  let freeExamId = "";
  const freeTestIds: { full: string[]; sectional: string[]; custom: string[] } = { full: [], sectional: [], custom: [] };
  // An exam that turned paid (0357): paid_since sits after counts_from, and
  // "turnedpaid" sat three of its full mocks and one chapter test in between.
  let turnedExamId = "";
  const turnedTestIds: { full: string[]; sectional: string[] } = { full: [], sectional: [] };
  let saved: Record<string, unknown> | null = null;
  let countsFrom = "";

  const start = (role: Role, mockIdx: number) =>
    clients[role]
      .from("mock_attempts")
      .insert({ mock_id: mockIds[mockIdx], user_id: ids[role], expires_at: FUTURE })
      .select("id")
      .single();

  const startChapter = (role: Role, idx: number) =>
    clients[role]
      .from("mock_attempts")
      .insert({ mock_id: chapterIds[idx], user_id: ids[role], expires_at: FUTURE })
      .select("id")
      .single();

  const startImat = (role: Role, idx: number) =>
    clients[role]
      .from("mock_attempts")
      .insert({ mock_id: imatMockIds[idx], user_id: ids[role], expires_at: FUTURE })
      .select("id")
      .single();

  const startMarked = (role: Role, idx: number) =>
    clients[role]
      .from("mock_attempts")
      .insert({ mock_id: markedMockIds[idx], user_id: ids[role], expires_at: FUTURE })
      .select("id")
      .single();

  // The shared settings row, one file at a time (helpers/settingsTurn.ts): taken before reading it.
  let releaseSettings: (() => void) | null = null;
  beforeAll(async () => {
    releaseSettings = await takeSettingsTurn("free-mock-limit.integration");
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });

    for (const role of ROLES) {
      const email = `freemock-${role}-${RUN_ID}@test.local`;
      const { data } = await admin.auth.admin.createUser({
        email,
        password: PASSWORD,
        email_confirm: true,
      });
      ids[role] = data.user!.id;
      clients[role] = createClient(url, anon, { auth: { persistSession: false } });
      await mustSignIn(email, clients[role], { email, password: PASSWORD });
    }

    const exam = { id: await seedExamId(admin) };
    const { data: q } = await admin
      .from("questions")
      .select("id")
      .eq("visibility", "PUBLIC")
      .order("created_at", { ascending: true })
      .limit(1)
      .single();
    for (let i = 0; i < 6; i++) {
      const chapter = i >= 4;
      const { data, error } = await admin
        .from("mock_tests")
        .insert({
          id: randomUUID(),
          slug: `free-mock-limit-${i}-${RUN_ID}`,
          scope: chapter ? "sectional" : "full",
          exam_id: exam!.id,
          paper_code: "maths",
          pyq_year: 2099,
          title: `Free mock limit ${i} ${RUN_ID}`,
          duration_secs: 9000,
          marking: { correct: 2.5, wrong: -0.83 },
          sections: [{ key: "mathematics", label: "Mathematics", count: 1 }],
          questions: [
            { position: 1, questionId: q!.id, sectionKey: "mathematics", marks: 2.5, negMarks: -0.83 },
          ],
          total_questions: 1,
          total_marks: 2.5,
          status: "published",
        })
        .select("id")
        .single();
      expect(error).toBeNull();
      (chapter ? chapterIds : mockIds).push(data!.id);
    }

    const { data: imatExam, error: examErr } = await admin
      .from("exams")
      // "zz " so a fixture exam never sorts first: nine other test files take
      // "the first exam by name", and this one is deleted at the end (SUGGESTIONS.md ledger, 2026-11-16).
      .insert({ name: `zz pass scope exam ${RUN_ID}`, pass_scope: "imat" })
      .select("id")
      .single();
    expect(examErr).toBeNull();
    imatExamId = imatExam!.id;
    for (let i = 0; i < 4; i++) {
      const { data, error } = await admin
        .from("mock_tests")
        .insert({
          id: randomUUID(),
          slug: `free-mock-limit-imat-${i}-${RUN_ID}`,
          scope: "full",
          exam_id: imatExamId,
          paper_code: "maths",
          pyq_year: 2099,
          title: `Free mock limit IMAT ${i} ${RUN_ID}`,
          duration_secs: 9000,
          marking: { correct: 1.5, wrong: -0.4 },
          sections: [{ key: "mathematics", label: "Mathematics", count: 1 }],
          questions: [
            { position: 1, questionId: q!.id, sectionKey: "mathematics", marks: 1.5, negMarks: -0.4 },
          ],
          total_questions: 1,
          total_marks: 1.5,
          status: "published",
        })
        .select("id")
        .single();
      expect(error).toBeNull();
      imatMockIds.push(data!.id);
    }

    const { data: markedExam, error: markedErr } = await admin
      .from("exams")
      .insert({ name: `zz marked free exam ${RUN_ID}`, pass_scope: "imat", free_mocks_marked: true })
      .select("id")
      .single();
    expect(markedErr).toBeNull();
    markedExamId = markedExam!.id;
    for (let i = 0; i < 3; i++) {
      const { data, error } = await admin
        .from("mock_tests")
        .insert({
          id: randomUUID(),
          slug: `free-mock-limit-marked-${i}-${RUN_ID}`,
          scope: "full",
          exam_id: markedExamId,
          paper_code: "maths",
          pyq_year: 2099,
          title: `Free mock limit marked ${i} ${RUN_ID}`,
          duration_secs: 9000,
          marking: { correct: 1.5, wrong: -0.4 },
          sections: [{ key: "mathematics", label: "Mathematics", count: 1 }],
          questions: [
            { position: 1, questionId: q!.id, sectionKey: "mathematics", marks: 1.5, negMarks: -0.4 },
          ],
          total_questions: 1,
          total_marks: 1.5,
          status: "published",
          is_free: i === 0,
        })
        .select("id")
        .single();
      expect(error).toBeNull();
      markedMockIds.push(data!.id);
    }

    const { data: freeExam, error: freeErr } = await admin
      .from("exams")
      .insert({ name: `zz test free exam ${RUN_ID}`, pass_scope: "free" })
      .select("id")
      .single();
    expect(freeErr).toBeNull();
    freeExamId = freeExam!.id;
    for (const scope of ["full", "full", "full", "full", "sectional", "sectional", "custom", "custom"] as const) {
      const id = randomUUID();
      const { error } = await admin.from("mock_tests").insert({
        id,
        slug: `free-mock-limit-free-${scope}-${freeTestIds[scope].length}-${RUN_ID}`,
        scope,
        exam_id: freeExamId,
        paper_code: "maths",
        pyq_year: 2099,
        title: `Free mock limit free ${scope} ${RUN_ID}`,
        duration_secs: 9000,
        marking: { correct: 1, wrong: 0 },
        sections: [{ key: "mathematics", label: "Mathematics", count: 1 }],
        questions: [{ position: 1, questionId: q!.id, sectionKey: "mathematics", marks: 1, negMarks: 0 }],
        total_questions: 1,
        total_marks: 1,
        // A practice test is its owner's (0156 mock_tests_personal_shape).
        status: scope === "custom" ? "personal" : "published",
        owner_id: scope === "custom" ? ids.freeexam : null,
      });
      expect(error).toBeNull();
      freeTestIds[scope].push(id);
    }

    const paidSince = new Date(Date.now() - 10_000).toISOString();
    const { data: turnedExam, error: turnedErr } = await admin
      .from("exams")
      .insert({ name: `zz test turned paid exam ${RUN_ID}`, pass_scope: "mocks", paid_since: paidSince })
      .select("id")
      .single();
    expect(turnedErr).toBeNull();
    turnedExamId = turnedExam!.id;
    for (const scope of ["full", "full", "full", "full", "full", "sectional", "sectional", "sectional"] as const) {
      const id = randomUUID();
      const { error } = await admin.from("mock_tests").insert({
        id,
        slug: `free-mock-limit-turned-${scope}-${turnedTestIds[scope].length}-${RUN_ID}`,
        scope,
        exam_id: turnedExamId,
        paper_code: "maths",
        pyq_year: 2099,
        title: `Free mock limit turned paid ${scope} ${RUN_ID}`,
        duration_secs: 9000,
        marking: { correct: 1, wrong: 0 },
        sections: [{ key: "mathematics", label: "Mathematics", count: 1 }],
        questions: [{ position: 1, questionId: q!.id, sectionKey: "mathematics", marks: 1, negMarks: 0 }],
        total_questions: 1,
        total_marks: 1,
        status: "published",
      });
      expect(error).toBeNull();
      turnedTestIds[scope].push(id);
    }

    const { error: entErr } = await admin.from("entitlements").insert([
      { user_id: ids.mockpass, scope: "mocks", source: "manual", status: "active", note: `test ${RUN_ID}` },
      { user_id: ids.teacherpass, scope: "teacher", source: "manual", status: "active", note: `test ${RUN_ID}` },
      { user_id: ids.imatpass, scope: "imat", source: "manual", status: "active", note: `test ${RUN_ID}` },
      { user_id: ids.markedpass, scope: "imat", source: "manual", status: "active", note: `test ${RUN_ID}` },
      { user_id: ids.mocksonimat, scope: "mocks", source: "manual", status: "active", note: `test ${RUN_ID}` },
      // The Practice Pass (0212): online limits lifted on the Indian exams.
      { user_id: ids.practicepass, scope: "practice", source: "manual", status: "active", note: `test ${RUN_ID}` },
    ]);
    expect(entErr).toBeNull();
    const { data: org } = await admin
      .from("organizations")
      .insert({ name: `Free mock limit org ${RUN_ID}` })
      .select("id")
      .single();
    orgId = org!.id;
    await admin.from("org_members").insert({ user_id: ids.staff, org_id: orgId, role: "TEACHER" });

    // "early" started mock 3 BEFORE the limit's start date, so it is not a slot.
    countsFrom = new Date(Date.now() - 60_000).toISOString();
    const { error: earlyErr } = await admin.from("mock_attempts").insert({
      mock_id: mockIds[3],
      user_id: ids.early,
      started_at: new Date(Date.now() - 86_400_000).toISOString(),
      expires_at: FUTURE,
      status: "submitted",
    });
    expect(earlyErr).toBeNull();

    // "turnedpaid" sat three full mocks and a chapter test on the turned-paid
    // exam after counts_from but before paid_since: while it was free.
    const whileFree = new Date(Date.now() - 30_000).toISOString();
    const { error: turnedAttErr } = await admin.from("mock_attempts").insert(
      [...turnedTestIds.full.slice(0, 3), turnedTestIds.sectional[0]].map((mock_id) => ({
        mock_id,
        user_id: ids.turnedpaid,
        started_at: whileFree,
        expires_at: FUTURE,
        status: "submitted",
      }))
    );
    expect(turnedAttErr).toBeNull();

    const { data: prev, error: readErr } = await admin
      .from("paywall_settings")
      .select("free_mock_limit, counts_from, free_chapter_test_limit, chapter_tests_counts_from, free_practice_tests_per_day")
      .single();
    expect(readErr).toBeNull();
    saved = prev;
    const { error: setErr } = await admin
      .from("paywall_settings")
      .update({
        free_mock_limit: 3,
        counts_from: countsFrom,
        free_chapter_test_limit: 1,
        chapter_tests_counts_from: countsFrom,
        free_practice_tests_per_day: 1,
      })
      .eq("id", true);
    expect(setErr).toBeNull();
  });

  afterAll(async () => {
    try {
      if (saved) {
        await admin.from("paywall_settings").update(saved).eq("id", true);
      }
      // Deleting the mocks cascades their attempts; deleting users cascades the rest.
      const all = [
        ...mockIds, ...chapterIds, ...imatMockIds, ...markedMockIds,
        ...freeTestIds.full, ...freeTestIds.sectional, ...freeTestIds.custom,
        ...turnedTestIds.full, ...turnedTestIds.sectional,
      ];
      if (all.length) await admin.from("mock_tests").delete().in("id", all);
      if (imatExamId) await admin.from("exams").delete().eq("id", imatExamId);
      if (markedExamId) await admin.from("exams").delete().eq("id", markedExamId);
      if (freeExamId) await admin.from("exams").delete().eq("id", freeExamId);
      if (turnedExamId) await admin.from("exams").delete().eq("id", turnedExamId);
      if (orgId) await admin.from("organizations").delete().eq("id", orgId);
      for (const role of ROLES) if (ids[role]) await admin.auth.admin.deleteUser(ids[role]);
    } finally {
      releaseSettings?.();
    }
  });

  it("lets a student start three different mocks, then refuses the fourth with PT402", async () => {
    for (let i = 0; i < 3; i++) expect((await start("student", i)).error).toBeNull();
    const { error } = await start("student", 3);
    expect(error?.code).toBe("PT402");
  });

  it("reports the student's quota: 3 of 3 used, no pass", async () => {
    const { data, error } = await clients.student.rpc("my_mock_quota");
    expect(error).toBeNull();
    expect(data).toEqual({
      limit: 3,
      used: 3,
      hasPass: false,
      passScopes: [],
      chapterLimit: 1,
      chapterUsed: 0,
      practiceLimit: 1,
      practiceUsed: 0,
    });
  });

  it("lets a student with no free mocks left still start a chapter test, then refuses the next", async () => {
    expect((await startChapter("student", 0)).error).toBeNull();
    const { error } = await startChapter("student", 1);
    expect(error?.code).toBe("PT402");
    const { data } = await clients.student.rpc("my_mock_quota");
    expect(data).toEqual({
      limit: 3,
      used: 3,
      hasPass: false,
      passScopes: [],
      chapterLimit: 1,
      chapterUsed: 1,
      practiceLimit: 1,
      practiceUsed: 0,
    });
  });

  it("does not count chapter tests against the mock limit", async () => {
    expect((await startChapter("early", 0)).error).toBeNull();
    const { data } = await clients.early.rpc("my_mock_quota");
    expect(data).toMatchObject({ used: 0, chapterUsed: 1 });
  });

  it("lets a student at the limit retake a mock they already started", async () => {
    // One live attempt per mock is a separate unique index, so finish it first.
    await admin
      .from("mock_attempts")
      .update({ status: "submitted" })
      .eq("user_id", ids.student)
      .eq("mock_id", mockIds[0]);
    expect((await start("student", 0)).error).toBeNull();
  });

  it("does not count a mock first started before the limit began", async () => {
    for (let i = 0; i < 3; i++) expect((await start("early", i)).error).toBeNull();
    const { data } = await clients.early.rpc("my_mock_quota");
    expect(data).toMatchObject({ limit: 3, used: 3, hasPass: false });
  });

  it.each(["mockpass", "teacherpass", "practicepass", "staff"] as Role[])(
    "never blocks %s",
    async (role) => {
      for (let i = 0; i < 4; i++) expect((await start(role, i)).error).toBeNull();
      for (let i = 0; i < 2; i++) expect((await startChapter(role, i)).error).toBeNull();
    }
  );

  it("reports a pass holder as hasPass", async () => {
    const { data } = await clients.teacherpass.rpc("my_mock_quota");
    expect(data).toMatchObject({ hasPass: true });
    const { data: practice } = await clients.practicepass.rpc("my_mock_quota");
    expect(practice).toMatchObject({ hasPass: true, passScopes: ["practice"] });
  });

  it("does not let the Practice Pass past the limit on IMAT (0212)", async () => {
    // "never blocks practicepass" above started 4 Indian mocks, which count
    // toward the free allowance, so with no IMAT pass the first IMAT start is refused.
    expect((await startImat("practicepass", 0)).error?.code).toBe("PT402");
  });

  it("does not let the www pass past the limit on an exam with its own pass", async () => {
    for (let i = 0; i < 3; i++) expect((await startImat("mocksonimat", i)).error).toBeNull();
    expect((await startImat("mocksonimat", 3)).error?.code).toBe("PT402");
    // Its own exams stay unlimited.
    expect((await start("mocksonimat", 0)).error).toBeNull();
  });

  it("lets the IMAT pass past the limit on IMAT only", async () => {
    for (let i = 0; i < 3; i++) expect((await start("imatpass", i)).error).toBeNull();
    expect((await start("imatpass", 3)).error?.code).toBe("PT402");
    for (let i = 0; i < 4; i++) expect((await startImat("imatpass", i)).error).toBeNull();
  });

  it("starts a paper marked free and refuses an unmarked one on a marked-papers exam (0256)", async () => {
    expect((await startMarked("marked", 0)).error).toBeNull();
    expect((await startMarked("marked", 1)).error?.code).toBe("PT402");
    expect((await startMarked("marked", 2)).error?.code).toBe("PT402");
  });

  it("does not count a marked-papers exam's papers against the shared free mocks (0256)", async () => {
    const { data } = await clients.marked.rpc("my_mock_quota");
    expect(data).toMatchObject({ limit: 3, used: 0 });
    for (let i = 0; i < 3; i++) expect((await start("marked", i)).error).toBeNull();
    // The shared mocks used up, the marked free paper still retakes, and stays free.
    await admin
      .from("mock_attempts")
      .update({ status: "submitted" })
      .eq("user_id", ids.marked)
      .eq("mock_id", markedMockIds[0]);
    expect((await startMarked("marked", 0)).error).toBeNull();
  });

  it("lets the exam's pass start every paper on a marked-papers exam (0256)", async () => {
    for (let i = 0; i < 3; i++) expect((await startMarked("markedpass", i)).error).toBeNull();
  });

  it("lists the user's passes in my_mock_quota and my_premium_limits", async () => {
    const { data: imat } = await clients.imatpass.rpc("my_mock_quota");
    expect(imat).toMatchObject({ hasPass: false, passScopes: ["imat"] });
    const { data: mocks } = await clients.mockpass.rpc("my_premium_limits");
    expect(mocks).toMatchObject({ hasPass: true, passScopes: ["mocks"] });
    const { data: staff } = await clients.staff.rpc("my_mock_quota");
    expect(staff).toMatchObject({ hasPass: true, passScopes: ["all"] });
  });

  it("lets a student with no pass start every test on a free exam, and counts none of them (0210)", async () => {
    const startFree = (id: string) =>
      clients.freeexam
        .from("mock_attempts")
        .insert({ mock_id: id, user_id: ids.freeexam, expires_at: FUTURE })
        .select("id")
        .single();
    for (const id of [...freeTestIds.full, ...freeTestIds.sectional, ...freeTestIds.custom]) {
      expect((await startFree(id)).error).toBeNull();
    }
    const { data } = await clients.freeexam.rpc("my_mock_quota");
    expect(data).toMatchObject({ used: 0, chapterUsed: 0, practiceUsed: 0, hasPass: false });
    // A paid exam stays limited as before: three free mocks, then PT402.
    for (let i = 0; i < 3; i++) expect((await start("freeexam", i)).error).toBeNull();
    expect((await start("freeexam", 3)).error?.code).toBe("PT402");
  });

  it("does not count tests sat on an exam before it turned paid, and counts those after (0357)", async () => {
    const startTurned = (id: string) =>
      clients.turnedpaid
        .from("mock_attempts")
        .insert({ mock_id: id, user_id: ids.turnedpaid, expires_at: FUTURE })
        .select("id")
        .single();
    // The three sat while it was free use no slot: three new ones start, the fourth is refused.
    const before = await clients.turnedpaid.rpc("my_mock_quota");
    expect(before.data).toMatchObject({ used: 0, chapterUsed: 0 });
    for (const id of turnedTestIds.full.slice(3)) expect((await startTurned(id)).error).toBeNull();
    expect((await start("turnedpaid", 0)).error).toBeNull();
    expect((await start("turnedpaid", 1)).error?.code).toBe("PT402");
    // A mock sat while free can still be retaken.
    expect((await startTurned(turnedTestIds.full[0])).error).toBeNull();
    // Chapter tests (limit 1 here): the one sat while free is not counted.
    expect((await startTurned(turnedTestIds.sectional[1])).error).toBeNull();
    expect((await startTurned(turnedTestIds.sectional[2])).error?.code).toBe("PT402");
    const after = await clients.turnedpaid.rpc("my_mock_quota");
    expect(after.data).toMatchObject({ used: 3, chapterUsed: 1 });
  });

  it("blocks nothing when the limit is NULL (off)", async () => {
    await admin
      .from("paywall_settings")
      .update({ free_mock_limit: null, free_chapter_test_limit: null })
      .eq("id", true);
    for (let i = 0; i < 4; i++) expect((await start("off", i)).error).toBeNull();
    for (let i = 0; i < 2; i++) expect((await startChapter("off", i)).error).toBeNull();
    for (let i = 0; i < 3; i++) expect((await startMarked("markedoff", i)).error).toBeNull();
    const { data } = await clients.off.rpc("my_mock_quota");
    expect(data).toMatchObject({ limit: null, chapterLimit: null });
    await admin
      .from("paywall_settings")
      .update({ free_mock_limit: 3, free_chapter_test_limit: 1 })
      .eq("id", true);
  });

  async function inviteAndJoin(mockId: string): Promise<void> {
    const code = randomUUID().replace(/-/g, "").slice(0, 12);
    const { data: inv, error } = await admin
      .from("mock_invites")
      .insert({ code, mock_id: mockId, inviter_id: ids.inviter })
      .select("id")
      .single();
    expect(error).toBeNull();
    const { error: joinErr } = await admin
      .from("mock_invite_joins")
      .insert({ invite_id: inv!.id, mock_id: mockId, inviter_id: ids.inviter, friend_id: ids.invited });
    expect(joinErr).toBeNull();
  }

  it("starts a paper a friend sent free past the limit, and does not count it", async () => {
    for (let i = 0; i < 3; i++) expect((await start("invited", i)).error).toBeNull();
    expect((await start("invited", 3)).error?.code).toBe("PT402");
    expect((await startChapter("invited", 0)).error).toBeNull();
    expect((await startChapter("invited", 1)).error?.code).toBe("PT402");

    await inviteAndJoin(mockIds[3]);
    await inviteAndJoin(chapterIds[1]);
    expect((await start("invited", 3)).error).toBeNull();
    expect((await startChapter("invited", 1)).error).toBeNull();

    const { data } = await clients.invited.rpc("my_mock_quota");
    expect(data).toMatchObject({ used: 3, chapterUsed: 1 });
  });

  it("does not give back a slot for a paper started before the student joined", async () => {
    await inviteAndJoin(mockIds[0]);
    const { data } = await clients.invited.rpc("my_mock_quota");
    expect(data).toMatchObject({ used: 3 });
  });

  it("frees only the student who joined, never anyone else", async () => {
    // "student" is at the mock limit and was refused mock 3 earlier.
    expect((await start("student", 3)).error?.code).toBe("PT402");
  });

  it("starts a chapter test the student's board path served past the limit, and does not count it (0225)", async () => {
    expect((await startChapter("pathstudent", 0)).error).toBeNull();
    expect((await startChapter("pathstudent", 1)).error?.code).toBe("PT402");

    const { data: path, error: pathErr } = await admin
      .from("study_paths")
      .insert({ user_id: ids.pathstudent, exam_slug: "cbse-12", subjects: ["physics"], daily_minutes: 55 })
      .select("id")
      .single();
    expect(pathErr).toBeNull();
    const { error: grantErr } = await admin
      .from("study_path_test_grants")
      .insert({ user_id: ids.pathstudent, mock_id: chapterIds[1], path_id: path!.id });
    expect(grantErr).toBeNull();

    expect((await startChapter("pathstudent", 1)).error).toBeNull();
    const { data } = await clients.pathstudent.rpc("my_mock_quota");
    expect(data).toMatchObject({ chapterUsed: 1 });
  });

  it("frees only the student the path granted the test to (0225)", async () => {
    // "student" used their one free chapter test earlier and holds no grant.
    expect((await startChapter("student", 1)).error?.code).toBe("PT402");
  });

  it("hides the settings row from a signed-in student", async () => {
    const { data } = await clients.student.from("paywall_settings").select("*");
    expect(data ?? []).toHaveLength(0);
  });
});
