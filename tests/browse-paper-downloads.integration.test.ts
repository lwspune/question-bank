/**
 * Papers built on /browse in the DATABASE limit (migration 0299): a BEFORE
 * INSERT trigger on browse_paper_downloads, counting all three kinds of paper
 * (past, board, /browse) under the one per-user-per-day lock the past-paper
 * trigger takes, so two downloads at the same instant cannot both pass.
 *
 * Rules pinned here (owner, 2026-11-28):
 *   - N different papers a day across all three kinds; the next is refused (PT429)
 *   - the same /browse set again that day is not a new paper (its answer key)
 *   - /browse papers count toward a past paper's claim, and the reverse
 *   - another day's downloads do not count
 *   - a student cannot write the table
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { mustSignIn } from "./helpers/fixture";
import { claimMockPaperDownload, readTodaysMockPapers } from "@/lib/export/mockPaperLimit";
import { claimBrowsePaperDownload, browsePaperSetId } from "@/lib/export/browsePaperLimit";
import { testRunId } from "./helpers/runId";
import { takeSettingsTurn } from "./helpers/settingsTurn";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const PASSWORD = "browse-paper-limit-pw-1234";
const RUN_ID = testRunId();

const setOf = (...n: number[]) =>
  browsePaperSetId(n.map((i) => `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`));

describe.skipIf(!HAS_ENV)("/browse papers count toward the daily paper limit (migration 0299)", () => {
  let admin: SupabaseClient;
  let student: SupabaseClient;
  let userId = "";
  let mockId = "";
  let savedLimit: number | null | undefined;
  const A = setOf(1, 2);
  const B = setOf(3, 4);
  const C = setOf(5, 6);

  let releaseSettings: (() => void) | null = null;
  beforeAll(async () => {
    releaseSettings = await takeSettingsTurn("browse-paper-downloads.integration");
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

    const email = `browsepaperlimit-${RUN_ID}@test.local`;
    const { data } = await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
    userId = data.user!.id;
    student = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    await mustSignIn(email, student, { email, password: PASSWORD });

    // One DRAFT past paper: never listed anywhere, deleted in afterAll.
    const { data: exam } = await admin.from("exams").select("id").limit(1).single();
    const { data: m, error } = await admin
      .from("mock_tests")
      .insert({
        id: randomUUID(),
        slug: `test-browse-limit-${RUN_ID}`,
        exam_id: exam!.id,
        paper_code: "TBL0",
        title: `Test browse limit ${RUN_ID}`,
        duration_secs: 60,
        marking: {},
        total_questions: 0,
        total_marks: 0,
        status: "draft",
        pyq_year: 2020,
      })
      .select("id")
      .single();
    expect(error).toBeNull();
    mockId = m!.id as string;

    const { data: prev, error: readErr } = await admin
      .from("paywall_settings")
      .select("mock_papers_per_day")
      .single();
    expect(readErr).toBeNull();
    savedLimit = prev!.mock_papers_per_day as number | null;
    const { error: setErr } = await admin.from("paywall_settings").update({ mock_papers_per_day: 2 }).eq("id", true);
    expect(setErr).toBeNull();
  });

  afterAll(async () => {
    try {
      if (savedLimit !== undefined) {
        await admin.from("paywall_settings").update({ mock_papers_per_day: savedLimit }).eq("id", true);
      }
      if (userId) await admin.auth.admin.deleteUser(userId); // cascades its download rows
      if (mockId) await admin.from("mock_tests").delete().eq("id", mockId);
    } finally {
      releaseSettings?.();
    }
  });

  it("allows two different /browse papers, then refuses a third the same day", async () => {
    expect(await claimBrowsePaperDownload(admin, userId, A)).toEqual({ kind: "ok" });
    expect(await claimBrowsePaperDownload(admin, userId, B)).toEqual({ kind: "ok" });
    expect(await claimBrowsePaperDownload(admin, userId, C)).toEqual({ kind: "limit", limit: 2 });
  });

  it("allows a /browse paper already downloaded today, at the limit (its answer key)", async () => {
    expect(await claimBrowsePaperDownload(admin, userId, A)).toEqual({ kind: "ok" });
  });

  it("refuses a past paper once /browse papers have used the day's limit", async () => {
    expect(await claimMockPaperDownload(admin, userId, mockId)).toEqual({ kind: "limit", limit: 2 });
  });

  it("reads back today's /browse papers, each once", async () => {
    const r = await readTodaysMockPapers(admin, userId);
    expect(r.limit).toBe(2);
    expect([...r.todaysBrowseSetIds].sort()).toEqual([A, B].sort());
  });

  it("refuses a /browse paper once a past paper and a /browse paper used the day", async () => {
    await admin.from("browse_paper_downloads").update({ ist_day: "2026-01-01" }).eq("user_id", userId);
    expect(await claimMockPaperDownload(admin, userId, mockId)).toEqual({ kind: "ok" });
    expect(await claimBrowsePaperDownload(admin, userId, C)).toEqual({ kind: "ok" });
    expect(await claimBrowsePaperDownload(admin, userId, A)).toEqual({ kind: "limit", limit: 2 });
  });

  it("does not let a student write the table", async () => {
    const { error } = await student.from("browse_paper_downloads").insert({ user_id: userId, set_id: B });
    expect(error).not.toBeNull();
  });

  it("never refuses or counts an account on the exempt list (migration 0378), and only that account", async () => {
    await admin.from("browse_paper_downloads").delete().eq("user_id", userId);
    await admin.from("mock_paper_downloads").delete().eq("user_id", userId);
    const { error: selfErr } = await student.from("paper_limit_exempt").insert({ user_id: userId });
    expect(selfErr).not.toBeNull();

    const { error } = await admin.from("paper_limit_exempt").insert({ user_id: userId, note: "test" });
    expect(error).toBeNull();
    for (const s of [A, B, C]) expect(await claimBrowsePaperDownload(admin, userId, s)).toEqual({ kind: "ok" });
    expect(await claimMockPaperDownload(admin, userId, mockId)).toEqual({ kind: "ok" });
    const today = await readTodaysMockPapers(admin, userId);
    expect(today.todaysBrowseSetIds).toEqual([]);
    expect(today.todaysMockIds).toEqual([]);

    // Off the list, the limit is back.
    await admin.from("paper_limit_exempt").delete().eq("user_id", userId);
    expect(await claimBrowsePaperDownload(admin, userId, A)).toEqual({ kind: "ok" });
    expect(await claimBrowsePaperDownload(admin, userId, B)).toEqual({ kind: "ok" });
    expect(await claimBrowsePaperDownload(admin, userId, C)).toEqual({ kind: "limit", limit: 2 });
  });

  it("refuses nothing while the limit is off", async () => {
    await admin.from("paywall_settings").update({ mock_papers_per_day: null }).eq("id", true);
    for (const s of [A, B, C, setOf(7)]) expect(await claimBrowsePaperDownload(admin, userId, s)).toEqual({ kind: "ok" });
  });

  // After the limit is off: the BEFORE INSERT trigger runs before the CHECK, so
  // on a full day it would answer "limit" first (also a refusal).
  it("refuses a set id that is not a 64-character hex id", async () => {
    const r = await claimBrowsePaperDownload(admin, userId, "not-a-hash");
    expect(r.kind).toBe("error");
  });
});
