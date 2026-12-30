/**
 * V's basics check and Back to basics (2026-12-30, migration 0398) against the
 * test database: which three are offered and when none are, what V is told of
 * the picks, POST /api/chat/typed holding the offer with the working, GET
 * /api/chat/basics after I guessed, V's own check reaching the list, and the
 * list and idea page reads. The AI call is faked: no request leaves the
 * machine. Fixture rows are inserted and removed by this file.
 */
import { describe, it, expect, beforeAll, beforeEach, afterAll, vi } from "vitest";
import { NextRequest } from "next/server";
import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";
import { DEFAULT_CHAT_SETTINGS, type ChatSettings } from "@/lib/chat/settings";
import { solutionHash } from "@/lib/chat/boardAnswer";

const session = vi.hoisted(() => ({ user: null as { id: string; email: string } | null, settings: null as unknown as ChatSettings }));
const askV = vi.hoisted(() => vi.fn());
vi.mock("@/lib/auth", async (orig) => ({ ...(await orig<typeof import("@/lib/auth")>()), getSessionUser: async () => session.user }));
vi.mock("@/lib/chat/settingsAdmin", async (orig) => ({
  ...(await orig<typeof import("@/lib/chat/settingsAdmin")>()),
  readChatSettings: async () => session.settings,
}));
vi.mock("@/lib/chat/anthropic", async (orig) => ({ ...(await orig<typeof import("@/lib/chat/anthropic")>()), askV }));
vi.mock("@/lib/supabase/server", async (orig) => ({
  ...(await orig<typeof import("@/lib/supabase/server")>()),
  createSupabaseServerClient: () =>
    createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } }),
}));
// The day's cache needs a running server; the reads behind it are what this file checks.
vi.mock("next/cache", async (orig) => ({ ...(await orig<typeof import("next/cache")>()), unstable_cache: <T,>(fn: T) => fn }));

import { POST as typed } from "@/app/api/chat/typed/route";
import { POST as answerStep } from "@/app/api/steps/answer/route";
import { POST as answerCheck } from "@/app/api/chat/check/route";
import { GET as offer } from "@/app/api/chat/basics/route";
import { loadBackIdea, loadBackToBasics, loadBasicsNote, loadBasicsOffer } from "@/lib/basics/checkQuery";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const STAMP = testRunId();
const TOPIC = `v-basics-${STAMP}`.toLowerCase().replace(/[^a-z0-9-]/g, "-");
const ON: ChatSettings = { ...DEFAULT_CHAT_SETTINGS, aiEnabled: true, explainEnabled: true, askFirst: true, stepByStep: true, checkAsItGoes: true, basicsCheck: true };
// 0 and 1 are the question's own; 2 is the same idea as 0; 3 the same topic; 4 another topic of the chapter.
const CHECKS = Array.from({ length: 5 }, () => randomUUID());
const CONCEPTS = [`${TOPIC}/a`, `${TOPIC}/b`, `${TOPIC}/a`, `${TOPIC}/c`, `${TOPIC}-far/z`];
const REPLY = "You used the order as the power.\n\n1. Start from the adjoint.\n2. Take determinants.\n3. Finish.\n\nAnswer: (B)";
const DAY = 86_400_000;

