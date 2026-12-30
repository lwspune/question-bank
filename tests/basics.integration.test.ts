/**
 * The basics behind your mistakes (2026-12-29, migration 0395) against the
 * test database: the chapter's common basics function, the plan built from a
 * student's waiting questions, and POST /api/steps/answer with surface
 * "basics", which keeps the pick but never puts a question on the Review list
 * (a common basic's question is one the student may never have seen).
 * Fixture rows are inserted and removed by this file.
 */
import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { NextRequest } from "next/server";
import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";
import { DEFAULT_CHAT_SETTINGS, type ChatSettings } from "@/lib/chat/settings";
import { solutionHash } from "@/lib/chat/boardAnswer";

const session = vi.hoisted(() => ({ user: null as { id: string; email: string } | null, settings: null as unknown as ChatSettings }));
vi.mock("@/lib/auth", () => ({ getSessionUser: async () => session.user }));
vi.mock("@/lib/chat/settingsAdmin", () => ({ readChatSettings: async () => session.settings }));

import { POST } from "@/app/api/steps/answer/route";
import { loadBasicsPlan, loadCommonBasics } from "@/lib/basics/query";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const STAMP = testRunId();
const ON: ChatSettings = { ...DEFAULT_CHAT_SETTINGS, stepByStep: true };
const CHECKS = [randomUUID(), randomUUID(), randomUUID(), randomUUID()];

