/**
 * Step by step on the question card (2026-12-23, migration 0374) against the
 * test database: GET /api/steps/[questionId] serves a question's stored steps
 * only while the switch is on and the steps were written from the solution as
 * it is now; POST /api/steps/answer keeps one answer per person, question and
 * step a day, graded from the stored steps (never the request), for signed-out
 * visitors too, and puts a signed-in student's wrong pick on the Review list
 * once (a v_not_understood row with surface step_check).
 *
 * The real routes, with only the session lookup and the settings read
 * substituted. Fixture rows are inserted and removed by this file.
 */
import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { NextRequest } from "next/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SEED_CONTENT_HASH_PREFIX } from "./helpers/testdb";
import { testRunId } from "./helpers/runId";
import { DEFAULT_CHAT_SETTINGS, type ChatSettings } from "@/lib/chat/settings";
import { randomUUID } from "node:crypto";
import { buildStepSet, type SharedCheck, type StepSet, type StoredStepSet } from "@/lib/steps/core";
import { solutionHash } from "@/lib/chat/boardAnswer";

const session = vi.hoisted(() => ({
  user: null as { id: string; email: string } | null,
  settings: null as unknown as ChatSettings,
}));
vi.mock("@/lib/auth", () => ({ getSessionUser: async () => session.user }));
vi.mock("@/lib/chat/settingsAdmin", () => ({ readChatSettings: async () => session.settings }));

import { GET } from "@/app/api/steps/[questionId]/route";
import { POST } from "@/app/api/steps/answer/route";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const STAMP = testRunId();
const ON: ChatSettings = { ...DEFAULT_CHAT_SETTINGS, stepByStep: true };
const VISITOR = `vis${STAMP.replace(/[^A-Za-z0-9]/g, "")}abcdefghijklmnopqrst`.slice(0, 30);

const DRAFT = {
  id: "x",
  steps: [
    { text: "Write what is given." },
    {
      text: "Square the speed: \\(3^2 = 9\\).",
      check: {
        kind: "calculation",
        concept: null,
        question: "What is \\(3^2\\)?",
        right: "nine",
        wrongs: [
          { text: "six", why: "that is 3 times 2." },
          { text: "three", why: "the speed has to be squared." },
        ],
      },
    },
    { text: "Put it in the formula \\(K = \\tfrac{1}{2}mv^2\\) and finish.", check: { use: "" } },
  ],
};
// A shared check of the question's chapter (step_checks), used by step 3 (index 2).
const SHARED_ID = randomUUID();
const SHARED: SharedCheck = {
  id: SHARED_ID,
  kind: "formula",
  concept: "work-energy/kinetic-energy",
  conceptName: "Kinetic energy",
  question: "Which expression gives kinetic energy?",
  options: [
    { text: "\\(mv^2\\)", why: "The half is missing." },
    { text: "\\(\\tfrac{1}{2}mv^2\\)", why: null },
    { text: "\\(\\tfrac{1}{2}mv\\)", why: "The speed is squared." },
  ],
  right: 1,
};
const sharedRow = (chapterId: string, over: Record<string, unknown> = {}) => ({
  id: SHARED_ID,
  chapter_id: chapterId,
  kind: SHARED.kind,
  concept: SHARED.concept,
  concept_name: SHARED.conceptName,
  question: SHARED.question,
  options: SHARED.options,
  right_option: SHARED.right,
  ...over,
});

async function getSteps(questionId: string) {
  const res = await GET(new NextRequest(`http://localhost:3000/api/steps/${questionId}`), {
    params: Promise.resolve({ questionId }),
  });
  return { status: res.status, json: (await res.json().catch(() => null)) as Record<string, unknown> | null };
}

async function answer(body: unknown) {
  const res = await POST(
    new NextRequest("http://localhost:3000/api/steps/answer", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-forwarded-for": `10.9.${STAMP.length}.7` },
      body: JSON.stringify(body),
    })
  );
  return { status: res.status, json: (await res.json().catch(() => null)) as Record<string, unknown> | null };
}