describe.skipIf(!HAS_ENV)("V's basics check (0398)", () => {
  let admin: SupabaseClient;
  let userId = "";
  let chapterId = "";
  const qs: string[] = [];

  const clean = async () => {
    await admin.from("step_check_answers").delete().eq("user_id", userId);
    await admin.from("user_activity").delete().eq("user_id", userId);
    await admin.from("rate_limits").delete().like("bucket", `%${userId}%`);
  };
  const req = (path: string, body?: unknown) =>
    new NextRequest(`http://localhost:3000${path}`, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : undefined);
  const say = async (message: string, question: Record<string, unknown> = {}) => {
    askV.mockReset();
    askV.mockResolvedValue({ ok: true, reply: REPLY, tokensIn: 1, tokensOut: 1, cacheReadTokens: 0, cacheWriteTokens: 0 });
    const res = await typed(req("/api/chat/typed", { message: `vb-${STAMP} ${message}`, conversationId: randomUUID(), question: { id: qs[0], chose: "A", ...question } }));
    return { json: (await res.json()) as Record<string, unknown>, call: askV.mock.calls[0]?.[0] as { turnNote: string; message: string } };
  };
  const pick = async (b: { questionId: string; step: number; right: number }, answer: "right" | "wrong", surface = "v_basics") =>
    (await (await answerStep(req("/api/steps/answer", { questionId: b.questionId, step: b.step, pick: answer === "right" ? b.right : (b.right + 1) % 3, surface, seconds: 4 }))).json()) as Record<string, unknown>;
  const declined = (daysAgo: number, i: number, action = "no") =>
    admin.from("user_activity").insert({
      user_id: userId,
      kind: "surface_viewed",
      metadata: { surface: "v_basics", action, questionId: qs[0] },
      dedupe_key: `vb-${STAMP}-${i}`,
      created_at: new Date(Date.now() - daysAgo * DAY).toISOString(),
    });
  const three = () => loadBasicsOffer(admin, { userId, questionId: qs[0], now: new Date() });

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const email = `vbasics_${STAMP}@test.local`;
    const made = await admin.auth.admin.createUser({ email, password: `Pw-${STAMP}-vb`, email_confirm: true });
    if (made.error) throw new Error(made.error.message);
    userId = made.data.user!.id;
    session.user = { id: userId, email };
    const seed = await admin.from("questions").select("org_id, exam_id, subject_id").eq("visibility", "PUBLIC").order("created_at", { ascending: true }).limit(1).single();
    if (seed.error) throw new Error(seed.error.message);
    const ch = await admin.from("chapters").insert({ subject_id: seed.data.subject_id, name: `V basics ${STAMP}` }).select("id").single();
    if (ch.error) throw new Error(ch.error.message);
    chapterId = ch.data.id as string;
    const checks = await admin.from("step_checks").insert(
      CHECKS.map((id, i) => ({
        id,
        chapter_id: chapterId,
        kind: "formula",
        concept: CONCEPTS[i],
        concept_name: `Idea ${CONCEPTS[i].split("/")[1]}`,
        question: `Which is formula ${i}?`,
        options: [{ text: `right ${i}`, why: null }, { text: `wrong ${i}`, why: "It is not." }, { text: `worse ${i}`, why: "It is not." }],
        right_option: 0,
      }))
    );
    if (checks.error) throw new Error(checks.error.message);
    for (const [i, uses] of [[0, 1], [3, 4, 2]].entries()) {
      const solution = `V basics solution ${i} ${STAMP}`;
      const q = await admin
        .from("questions")
        .insert({ ...seed.data, created_by: userId, chapter_id: chapterId, text: `V basics question ${i} ${STAMP}`, solution, difficulty: "EASY", visibility: "PUBLIC", content_hash: `vbasics-${STAMP}-${i}` })
        .select("id")
        .single();
      if (q.error) throw new Error(q.error.message);
      qs.push(q.data.id as string);
      const steps = [...uses.map((k) => ({ text: "Do this.", check: { use: CHECKS[k] } })), ...Array.from({ length: 3 }, () => ({ text: "Then this.", check: null }))];
      const s = await admin.from("question_steps").insert({ question_id: q.data.id, steps: { steps }, solution_hash: solutionHash(solution), checks: uses.length });
      if (s.error) throw new Error(s.error.message);
    }
  }, 60_000);

  beforeEach(async () => {
    session.settings = ON;
    await clean();
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("chat_interactions").delete().eq("user_id", userId);
    if (userId) await clean();
    if (qs.length) {
      await admin.from("question_steps").delete().in("question_id", qs);
      await admin.from("questions").delete().in("id", qs);
    }
    await admin.from("step_checks").delete().in("id", CHECKS);
    if (chapterId) await admin.from("chapters").delete().eq("id", chapterId);
    if (userId) await admin.auth.admin.deleteUser(userId);
  });

  it("keeps the topic read to the service role", async () => {
    const anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    expect((await anon.rpc("get_topic_basics", { p_chapter: chapterId, p_topics: [TOPIC] })).error).not.toBeNull();
  });

  it("offers the question's own two, then the same idea, never another topic", async () => {
    expect((await three())!.map((b) => b.checkId)).toEqual([CHECKS[0], CHECKS[1], CHECKS[2]]);
  });

  it("leaves out what was right this week, and offers nothing when three are not left", async () => {
    await pick((await three())![0], "right");
    expect((await three())!.map((b) => b.checkId)).toEqual([CHECKS[1], CHECKS[2], CHECKS[3]]);
    await pick((await three())![0], "right");
    expect(await three()).toBeNull();
  });

  it("stops for a week after two Not now in a row, and not when a Yes came between", async () => {
    await declined(2, 1);
    await declined(1, 2);
    expect(await three()).toBeNull();
    await declined(0.5, 3, "yes");
    expect(await three()).not.toBeNull();
    await clean();
    await declined(9, 4);
    await declined(8, 5);
    expect(await three()).not.toBeNull();
  });

  it("sends the offer with V's reply to typed working, and asks V to hold back the fix", async () => {
    const { json, call } = await say("I did 4 to the power 3 because the order is 3", { working: true });
    expect((json.basics as { checkId: string }[]).map((b) => b.checkId)).toEqual([CHECKS[0], CHECKS[1], CHECKS[2]]);
    expect(json.reply).toBe(REPLY);
    expect(json.check).toBeUndefined();
    expect(call.turnNote).toContain("never what they should have done");
    expect(call.turnNote).not.toMatch(/Check after/);
  });

  it("offers nothing for a slip of the finger, a request to explain, or with the switch off", async () => {
    // The run's tag in front of the message counts as words, so these are sent bare.
    const bare = async (message: string) => {
      askV.mockReset();
      askV.mockResolvedValue({ ok: true, reply: REPLY, tokensIn: 1, tokensOut: 1, cacheReadTokens: 0, cacheWriteTokens: 0 });
      return (await (await typed(req("/api/chat/typed", { message, conversationId: randomUUID(), question: { id: qs[0], chose: "A", working: true } }))).json()) as Record<string, unknown>;
    };
    expect((await bare("misclick")).basics).toBeUndefined();
    expect((await bare("please explain")).basics).toBeUndefined();
    session.settings = { ...ON, basicsCheck: false };
    const off = await say("I used the order as the power", { working: true });
    expect(off.json.basics).toBeUndefined();
    expect(off.call.turnNote).not.toContain("never what they should have done");
  });

  it("offers the same three after I guessed, before any AI call, and none signed out", async () => {
    const get = async () => ((await (await offer(req(`/api/chat/basics?q=${qs[0]}`))).json()) as { basics: { checkId: string }[] | null }).basics;
    expect((await get())!.map((b) => b.checkId)).toEqual([CHECKS[0], CHECKS[1], CHECKS[2]]);
    const user = session.user;
    session.user = null;
    expect(await get()).toBeNull();
    session.user = user;
    expect((await offer(req("/api/chat/basics?q=x"))).status).toBe(400);
  });

  it("tells V what was missed, keeps the miss off the Review list, and puts it in Back to basics", async () => {
    const set = (await three())!;
    expect(await pick(set[0], "wrong")).toMatchObject({ result: "wrong", review: false });
    await pick(set[1], "right");
    const note = (await loadBasicsNote(admin, userId, new Date()))!;
    expect(note).toContain("Missed: Idea a");
    expect(note).toContain("Right: Idea b");
    const { call } = await say("I guessed.", { basicsAsked: true });
    expect(call.message).toContain("Missed: Idea a");
    expect(call.turnNote ?? "").not.toMatch(/Check after/);

    const list = await loadBackToBasics(admin, userId);
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ chapterId, ideas: [{ concept: CONCEPTS[0], name: "Idea a", rightDays: [] }] });
  });

  it("serves an idea's unanswered questions, and says when they were done today", async () => {
    const page = (await loadBackIdea(admin, { userId, concept: CONCEPTS[0], now: new Date() }))!;
    expect(page.basics.map((b) => b.checkId).sort()).toEqual([CHECKS[0], CHECKS[2]].sort());
    for (const b of page.basics) await pick(b, "right", "back_basics");
    expect(await loadBackIdea(admin, { userId, concept: CONCEPTS[0], now: new Date() })).toMatchObject({ basics: [], answeredToday: true });
    expect(await loadBackIdea(admin, { userId, concept: `${TOPIC}/nothing`, now: new Date() })).toBeNull();
  });

  it("names the idea when V's own check, a stored one, is missed", async () => {
    const check = {
      after: 1,
      question: "Which is formula 1?",
      // V shows the options in its own order.
      options: [{ text: "wrong 1", why: "It is not." }, { text: "right 1", why: null }, { text: "worse 1", why: "It is not." }],
      right: 1,
      checkId: CHECKS[1],
    };
    const reply = async () => {
      const { data, error } = await admin
        .from("chat_interactions")
        .insert({ event_type: "typed_question", message: `vb-${STAMP} check`, reply: REPLY, reply_source: "ai", user_id: userId, conversation_id: randomUUID(), asked_question_id: qs[0], reply_check: check })
        .select("id")
        .single();
      if (error) throw new Error(error.message);
      return data.id as string;
    };
    const tap = async (id: string, p: number) => (await (await answerCheck(req("/api/chat/check", { id, pick: p }))).json()) as Record<string, unknown>;
    expect(await tap(await reply(), 0)).toMatchObject({ result: "wrong", learn: { concept: CONCEPTS[1], name: "Idea b" } });
    expect((await loadBackToBasics(admin, userId))[0].ideas.map((i) => i.concept)).toEqual([CONCEPTS[1]]);
    await clean();
    expect((await tap(await reply(), 1)).learn).toBeUndefined();
    expect(await loadBackToBasics(admin, userId)).toEqual([]);
  });
});