describe.skipIf(!HAS_ENV)("the basics behind your mistakes (0395)", () => {
  let admin: SupabaseClient;
  let userId = "";
  let chapterId = "";
  let subjectId = "";
  const qs: string[] = [];

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    session.settings = ON;
    const made = await admin.auth.admin.createUser({ email: `basics_${STAMP}@test.local`, password: `Pw-${STAMP}-basics`, email_confirm: true });
    if (made.error) throw new Error(made.error.message);
    userId = made.data.user!.id;
    session.user = { id: userId, email: `basics_${STAMP}@test.local` };

    // A chapter of its own, so no other test's step sets are counted.
    const seed = await admin.from("questions").select("org_id, exam_id, subject_id, subtopic_id").eq("visibility", "PUBLIC").order("created_at", { ascending: true }).limit(1).single();
    if (seed.error) throw new Error(seed.error.message);
    subjectId = seed.data.subject_id as string;
    const ch = await admin.from("chapters").insert({ subject_id: subjectId, name: `Basics ${STAMP}` }).select("id").single();
    if (ch.error) throw new Error(ch.error.message);
    chapterId = ch.data.id as string;
    const checks = await admin.from("step_checks").insert(
      CHECKS.map((id, i) => ({
        id,
        chapter_id: chapterId,
        kind: "formula",
        concept: `basics-topic/c${i}`,
        concept_name: `Concept ${i}`,
        question: `Which is formula ${i}?`,
        options: [{ text: "right", why: null }, { text: "wrong", why: "It is not." }, { text: "worse", why: "It is not." }],
        right_option: 0,
      }))
    );
    if (checks.error) throw new Error(checks.error.message);
    // Question 0 uses checks 0 and 1; question 1 uses 0; question 2 (never missed) uses 0, 2 and 3.
    const uses = [[0, 1], [0], [0, 2, 3]];
    for (let i = 0; i < uses.length; i++) {
      const solution = `Solution ${i} ${STAMP}`;
      const q = await admin
        .from("questions")
        .insert({
          org_id: seed.data.org_id,
          created_by: userId,
          exam_id: seed.data.exam_id,
          subject_id: subjectId,
          chapter_id: chapterId,
          text: `Basics question ${i} ${STAMP}`,
          solution,
          difficulty: "EASY",
          visibility: "PUBLIC",
          content_hash: `basics-${STAMP}-${i}`,
        })
        .select("id")
        .single();
      if (q.error) throw new Error(q.error.message);
      qs.push(q.data.id as string);
      const steps = [...uses[i].map((k) => ({ text: "Do this.", check: { use: CHECKS[k] } })), ...Array.from({ length: 3 }, () => ({ text: "Then this.", check: null }))];
      const s = await admin.from("question_steps").insert({ question_id: q.data.id, steps: { steps }, solution_hash: solutionHash(solution), checks: uses[i].length });
      if (s.error) throw new Error(s.error.message);
    }
  }, 60_000);

  afterAll(async () => {
    if (!admin) return;
    if (qs.length) {
      await admin.from("step_check_answers").delete().in("question_id", qs);
      await admin.from("question_steps").delete().in("question_id", qs);
      await admin.from("questions").delete().in("id", qs);
    }
    await admin.from("step_checks").delete().in("id", CHECKS);
    if (chapterId) await admin.from("chapters").delete().eq("id", chapterId);
    if (userId) {
      await admin.from("rate_limits").delete().eq("bucket", `steps-answer:${userId}`);
      await admin.from("user_activity").delete().eq("user_id", userId);
      await admin.auth.admin.deleteUser(userId);
    }
  });

  const plan = () => loadBasicsPlan(admin, { userId, chapterId, waiting: [qs[1], qs[0]], now: new Date() });
  const answer = async (body: Record<string, unknown>) => {
    const res = await POST(new NextRequest("http://localhost:3000/api/steps/answer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }));
    return { status: res.status, json: (await res.json()) as Record<string, unknown> };
  };

  it("lists a chapter's basics by how many questions use each", async () => {
    const rows = await loadCommonBasics(admin, chapterId);
    expect(rows[0].checkId).toBe(CHECKS[0]);
    expect(new Set(rows.map((r) => r.checkId))).toEqual(new Set(CHECKS));
    expect(qs).toContain(rows[0].questionId);
  });

  it("is not callable by a signed-out visitor", async () => {
    const anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const { error } = await anon.rpc("get_chapter_basics", { p_chapter: chapterId, p_limit: 5 });
    expect(error).not.toBeNull();
  });

  it("plans their own basics first, then the chapter's, ending on the question that uses most", async () => {
    const p = (await plan())!;
    expect(p.basics.slice(0, 2).map((b) => [b.checkId, b.behind.length])).toEqual([[CHECKS[0], 2], [CHECKS[1], 1]]);
    expect(p.basics.slice(2).map((b) => b.behind)).toEqual([[], []]);
    expect(p.finalQuestionId).toBe(qs[0]);
  });

  it("offers nothing while Step by step is switched off", async () => {
    session.settings = { ...ON, stepByStep: false };
    expect(await plan()).toBeNull();
    session.settings = ON;
  });

  it("leaves out a missed question whose solution changed after its steps were written", async () => {
    await admin.from("question_steps").update({ solution_hash: "0".repeat(64) }).eq("question_id", qs[0]);
    const p = (await plan())!;
    expect(p.finalQuestionId).toBe(qs[1]);
    await admin.from("question_steps").update({ solution_hash: solutionHash(`Solution 0 ${STAMP}`) }).eq("question_id", qs[0]);
  });

  it("keeps a wrong pick without putting the question on the Review list", async () => {
    const b = (await plan())!.basics[2];
    const out = await answer({ questionId: b.questionId, step: b.step, pick: (b.right + 1) % 3, surface: "basics", seconds: 9 });
    expect(out).toMatchObject({ status: 200, json: { result: "wrong", first: true, review: false } });
    const kept = await admin.from("step_check_answers").select("surface, check_id, correct").eq("user_id", userId);
    expect(kept.data).toEqual([{ surface: "basics", check_id: b.checkId, correct: false }]);
    const misses = await admin.from("user_activity").select("id").eq("user_id", userId).eq("kind", "v_not_understood");
    expect(misses.data).toEqual([]);
  });

  it("does not ask again for a basic answered right this week", async () => {
    const b = (await plan())!.basics[0];
    await answer({ questionId: b.questionId, step: b.step, pick: b.right, surface: "basics" });
    expect((await plan())!.basics.map((x) => x.checkId)).not.toContain(b.checkId);
  });
});
