/**
 * Paid answer-sheet checking (migration 0317): the rules the DATABASE keeps.
 *
 * One check pays for one sheet. A student's first check is free, once ever;
 * every other check is one Razorpay payment. A sheet cannot join the grading
 * queue without a check, a sheet we could not read gives its check back (the
 * student uploads again free), and a payment granted twice (verify, webhook,
 * return check, payment check) is still one check.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { finishSubmission, startSubmission } from "@/lib/answerSheets/service";
import { grantAnswerCheck, readCheckState, revokeAnswerCheck } from "@/lib/answerSheets/credits";
import { testRunId } from "./helpers/runId";
import { SEED_CONTENT_HASH_PREFIX } from "./helpers/testdb";
import { SETTINGS_TURN_TEST_TIMEOUT_MS, takeSettingsTurn } from "./helpers/settingsTurn";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

type Q = { id: string; exam_id: string; subject_id: string };
const RUN_ID = testRunId();
const PASSWORD = "answer-check-test-pw-1234";
const FILES = [{ type: "image/png", size: 68, ext: "png" }];

describe.skipIf(!HAS_ENV)("answer-sheet checks (migration 0317)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  const students: { id: string; client: SupabaseClient }[] = [];
  let paperId = "";
  const slug = `test-checks-${RUN_ID}`;
  const payment = (n: number) => `pay_test_${RUN_ID}_${n}`;

  /** Start, upload the one file, finish: what the upload box does. */
  async function sendSheet(userId: string): Promise<{ start: Awaited<ReturnType<typeof startSubmission>>; finish?: string }> {
    const start = await startSubmission(admin, userId, paperId, FILES);
    if (start.kind !== "ok") return { start };
    const up = await anon.storage
      .from("answer-sheets")
      .uploadToSignedUrl(start.uploads[0].path, start.uploads[0].token, new Blob([new Uint8Array(68)], { type: "image/png" }));
    if (up.error) throw new Error(`upload: ${up.error.message}`);
    return { start, finish: await finishSubmission(admin, userId, start.submissionId) };
  }

  async function cleanup(userId: string) {
    const { data: subs } = await admin.from("answer_submissions").select("id").eq("user_id", userId);
    for (const s of subs ?? []) {
      const { data: files } = await admin.storage.from("answer-sheets").list(`${userId}/${s.id}`);
      if (files?.length) await admin.storage.from("answer-sheets").remove(files.map((f) => `${userId}/${s.id}/${f.name}`));
    }
    await admin.from("answer_check_credits").delete().eq("user_id", userId);
    await admin.from("answer_submissions").delete().eq("user_id", userId);
  }

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });

    const { data: seed } = await admin
      .from("questions")
      .select("id, exam_id, subject_id")
      .eq("visibility", "PUBLIC")
      .like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`)
      .limit(200);
    const rows = (seed ?? []) as Q[];
    const first = rows[0];
    if (!first) throw new Error("no PUBLIC question in the test project");
    const q = rows.find((r) => r.exam_id === first.exam_id && r.subject_id === first.subject_id)!;

    const { error: pErr } = await admin.rpc("board_paper_replace", {
      p_paper: {
        examId: first.exam_id,
        subjectId: first.subject_id,
        slug,
        groupSlug: slug,
        setNumber: null,
        year: 2025,
        title: `Test checks paper ${RUN_ID}`,
        totalMarks: 2,
        durationMinutes: 180,
        sections: [{ key: "A", title: "Section A", note: "" }],
        published: true,
      },
      p_items: [{ position: 1, printedNumber: "1", section: "A", marks: 2, alternativeTo: null, caseKey: null, questionId: q.id }],
    });
    if (pErr) throw new Error(`paper fixture: ${pErr.message}`);
    const { data: paper } = await admin.from("board_papers").select("id").eq("exam_id", first.exam_id).eq("slug", slug).single();
    paperId = paper!.id as string;

    for (let i = 0; i < 2; i++) {
      // Not @test.local: the shared test project's teardown sweeps those mid-run.
      const email = `checks-${RUN_ID}-${i}@test.invalid`;
      const { data, error } = await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
      if (error) throw new Error(`user fixture: ${error.message}`);
      const client = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      await mustSignIn(email, client, { email, password: PASSWORD });
      students.push({ id: data.user!.id, client });
    }
  });

  afterAll(async () => {
    for (const s of students) {
      await cleanup(s.id);
      await admin.auth.admin.deleteUser(s.id);
    }
    if (paperId) await admin.from("board_papers").delete().eq("id", paperId);
  });

  it("checks the first sheet free, once, then asks for a payment", async () => {
    const [a] = students;
    expect(await readCheckState(admin, a.id)).toEqual({ freeAvailable: true, ready: 0 });

    const first = await sendSheet(a.id);
    expect(first.start).toMatchObject({ kind: "ok", paidWith: "free" });
    expect(first.finish).toBe("ok");
    expect(await readCheckState(admin, a.id)).toEqual({ freeAvailable: false, ready: 0 });

    // No second free one, the same day or any day.
    expect((await startSubmission(admin, a.id, paperId, FILES)).kind).toBe("needs-payment");
    const { count } = await admin.from("answer_submissions").select("id", { count: "exact", head: true }).eq("user_id", a.id).eq("status", "uploading");
    expect(count).toBe(0);
    await cleanup(a.id);
  });

  it("grants one check per payment, however many times the payment is granted", async () => {
    const [a] = students;
    expect(await grantAnswerCheck({ userId: a.id, paymentId: payment(1), amountPaise: 9900 })).toEqual({ kind: "ok" });
    expect(await grantAnswerCheck({ userId: a.id, paymentId: payment(1), amountPaise: 9900 })).toEqual({ kind: "already_granted" });
    const { data } = await admin.from("answer_check_credits").select("kind, amount_paise").eq("payment_id", payment(1));
    expect(data).toEqual([{ kind: "paid", amount_paise: 9900 }]);
    await cleanup(a.id);
  });

  it("spends the free check before a paid one, and a paid check on the next sheet", async () => {
    const [a] = students;
    await grantAnswerCheck({ userId: a.id, paymentId: payment(2), amountPaise: 9900 });
    // Paid before ever using the free one: the free one still goes first.
    expect(await readCheckState(admin, a.id)).toEqual({ freeAvailable: true, ready: 1 });
    expect((await sendSheet(a.id)).start).toMatchObject({ kind: "ok", paidWith: "free" });
    const second = await sendSheet(a.id);
    expect(second.start).toMatchObject({ kind: "ok", paidWith: "paid" });
    expect(second.finish).toBe("ok");
    expect(await readCheckState(admin, a.id)).toEqual({ freeAvailable: false, ready: 0 });
    expect((await startSubmission(admin, a.id, paperId, FILES)).kind).toBe("needs-payment");
    await cleanup(a.id);
  });

  it("keeps a paid check whose upload never finished, for the next upload", async () => {
    const [a] = students;
    await sendSheet(a.id); // the free one
    await grantAnswerCheck({ userId: a.id, paymentId: payment(3), amountPaise: 9900 });
    const abandoned = await startSubmission(admin, a.id, paperId, FILES);
    expect(abandoned).toMatchObject({ kind: "ok", paidWith: "paid" });
    // Still theirs while that upload sits unfinished.
    expect(await readCheckState(admin, a.id)).toEqual({ freeAvailable: false, ready: 1 });
    // Starting again throws the unfinished upload away and reuses its check.
    const again = await sendSheet(a.id);
    expect(again.start).toMatchObject({ kind: "ok", paidWith: "paid" });
    expect(again.finish).toBe("ok");
    const { data } = await admin.from("answer_check_credits").select("submission_id").eq("payment_id", payment(3)).single();
    expect(data!.submission_id).toBe(again.start.kind === "ok" ? again.start.submissionId : null);
    await cleanup(a.id);
  });

  it("gives the check back when we cannot read a sheet", async () => {
    const [a] = students;
    const sent = await sendSheet(a.id);
    if (sent.start.kind !== "ok") throw new Error("not started");
    const { error } = await admin.rpc("answer_submission_reject", { p_submission: sent.start.submissionId, p_reason: "Pages 3 to 6 are too blurred to read." });
    expect(error).toBeNull();
    expect(await readCheckState(admin, a.id)).toEqual({ freeAvailable: false, ready: 1 });
    const again = await sendSheet(a.id);
    expect(again.start).toMatchObject({ kind: "ok", paidWith: "free" });
    expect(again.finish).toBe("ok");
    await cleanup(a.id);
  });

  it("refuses to queue a sheet that no check pays for", async () => {
    const [a] = students;
    const { data: up, error } = await admin
      .from("answer_submissions")
      .insert({ user_id: a.id, board_paper_id: paperId, file_count: 1, consent_at: new Date().toISOString() })
      .select("id")
      .single();
    expect(error).toBeNull();
    const queued = await admin
      .from("answer_submissions")
      .update({ status: "submitted", submitted_at: new Date().toISOString() })
      .eq("id", up!.id);
    expect(queued.error?.code).toBe("QB402");
    await cleanup(a.id);
  });

  it("lets a refunded check pay for nothing", async () => {
    const [a] = students;
    await sendSheet(a.id); // the free one
    await grantAnswerCheck({ userId: a.id, paymentId: payment(4), amountPaise: 9900 });
    const started = await startSubmission(admin, a.id, paperId, FILES);
    expect(started.kind).toBe("ok");
    expect(await revokeAnswerCheck(payment(4))).toEqual({ kind: "ok", revoked: 1 });
    expect(await revokeAnswerCheck(payment(4))).toEqual({ kind: "ok", revoked: 0 });
    expect(await readCheckState(admin, a.id)).toEqual({ freeAvailable: false, ready: 0 });
    if (started.kind === "ok") {
      const up = await anon.storage
        .from("answer-sheets")
        .uploadToSignedUrl(started.uploads[0].path, started.uploads[0].token, new Blob([new Uint8Array(68)], { type: "image/png" }));
      expect(up.error).toBeNull();
      expect(await finishSubmission(admin, a.id, started.submissionId)).toBe("no-check");
    }
    await cleanup(a.id);
  });

  it("keeps one free check per student in the table itself", async () => {
    const [a] = students;
    expect((await admin.from("answer_check_credits").insert({ user_id: a.id, kind: "free" })).error).toBeNull();
    expect((await admin.from("answer_check_credits").insert({ user_id: a.id, kind: "free" })).error?.code).toBe("23505");
    // A paid check names its payment and price.
    expect((await admin.from("answer_check_credits").insert({ user_id: a.id, kind: "paid" })).error).not.toBeNull();
    await cleanup(a.id);
  });

  it("lets a student read their own checks, never another's, and write none", async () => {
    const [a, b] = students;
    await grantAnswerCheck({ userId: a.id, paymentId: payment(5), amountPaise: 9900 });
    expect((await a.client.from("answer_check_credits").select("payment_id")).data).toEqual([{ payment_id: payment(5) }]);
    expect((await b.client.from("answer_check_credits").select("payment_id")).data).toEqual([]);
    expect((await a.client.from("answer_check_credits").insert({ user_id: a.id, kind: "free" })).error).not.toBeNull();
    expect((await a.client.rpc("answer_check_claim", { p_user: a.id, p_submission: a.id })).error).not.toBeNull();
    await cleanup(a.id);
  });

  it("prices a check from the pricing settings", async () => {
    // The refused write below still touches the shared row, so take its turn.
    let releaseSettings: (() => void) | null = null;
    try {
      releaseSettings = await takeSettingsTurn("answer-check-credits.integration");
      const { data, error } = await admin.from("paywall_settings").select("answer_check_price_paise").eq("id", true).single();
      expect(error).toBeNull();
      expect(data!.answer_check_price_paise).toBeGreaterThanOrEqual(100);
      expect((await admin.from("paywall_settings").update({ answer_check_price_paise: 0 }).eq("id", true)).error).not.toBeNull();
    } finally {
      releaseSettings?.();
    }
  }, SETTINGS_TURN_TEST_TIMEOUT_MS);
});
