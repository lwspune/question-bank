/**
 * The daily results job against the TEST database (migration 0375): the new
 * stages and their line, "Result not out yet", and the job's reads and writes
 * (src/lib/results/autoRun.ts), which must never open a sitting twice.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { loadPendingResultChecks, saveResultAnswer } from "@/lib/results/service";
import { applyResultPlans, loadResultInputs } from "@/lib/results/autoRun";
import type { ResultPlan } from "@/lib/results/auto";
import { testRunId } from "./helpers/runId";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const RUN_ID = testRunId();
const KEY = `T-${RUN_ID}`;
const LABEL = `Test auto ${RUN_ID}`;

describe.skipIf(!HAS_ENV)("results job (migration 0375)", () => {
  let admin: SupabaseClient;
  let examId = "";
  const users: string[] = [];
  const announcementIds: string[] = [];

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    const { data: exam } = await admin.from("exams").select("id").eq("name", "NDA").single();
    examId = exam!.id as string;
    const { error } = await admin.from("exam_sittings").insert({
      exam: "nda", sitting: KEY, label: LABEL, date: "2026-01-04", official: false, source: "test fixture", result_on: "2026-02-01",
    });
    if (error) throw new Error(`sitting fixture: ${error.message}`);
    for (let i = 0; i < 2; i++) {
      const { data } = await admin.auth.admin.createUser({ email: `results-auto-${RUN_ID}-${i}@test.local`, email_confirm: true });
      users.push(data.user!.id);
    }
  });

  afterAll(async () => {
    await admin.from("result_announcements").delete().eq("exam_id", examId).like("sitting", `%${RUN_ID}%`);
    await admin.from("exam_sittings").delete().eq("exam", "nda").eq("sitting", KEY);
    for (const id of users) await admin.auth.admin.deleteUser(id);
  });

  const insertAnn = (over: Record<string, unknown>) =>
    admin
      .from("result_announcements")
      .insert({ exam_id: examId, sitting: `${LABEL} x`, stage: "cleared", announced_on: "2026-02-01", ask_until: "2026-03-01", ...over })
      .select("id")
      .single();

  it("keeps a score line on a score card and nowhere else", async () => {
    expect((await insertAnn({ stage: "score", sitting: `${LABEL} a` })).error?.code).toBe("23514");
    expect((await insertAnn({ stage: "cleared", sitting: `${LABEL} b`, score_line: "90% or more" })).error?.code).toBe("23514");
    const ok = await insertAnn({ stage: "score", sitting: `${LABEL} c`, score_line: "90% or more" });
    expect(ok.error).toBeNull();
    announcementIds.push(ok.data!.id as string);
  });

  it("hands the card its line, and asks again 7 days after 'not out yet'", async () => {
    const id = announcementIds[0];
    const [card] = (await loadPendingResultChecks(users[0], ["nda"], "2026-02-02")).filter((a) => a.id === id);
    expect(card).toMatchObject({ stage: "score", scoreLine: "90% or more" });

    expect(await saveResultAnswer(users[0], { announcementId: id, outcome: "not_out_yet", showPublicly: false, displayName: null }, "2026-02-02")).toBe("saved");
    const asked = async (day: string) => (await loadPendingResultChecks(users[0], ["nda"], day)).some((a) => a.id === id);
    // The tap is stamped now; move it back to test the 7 days.
    await admin.from("student_results").update({ updated_at: "2026-02-02T06:00:00Z" }).eq("announcement_id", id).eq("user_id", users[0]);
    expect(await asked("2026-02-08")).toBe(false);
    expect(await asked("2026-02-09")).toBe(true);

    // A real answer then stops the asking for good.
    await saveResultAnswer(users[0], { announcementId: id, outcome: "not_cleared", showPublicly: false, displayName: null }, "2026-02-09");
    expect(await asked("2026-02-20")).toBe(false);
  });

  it("reads the fixture sitting with its result date", async () => {
    const inputs = await loadResultInputs(admin);
    expect(inputs.sittings.find((s) => s.sitting === KEY)).toEqual({
      exam: "nda", sitting: KEY, label: LABEL, date: "2026-01-04", resultOn: "2026-02-01",
    });
    expect(inputs.examIds.get("nda")).toBe(examId);
  });

  it("opens a sitting once, even when the job runs twice, and moves only its own card", async () => {
    const open: ResultPlan = {
      action: "open", exam: "nda", sittingKey: KEY, sitting: LABEL, stage: "written", scoreLine: null,
      dueOn: "2026-02-01", announcedOn: "2026-02-01", askUntil: "2026-03-08",
    };
    const examIds = new Map([["nda", examId]]);
    expect(await applyResultPlans(admin, [open], examIds)).toEqual({ opened: 1, moved: 0, alreadyThere: 0 });
    expect(await applyResultPlans(admin, [open], examIds)).toEqual({ opened: 0, moved: 0, alreadyThere: 1 });

    const { data: rows } = await admin.from("result_announcements").select("id, opened_by, sitting_key").eq("exam_id", examId).eq("sitting_key", KEY);
    expect(rows).toHaveLength(1);
    expect(rows![0].opened_by).toBe("auto");

    const known = (await loadResultInputs(admin)).announcements.find((a) => a.sittingKey === KEY);
    expect(known).toMatchObject({ exam: "nda", openedBy: "auto", announcedOn: "2026-02-01" });

    const move: ResultPlan = { action: "move", exam: "nda", sitting: LABEL, announcementId: rows![0].id, announcedOn: "2026-02-10", askUntil: "2026-03-17" };
    expect(await applyResultPlans(admin, [move], examIds)).toEqual({ opened: 0, moved: 1, alreadyThere: 0 });
    const { data: moved } = await admin.from("result_announcements").select("announced_on, ask_until").eq("id", rows![0].id).single();
    expect(moved).toEqual({ announced_on: "2026-02-10", ask_until: "2026-03-17" });
  });

  it("refuses to move a card staff opened", async () => {
    const staff = await insertAnn({ stage: "written", sitting: `${LABEL} staff` });
    const move: ResultPlan = { action: "move", exam: "nda", sitting: LABEL, announcementId: staff.data!.id as string, announcedOn: "2026-02-10", askUntil: "2026-03-17" };
    expect(await applyResultPlans(admin, [move], new Map([["nda", examId]]))).toEqual({ opened: 0, moved: 0, alreadyThere: 0 });
    const { data } = await admin.from("result_announcements").select("announced_on").eq("id", staff.data!.id).single();
    expect(data?.announced_on).toBe("2026-02-01");
  });
});