describe.skipIf(!HAS_ENV)("step by step (0374)", () => {
  let admin: SupabaseClient;
  let fresh = "";
  let stale = "";
  let set: StoredStepSet;
  let right = 0;
  let chapterId = "";
  const users: string[] = [];

  const newUser = async (name: string) => {
    const { data, error } = await admin.auth.admin.createUser({
      email: `steps_${name}_${STAMP}@test.local`,
      password: `Pw-${STAMP}-steps`,
      email_confirm: true,
    });
    if (error) throw new Error(error.message);
    users.push(data.user!.id);
    return data.user!.id;
  };

  const answersOf = async (questionId: string) => {
    const { data, error } = await admin
      .from("step_check_answers")
      .select("step, pick, correct, who, user_id, surface, kind, concept, solution_hash")
      .eq("question_id", questionId)
      .order("created_at");
    if (error) throw new Error(error.message);
    return data ?? [];
  };

  const misses = async (userId: string) => {
    const { data, error } = await admin
      .from("user_activity")
      .select("ref_id, metadata")
      .eq("user_id", userId)
      .eq("kind", "v_not_understood");
    if (error) throw new Error(error.message);
    return (data ?? []) as { ref_id: string; metadata: { surface?: string; step?: number } }[];
  };

  let student = "";

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    const { data, error } = await admin
      .from("questions")
      .select("id, text, solution, chapter_id")
      .eq("visibility", "PUBLIC")
      .like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`)
      .not("solution", "is", null)
      .order("id")
      .range(0, 199);
    if (error || !data) throw new Error(`seed questions: ${error?.message}`);
    // Two questions of one chapter: a shared check belongs to a chapter.
    const pair = data.flatMap((q, i) => data.slice(i + 1).filter((o) => o.chapter_id === q.chapter_id).map((o) => [q, o]))[0];
    if (!pair) throw new Error("no two seed questions share a chapter");
    data.splice(0, data.length, ...pair);
    [fresh, stale] = data.map((q) => q.id as string);
    chapterId = data[0].chapter_id as string;
    const shared = await admin.from("step_checks").insert(sharedRow(chapterId));
    if (shared.error) throw new Error(shared.error.message);
    const draft = structuredClone(DRAFT);
    draft.steps[2].check = { use: SHARED_ID };
    const built = buildStepSet(draft, {
      stem: data[0].text as string,
      context: null,
      correctLabel: null,
      correctOptionText: null,
      concepts: new Map(),
      bank: new Map([[SHARED_ID, SHARED]]),
      random: () => 0,
    });
    if (!built.ok) throw new Error(built.error);
    set = built.set;
    right = (set.steps[1].check as { right: number }).right;
    const rows = [
      { question_id: fresh, steps: set, solution_hash: solutionHash(data[0].solution as string), checks: 2 },
      { question_id: stale, steps: set, solution_hash: "0".repeat(64), checks: 2 },
    ];
    const ins = await admin.from("question_steps").upsert(rows);
    if (ins.error) throw new Error(ins.error.message);
    student = await newUser("student");
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("step_check_answers").delete().in("question_id", [fresh, stale]);
    await admin.from("question_steps").delete().in("question_id", [fresh, stale]);
    await admin.from("step_checks").delete().eq("id", SHARED_ID);
    await admin.from("rate_limits").delete().like("bucket", "steps-answer:%");
    for (const id of users) {
      await admin.from("user_activity").delete().eq("user_id", id);
      await admin.auth.admin.deleteUser(id);
    }
  });

  describe("the tables' CHECKs", () => {
    it("refuses a step set in the wrong shape", async () => {
      const { error } = await admin
        .from("question_steps")
        .upsert({ question_id: stale, steps: { steps: [] }, solution_hash: "0".repeat(64), checks: 1 });
      expect(error).not.toBeNull();
    });

    it("refuses a set naming a shared check that does not exist (the trigger)", async () => {
      const bad = structuredClone(set);
      bad.steps[2].check = { use: randomUUID() };
      const { error } = await admin.from("question_steps").upsert({ question_id: stale, steps: bad, solution_hash: "0".repeat(64), checks: 2 });
      expect(error?.message).toMatch(/no live shared check/);
    });

    it("refuses a shared check of another kind than the four concept kinds", async () => {
      const { error } = await admin.from("step_checks").insert(sharedRow(chapterId, { id: randomUUID(), kind: "calculation" }));
      expect(error).not.toBeNull();
    });

    it("refuses an answer whose who and account disagree, or a skip marked right", async () => {
      const base = { question_id: fresh, step: 1, solution_hash: "0".repeat(64), kind: "fact", surface: "bank", day: "2026-12-23" };
      const a = await admin.from("step_check_answers").insert({ ...base, pick: 0, correct: true, who: `d:${VISITOR}`, user_id: student });
      expect(a.error).not.toBeNull();
      const b = await admin.from("step_check_answers").insert({ ...base, pick: -1, correct: true, who: `u:${student}`, user_id: student });
      expect(b.error).not.toBeNull();
    });
  });

  describe("GET /api/steps/[questionId]", () => {
    it("serves the steps while the switch is on and the solution is unchanged", async () => {
      session.settings = ON;
      const res = await getSteps(fresh);
      expect(res.status).toBe(200);
      const steps = (res.json?.steps as StepSet).steps;
      expect(steps).toHaveLength(3);
      expect(steps[1].check?.options).toHaveLength(3);
      // The shared check is filled in, with its id.
      expect(steps[2].check).toMatchObject({ checkId: SHARED_ID, question: SHARED.question, kind: "formula" });
      expect(steps[2].check!.options[steps[2].check!.right].text).toBe("\\(\\tfrac{1}{2}mv^2\\)");
    });

    it("serves nothing with the switch off, for steps written from an older solution, or for an unknown id", async () => {
      session.settings = DEFAULT_CHAT_SETTINGS;
      expect((await getSteps(fresh)).status).toBe(404);
      session.settings = ON;
      expect((await getSteps(stale)).status).toBe(404);
      expect((await getSteps("00000000-0000-4000-8000-000000000000")).status).toBe(404);
      expect((await getSteps("not-a-uuid")).status).toBe(400);
    });
  });

  describe("POST /api/steps/answer", () => {
    it("keeps a signed-in student's wrong pick, graded from the stored steps, and puts the question on Review once", async () => {
      session.settings = ON;
      session.user = { id: student, email: `s-${STAMP}@test.local` };
      const wrong = (right + 1) % 3;
      const first = await answer({ questionId: fresh, step: 1, pick: wrong, seconds: 12, surface: "bank" });
      expect(first.status).toBe(200);
      expect(first.json).toMatchObject({ ok: true, result: "wrong", first: true, review: true });
      // A second pick the same day is not kept and writes no second miss.
      const again = await answer({ questionId: fresh, step: 1, pick: right, seconds: 4, surface: "bank" });
      expect(again.json).toMatchObject({ ok: true, result: "right", first: false });
      const rows = (await answersOf(fresh)).filter((r) => r.who === `u:${student}`);
      expect(rows).toHaveLength(1);
      expect(rows[0]).toMatchObject({ step: 1, pick: wrong, correct: false, user_id: student, surface: "bank", kind: "calculation", concept: null });
      const m = await misses(student);
      expect(m).toHaveLength(1);
      expect(m[0]).toMatchObject({ ref_id: fresh, metadata: { surface: "step_check", step: 1 } });
    });

    it("keeps a signed-out visitor's pick under the visitor id, with no Review row", async () => {
      session.user = null;
      const res = await answer({ questionId: fresh, step: 1, pick: -1, surface: "board", visitorId: VISITOR });
      expect(res.json).toMatchObject({ ok: true, result: "skip", first: true, review: false });
      const rows = (await answersOf(fresh)).filter((r) => r.who === `d:${VISITOR}`);
      expect(rows).toHaveLength(1);
      expect(rows[0]).toMatchObject({ pick: -1, correct: null, user_id: null, surface: "board" });
    });

    it("keeps a pick on a shared check with its check_id, graded in this question's order", async () => {
      session.settings = ON;
      session.user = null;
      const shown = ((await getSteps(fresh)).json?.steps as StepSet).steps[2].check!;
      const res = await answer({ questionId: fresh, step: 2, pick: shown.right, surface: "bank", visitorId: VISITOR });
      expect(res.json).toMatchObject({ ok: true, result: "right", first: true });
      const { data } = await admin.from("step_check_answers").select("check_id, kind, concept").eq("question_id", fresh).eq("step", 2);
      expect(data).toEqual([{ check_id: SHARED_ID, kind: "formula", concept: "work-energy/kinetic-energy" }]);
    });

    it("drops a retired shared check from the card and refuses picks on it", async () => {
      session.settings = ON;
      await admin.from("step_checks").update({ retired_at: new Date().toISOString() }).eq("id", SHARED_ID);
      const steps = ((await getSteps(fresh)).json?.steps as StepSet).steps;
      expect(steps[2].check).toBeNull();
      expect((await answer({ questionId: fresh, step: 2, pick: 0, surface: "bank", visitorId: VISITOR })).status).toBe(404);
      await admin.from("step_checks").update({ retired_at: null }).eq("id", SHARED_ID);
    });

    it("refuses an answer with no one to keep it for, a step with no check, a bad pick or surface, and stale steps", async () => {
      session.user = null;
      expect((await answer({ questionId: fresh, step: 1, pick: 0, surface: "bank" })).status).toBe(400);
      expect((await answer({ questionId: fresh, step: 1, pick: 0, surface: "bank", visitorId: "short" })).status).toBe(400);
      expect((await answer({ questionId: fresh, step: 0, pick: 0, surface: "bank", visitorId: VISITOR })).status).toBe(404);
      expect((await answer({ questionId: fresh, step: 1, pick: 3, surface: "bank", visitorId: VISITOR })).status).toBe(400);
      expect((await answer({ questionId: fresh, step: 1, pick: 0, surface: "home", visitorId: VISITOR })).status).toBe(400);
      expect((await answer({ questionId: stale, step: 1, pick: 0, surface: "bank", visitorId: VISITOR })).status).toBe(404);
      session.settings = DEFAULT_CHAT_SETTINGS;
      expect((await answer({ questionId: fresh, step: 1, pick: 0, surface: "bank", visitorId: VISITOR })).status).toBe(404);
    });
  });
});
