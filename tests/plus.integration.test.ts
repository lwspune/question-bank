/**
 * V+ (migration 0402) against the test database: what it reads, who may read
 * it, and a whole lesson through its route. Fixture rows are made and removed here.
 */
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { solutionHash } from "@/lib/chat/boardAnswer";
import { mustSignIn, SIGN_IN_TEST_TIMEOUT_MS } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { SEED_CONTENT_HASH_PREFIX } from "./helpers/testdb";

const session = vi.hoisted(() => ({ user: null as { id: string; email: string } | null }));
vi.mock("@/lib/auth", () => ({ getSessionUser: async () => session.user }));
vi.mock("next/cache", async (orig) => ({ ...(await orig<typeof import("next/cache")>()), unstable_cache: <T,>(fn: T) => fn }));

const ai = vi.hoisted(() => ({ ask: vi.fn() }));
vi.mock("@/lib/plus/tutorAi", () => ({ askTutor: ai.ask }));
vi.mock("@/lib/basics/checkService", () => ({ getIdeaNote: async () => ({ kind: "formula", name: "The base idea", intuition: "Walk it.", definition: "Said plainly.", formula: { latex: "a+b" } }) }));

vi.mock("@/lib/plus/teach", async () => {
  const { step, teaching } = await import("@/lib/plus/teach/core");
  const two = teaching("Keep it.", step("First thing.", "Ask one?", "yes one", [["no one", "because one"], ["not one", "since one"]], "Simply one."), step("Second thing.", "Ask two?", "yes two", [["no two", "because two"], ["not two", "since two"]], "Simply two."));
  return { getTeaching: async (i: string) => (i.startsWith("plus-topic-") && i.endsWith("/base") ? two : null) };
});

import { POST } from "@/app/api/plus/route";
import { GET as IDEA } from "@/app/api/plus/idea/route";
import { POST as TALK } from "@/app/api/plus/talk/route";
import { dayIsFull, loadUsage } from "@/lib/plus/day";
import { IDEA_MARKS } from "@/lib/plus/pictureMarks";
import { talkState } from "@/lib/plus/talk";
import { MESSAGES_A_DAY } from "@/lib/plus/tutor";
import { lessonNow, loadBelief, loadCatalog, loadLastLessons, loadMember, loadOpenLesson, loadPast, type Member } from "@/lib/plus/query";
import { lessonEnd } from "@/lib/plus/session";
import { getTeaching } from "@/lib/plus/teach";
import { teachAt } from "@/lib/plus/teach/core";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const STAMP = testRunId();
const TOPIC = `plus-topic-${STAMP}`;
const idea = (k: string) => `${TOPIC}/${k}`;
const CHECKS = { base: randomUUID(), main: randomUUID() };
const DAY = 86_400_000;

describe.skipIf(!HAS_ENV)("V+ (0402)", () => {
  let admin: SupabaseClient;
  let member: Member;
  let chapterId = "";
  let email = "";
  const q: Record<string, string> = {};
  // main1 is missed below; the rest are new. main and base are ideas, `use` the quick questions its steps ask.
  const MADE: { key: string; idea: "main" | "base"; use?: ("base" | "main")[]; hidden?: boolean }[] = [
    { key: "main1", idea: "main", use: ["base", "main"] },
    { key: "main2", idea: "main" },
    { key: "main3", idea: "main" },
    { key: "main4", idea: "main" },
    { key: "main5", idea: "main" },
    { key: "base1", idea: "base" },
    { key: "base2", idea: "base" },
    { key: "base3", idea: "base" },
    { key: "gone", idea: "main", hidden: true },
  ];

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    email = `plus_${STAMP}@test.local`;
    const made = await admin.auth.admin.createUser({ email, password: `Pw-${STAMP}-plus`, email_confirm: true });
    if (made.error) throw new Error(made.error.message);
    session.user = { id: made.data.user!.id, email };
    const org = await admin.from("questions").select("org_id").eq("visibility", "PUBLIC").like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`).limit(1).single();
    const exam = await admin.from("exams").select("id").eq("name", "NDA").single();
    const subject = await admin.from("subjects").select("id").eq("exam_id", exam.data!.id).eq("name", "Mathematics").single();
    const ch = await admin.from("chapters").insert({ subject_id: subject.data!.id, name: `Plus ${STAMP}` }).select("id").single();
    if (ch.error) throw new Error(ch.error.message);
    chapterId = ch.data.id as string;
    member = { userId: session.user.id, examId: exam.data!.id as string, exam: "NDA", days: null, subjects: ["Mathematics"], live: false };
    const must = async (p: PromiseLike<{ error: { message: string } | null }>) => {
      const { error } = await p;
      if (error) throw new Error(error.message);
    };
    await must(
      admin.from("step_checks").insert(
        (["base", "main"] as const).map((k) => ({
          id: CHECKS[k],
          chapter_id: chapterId,
          kind: "formula",
          concept: idea(k),
          concept_name: `The ${k} idea`,
          question: `Which is the ${k} formula?`,
          options: [{ text: "right", why: null }, { text: "wrong", why: "It is not." }, { text: "worse", why: "It is not." }],
          right_option: 0,
        }))
      )
    );
    for (const m of MADE) {
      const solution = `Solution ${m.key} ${STAMP}`;
      const row = await admin
        .from("questions")
        .insert({
          org_id: org.data!.org_id,
          created_by: session.user.id,
          exam_id: member.examId,
          subject_id: subject.data!.id,
          chapter_id: chapterId,
          text: `Plus question ${m.key} ${STAMP}`,
          solution,
          hint: `Think about what ${m.key} is asking you to find.`,
          difficulty: "EASY",
          visibility: m.hidden ? "PRIVATE" : "PUBLIC",
          pyq_year: 1990,
          pyq_note: `plus ${STAMP}`,
          content_hash: `plus-${STAMP}-${m.key}`,
        })
        .select("id")
        .single();
      if (row.error) throw new Error(row.error.message);
      q[m.key] = row.data.id as string;
      await must(admin.from("options").insert(["A", "B", "C", "D"].map((label) => ({ question_id: q[m.key], label, text: `Option ${label}`, is_correct: label === "A" }))));
      await must(admin.from("question_concept_tags").insert({ question_id: q[m.key], subtopic_slug: TOPIC, concept_slug: m.idea }));
      if (m.use) {
        const steps = [...m.use.map((k) => ({ text: "Do this.", check: { use: CHECKS[k] } })), ...Array.from({ length: 3 }, () => ({ text: "Then this.", check: null }))];
        await must(admin.from("question_steps").insert({ question_id: q[m.key], steps: { steps }, solution_hash: solutionHash(solution), checks: m.use.length }));
      }
    }
    const at = new Date(Date.now() - 3 * DAY);
    await must(
      admin.from("user_activity").insert([
        { user_id: member.userId, kind: "answer_wrong", ref_id: q.main1, ref_kind: "question", metadata: { surface: "bank", chose: "B" }, created_at: at.toISOString() },
        { user_id: member.userId, kind: "answer_correct", ref_id: q.main1, ref_kind: "question", metadata: { surface: "bank", chose: "A" }, created_at: new Date(at.getTime() + 20_000).toISOString() },
      ])
    );
  }, 90_000);

  afterAll(async () => {
    if (!admin) return;
    const ids = Object.values(q);
    if (member) await admin.from("v_plus_lessons").delete().eq("user_id", member.userId);
    if (ids.length) {
      for (const t of ["question_steps", "question_concept_tags", "options"]) await admin.from(t).delete().in("question_id", ids);
      await admin.from("questions").delete().in("id", ids);
    }
    await admin.from("step_checks").delete().in("id", Object.values(CHECKS));
    if (chapterId) await admin.from("chapters").delete().eq("id", chapterId);
    if (member) {
      await admin.from("rate_limits").delete().in("bucket", [`v-plus:${member.userId}`, `v-plus-talk:${member.userId}`]);
      await admin.from("user_activity").delete().eq("user_id", member.userId);
      await admin.auth.admin.deleteUser(member.userId);
    }
  });

  const post = async (body: Record<string, unknown>) => {
    const res = await POST(new NextRequest("http://localhost:3000/api/plus", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }));
    return { status: res.status, body: await res.json() };
  };
  // Only this chapter's ideas, so the shared test bank cannot move the picks.
  const belief = async () => {
    const catalog = await loadCatalog(admin, member.examId);
    return loadBelief(admin, member, { ...catalog, ideas: catalog.ideas.filter((i) => i.chapterId === chapterId) }, new Date());
  };
  const now = async () => lessonNow(admin, member, (await loadOpenLesson(admin, member.userId, new Date()))!, new Date());

  it("is not found for anyone who is not a member", async () => {
    expect((await post({ action: "start" })).status).toBe(404);
    expect(await loadMember(admin, member.userId)).toBeNull();
    const add = await admin.from("v_plus_members").insert({ user_id: member.userId, exam_id: member.examId, subjects: member.subjects });
    expect(add.error).toBeNull();
    expect(await loadMember(admin, member.userId)).toEqual(member);
  });

  it("keeps its tables and reads from the public and from the student", async () => {
    const make = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const signed = make();
    await mustSignIn("v+ student", signed, { email, password: `Pw-${STAMP}-plus` });
    for (const c of [make(), signed]) {
      for (const t of ["v_plus_members", "v_plus_lessons", "v_plus_events", "v_plus_turns", "v_plus_choices"]) expect((await c.from(t).select("*").limit(1)).error).not.toBeNull();
      expect((await c.rpc("get_v_plus_history", { p_user: member.userId, p_exam: member.examId })).error).not.toBeNull();
      expect((await c.rpc("get_v_plus_usage", { p_user: member.userId, p_day: "2027-01-01", p_month: "2027-01-01" })).error).not.toBeNull();
      expect((await c.rpc("get_v_plus_fresh", { p_user: member.userId, p_exam: member.examId, p_ideas: [] })).error).not.toBeNull();
    }
  }, SIGN_IN_TEST_TIMEOUT_MS);

  it("reads the student's own answers into a belief", async () => {
    const rows = await belief();
    const main = rows.find((r) => r.idea === idea("main"))!;
    expect(main).toMatchObject({ name: "The main idea", pyq: 5, usable: 5 });
    expect(main.reading).toMatchObject({ state: "guessed", quickRetries: 1, firstTry: { right: 0, total: 1 } });
    expect(main.card.freshLeft).toBe(4);
    expect(rows.find((r) => r.idea === idea("base"))!.reading.state).toBe("unseen");
  });

  it("goes through a lesson: finds the gap, teaches it alone, stops the second wrong try, and brings it back", async () => {
    // The route picks over the whole exam; start on this chapter's ideas alone.
    const { startLesson } = await import("@/lib/plus/query");
    const started = (await startLesson(admin, member, await belief(), new Date()))!;
    expect(started.idea).toBe(idea("main"));
    expect(started.checks.map((c) => c.idea)).toEqual([idea("base"), idea("main")]);

    // Find: the first quick question wrong, so the second is never asked.
    let s = await now();
    expect(s.step).toEqual({ step: "check", at: 0 });
    expect((await post({ action: "check", checkId: CHECKS.main, pick: 0 })).status).toBe(409);
    expect((await post({ action: "check", checkId: CHECKS.base, pick: (s.card!.right + 1) % 3, seconds: 5 })).status).toBe(200);
    s = await now();
    expect(s.step).toEqual({ step: "teach", idea: idea("base") });
    expect(s.lesson.questions).toHaveLength(3);
    const byId = Object.fromEntries(Object.entries(q).map(([k, id]) => [id, k]));
    expect(s.lesson.questions.map((id) => byId[id].slice(0, 4))).toEqual(["base", "main", "main"]);
    expect(s.lesson.questions).not.toContain(q.main1);
    expect(s.lesson.questions).not.toContain(q.gone);

    // Nothing can be answered before the idea is read.
    const [one, two, three] = s.lesson.questions;

    // The idea, step by step: each tap is graded here and kept, a repeat and a finished step are refused.
    const t = (await getTeaching(idea("base")))!;
    const [wrong, other] = [0, 1, 2].filter((p) => p !== t.steps[0].right);
    expect((await post({ action: "teach", step: 0, pick: wrong, seconds: 4 })).status).toBe(200);
    expect((await post({ action: "teach", step: 0, pick: wrong })).status).toBe(409);
    expect(teachAt(t, (await now()).events)).toBe(0);
    expect((await post({ action: "teach", step: 0, pick: t.steps[0].right })).status).toBe(200);
    expect((await post({ action: "teach", step: 0, pick: other })).status).toBe(409);
    expect((await post({ action: "teach", step: 7, pick: 0 })).status).toBe(409);
    expect((await post({ action: "teach", step: 1, pick: 3 })).status).toBe(400);
    const read = await now();
    expect(read.step.step).toBe("teach");
    expect(teachAt(t, read.events)).toBe(1);
    expect(read.events.filter((e) => e.kind === "teach").map((e) => [e.step, e.correct, e.seconds])).toEqual([[0, false, 4], [0, true, null]]);
    expect((await post({ action: "pick", questionId: one, label: "A" })).status).toBe(409);
    expect((await post({ action: "taught" })).status).toBe(200);

    // Two wrong tries: a hint after the first, then it stops. The key is in neither reply.
    const first = await post({ action: "pick", questionId: one, label: "B", seconds: 9.6 });
    expect(first.body).toEqual({ ok: true, result: { status: "again", hint: expect.stringContaining("Think about") } });
    expect((await post({ action: "pick", questionId: one, label: "B" })).status).toBe(409);
    expect((await post({ action: "pick", questionId: one, label: "C", seconds: 2 })).body).toEqual({ ok: true, result: { status: "how" } });
    expect((await post({ action: "pick", questionId: one, label: "A" })).status).toBe(409);
    expect((await post({ action: "how", questionId: one, reason: "nonsense" })).status).toBe(400);
    const how = await post({ action: "how", questionId: one, reason: "formula", note: "mixed two formulas" });
    expect(how.body.shown).toMatchObject({ correctLabel: "A", solution: expect.stringContaining("Solution") });

    // Two right first time end it.
    expect((await now()).step).toEqual({ step: "try", questionId: two, at: 1 });
    expect((await post({ action: "pick", questionId: two, label: "A" })).body.result).toMatchObject({ status: "right", firstTry: true, shown: { correctLabel: "A" } });
    expect((await post({ action: "pick", questionId: three, label: "A" })).body.result.status).toBe("right");
    const end = await now();
    expect(end.step).toEqual({ step: "end" });
    expect(lessonEnd(end.lesson, end.events)).toEqual({ right: 2, total: 3, stayed: [], slipped: [], gap: idea("base") });
    expect(end.events.find((e) => e.kind === "pick")).toMatchObject({ kind: "pick", label: "B", seconds: 10 });
    expect(await loadOpenLesson(admin, member.userId, new Date())).toBeNull();
    expect((await loadLastLessons(admin, member.userId, 5)).map((l) => l.id)).toEqual([started.id]);

    // One miss was logged for the site, not two, and none of it as a recovery.
    const log = await admin.from("user_activity").select("kind, ref_id").eq("user_id", member.userId).eq("metadata->>surface", "plus");
    expect((log.data ?? []).map((r) => `${r.kind} ${byId[r.ref_id].slice(0, 4)}`).sort()).toEqual(["answer_wrong base", "question_practiced main", "question_practiced main"]);
    // The main idea: missed three days ago, then two new ones right first time today.
    const rows = await belief();
    // Not yet known: they came in the lesson itself.
    const main = rows.find((r) => r.idea === idea("main"))!;
    expect(main.reading.state).toBe("shaky");
    expect(main.card.taughtAt).not.toBeNull();
    const base = rows.find((r) => r.idea === idea("base"))!;
    expect(base.reading.state).toBe("shaky");
    expect(base.card.taughtAt).not.toBeNull();
  }, 90_000);

  it("keeps the days a week they can study, and remembers the lesson just had", async () => {
    expect((await loadMember(admin, member.userId))!).toMatchObject({ exam: "NDA", days: null });
    for (const days of [0, 8, 2.5]) expect((await post({ action: "days", days })).status).toBe(400);
    expect((await post({ action: "days", days: 4 })).status).toBe(200);
    expect((await loadMember(admin, member.userId))!.days).toBe(4);
    const [past] = await loadPast(admin, await loadLastLessons(admin, member.userId, 5));
    expect(past.events.length).toBeGreaterThan(0);
    expect(["Ask one?", "Ask two?", null]).toContain(past.tripped);
  });

  it("asks for what the lesson worked on first on the next day", async () => {
    // Move the lesson and its answers back a day.
    const back = (iso: string) => new Date(Date.parse(iso) - DAY).toISOString();
    const [l] = await loadLastLessons(admin, member.userId, 1);
    await admin.from("v_plus_lessons").update({ finished_at: back(l.finishedAt!) }).eq("id", l.id);
    const recent = new Date(Date.now() - DAY / 2).toISOString();
    for (const table of ["user_activity", "v_plus_events"] as const) {
      const { data } = await admin.from(table).select("id, created_at").eq("user_id", member.userId).gt("created_at", recent);
      for (const r of data as { id: string; created_at: string }[]) {
        expect((await admin.from(table).update({ created_at: back(r.created_at) }).eq("id", r.id)).error).toBeNull();
      }
    }
    const { todayOf, startLesson } = await import("@/lib/plus/query");
    const rows = await belief();
    const today = todayOf(rows, new Date());
    expect([today.idea?.idea, ...today.back.map((b) => b.idea)]).toEqual([idea("base"), idea("main")]);
    const again = (await startLesson(admin, member, rows, new Date()))!;
    expect(again.idea).toBe(idea("base"));
  });

  const say = async (f: Record<string, string | File>) => {
    const form = new FormData();
    for (const [k, v] of Object.entries(f)) form.set(k, v);
    const res = await TALK(new NextRequest("http://localhost:3000/api/plus/talk", { method: "POST", body: form }));
    return { status: res.status, body: await res.json() };
  };
  const replies = (o: object = {}) => ({ text: JSON.stringify({ read: "a = b", wrong_line: "a = b", sure: true, kind: "slip", say: "Why is a the same as b here?", done: false, ...o }), error: null, model: "m", tokensIn: 1000, tokensOut: 100 });
  const turnsOf = async () => (await admin.from("v_plus_turns").select("*").eq("user_id", member.userId).order("created_at")).data!;

  it("reads their working after the second wrong try, and only then, once the AI is on for them", async () => {
    // A lesson at a question missed twice.
    await admin.from("v_plus_lessons").update({ dropped_at: new Date().toISOString() }).eq("user_id", member.userId).is("finished_at", null).is("dropped_at", null);
    const l = await admin.from("v_plus_lessons").insert({ user_id: member.userId, chapter_id: chapterId, idea: idea("main"), gap: idea("base"), planned_at: new Date().toISOString(), questions: [q.main5] }).select("id").single();
    expect(l.error).toBeNull();
    const how = { at: "question", ref: q.main5, said: "a = b, write to me at x@y.com" };
    const whole = { at: "teach", step: "2" };
    const state = async () => {
      const s = await talkState(admin, { ...member, live: true }, l.data!.id, new Date());
      return { ...s, turns: s.turns.filter((t) => t.moment === "how") };
    };

    // Off: the lesson goes on without it, and nothing is asked.
    expect((await say({ at: "teach", step: "0", said: "what is this" })).body).toEqual({ ok: true, status: "away" });
    await admin.from("v_plus_members").update({ live: true }).eq("user_id", member.userId);
    expect(await loadMember(admin, member.userId)).toMatchObject({ live: true });

    // Teaching: the note goes with it.
    ai.ask.mockResolvedValue(replies({ say: "Think of a smaller one. What is it?", kind: "formula" }));
    expect((await say({ ...whole, said: "too early" })).status).toBe(409);
    const first = await say({ at: "teach", step: "0", said: "what does it ask" });
    expect(first.body).toMatchObject({ status: "said", turn: { moment: "teach", step: 0, ref: null } });
    expect(ai.ask.mock.lastCall![0].text).toContain("STILL OPEN");
    expect(ai.ask.mock.lastCall![0].text).not.toContain("Second thing.");
    for (const [i, s] of [0, 1].entries()) expect((await post({ action: "teach", step: s, pick: (await getTeaching(idea("base")))!.steps[i].right })).status).toBe(200);
    // A picture: not on an idea nobody has marked, then shown, kept with its reason, and told apart from words only.
    expect(first.body.turn.figure).toBeNull();
    const figure = { title: "A walk", points: { A: [0, 0], B: [7, 0] }, items: [{ kind: "arrow", from: "A", to: "B", label: "7" }] };
    ai.ask.mockResolvedValue(replies({ say: "Think of a smaller one. What is it?", kind: "formula", picture_shows: "how far it goes", picture: JSON.stringify(figure) }));
    expect((await say({ ...whole, said: "can you draw it" })).body.turn.figure).toBeNull();
    expect((await turnsOf()).at(-1)!.reply.picture).toEqual({ shows: "how far it goes", dropped: "this idea is marked never" });
    IDEA_MARKS[idea("base")] = "helps";
    const t = await say({ ...whole, said: "I am lost at the second line" });
    delete IDEA_MARKS[idea("base")];
    expect(t.body.turn.figure).toEqual(figure);
    expect((await turnsOf()).at(-1)!.reply.picture).toEqual({ shows: "how far it goes", figure });
    expect(ai.ask.mock.lastCall![0].system).toContain("You send numbers");
    expect(t.body).toMatchObject({ status: "said", turn: { said: "I am lost at the second line", say: "Think of a smaller one. What is it?", done: false } });
    expect(ai.ask.mock.lastCall![0].text).toContain("Said plainly.");
    expect(ai.ask.mock.lastCall![0].text).toContain("1. First thing.");
    expect((await post({ action: "taught" })).status).toBe(200);

    // Asked before the first answer: the answer stays hidden, and a right one would count as half.
    ai.ask.mockResolvedValue(replies({ say: "Option A, of course." }));
    const held = await say({ ...how, said: "is it A?" });
    expect(held.body.turn).toMatchObject({ moment: "try", ref: q.main5 });
    expect(JSON.stringify(held.body)).not.toContain("of course");
    const asks = async () => (await admin.from("v_plus_events").select("kind").eq("lesson_id", l.data!.id).eq("kind", "ask")).data!.length;
    expect(await asks()).toBe(0);
    ai.ask.mockResolvedValue(replies({ say: "What does the question give you?" }));
    await say({ ...how, said: "how do I begin" });
    await say({ ...how, said: "and then" });
    expect(await asks()).toBe(1);
    await post({ action: "pick", questionId: q.main5, label: "B" });
    await post({ action: "pick", questionId: q.main5, label: "C" });
    expect(await state()).toEqual({ live: true, full: false, turns: [] });

    // Nothing in it, or a file that is no photo.
    expect((await say({ at: "question", ref: q.main5 })).status).toBe(400);
    expect((await say({ ...how, photo: new File(["%PDF"], "x.jpg") })).status).toBe(400);

    // A reply that gives the answer away is held back; the student gets the line.
    ai.ask.mockResolvedValue(replies({ say: "The answer is A." }));
    const one = await say({ ...how, photo: new File([new Uint8Array([0xff, 0xd8, 0xff, 0xe0])], "w.jpg", { type: "image/jpeg" }) });
    expect(one.body.turn).toMatchObject({ said: "a = b, write to me at [email]", photo: true, done: false });
    expect(one.body.turn.say).toContain("a = b");
    expect(one.body.turn.say).not.toContain("answer is A");
    expect(JSON.stringify(one.body)).not.toContain("answer is A");
    const asked = ai.ask.mock.lastCall![0];
    expect(asked.text).toContain("They picked: B, then C");
    expect(asked.text).not.toContain("x@y.com");
    expect(asked.photo.mediaType).toBe("image/jpeg");
    const row = (await turnsOf()).at(-1)!;
    expect(row).toMatchObject({ status: "ok", held: "The answer is A.", tokens_in: 1000, n: 1 });
    expect((await admin.storage.from("v-photos").remove([row.storage_path])).data).toHaveLength(1);

    // The AI fails: said so, not counted, and it can be sent again.
    ai.ask.mockResolvedValue({ text: null, error: "stopped: refusal", model: "m", tokensIn: 5, tokensOut: 0 });
    expect((await say(how)).body).toEqual({ ok: true, status: "away" });
    ai.ask.mockResolvedValue(replies({ done: true, say: "Yes. Carry it through." }));
    expect((await say(how)).body.turn).toMatchObject({ done: true });
    expect((await state()).turns.map((x) => x.done)).toEqual([false, true]);
    // Settled: nothing more is asked.
    const calls = ai.ask.mock.calls.length;
    expect((await say(how)).status).toBe(409);
    expect(ai.ask.mock.calls).toHaveLength(calls);
    expect((await turnsOf()).map((x) => `${x.moment} ${x.n} ${x.status}`)).toEqual(["teach 1 ok", "teach 1 ok", "teach 2 ok", "try 1 ok", "try 2 ok", "try 3 ok", "how 1 ok", "how 2 failed", "how 2 ok"]);

    // It closes as it does without the AI.
    expect((await post({ action: "how", questionId: q.main5, reason: "slip" })).body.shown.correctLabel).toBe("A");
    // It was the last question. Asking about its solution does not end the lesson under them.
    ai.ask.mockResolvedValue(replies({ say: "The answer is A because of the last line." }));
    for (const said of ["why that line", "and the next"]) expect((await say({ ...how, said })).body.turn).toMatchObject({ moment: "after", say: "The answer is A because of the last line." });
    expect(ai.ask.mock.lastCall![0].text).toContain("They missed it twice");
    expect((await admin.from("v_plus_lessons").select("finished_at").eq("id", l.data!.id).single()).data!.finished_at).toBeNull();
  }, 60_000);

  it("counts a right answer after help as half, and as no proof", async () => {
    await admin.from("v_plus_lessons").update({ dropped_at: new Date().toISOString() }).eq("user_id", member.userId).is("finished_at", null).is("dropped_at", null);
    const l = await admin.from("v_plus_lessons").insert({ user_id: member.userId, chapter_id: chapterId, idea: idea("main"), planned_at: new Date().toISOString(), questions: [q.main4], checks: [{ checkId: CHECKS.main, questionId: q.main1, step: 1, idea: idea("main") }] }).select("id").single();
    expect(l.error).toBeNull();
    ai.ask.mockResolvedValue(replies({ say: "What is given?" }));
    // The quick question: its answer is known to V+ and hidden from them.
    expect((await say({ at: "check", ref: CHECKS.main, said: "what is this asking" })).body.turn).toMatchObject({ moment: "check", ref: CHECKS.main });
    expect(ai.ask.mock.lastCall![0].text).toContain("Which is the main formula?");
    expect((await say({ at: "question", ref: q.main4, said: "help" })).status).toBe(200);
    expect((await post({ action: "pick", questionId: q.main4, label: "A" })).body.result).toMatchObject({ status: "right", firstTry: false, helped: true });
    const kept = await admin.from("user_activity").select("metadata").eq("user_id", member.userId).eq("ref_id", q.main4).eq("kind", "question_practiced").order("created_at", { ascending: false }).limit(1).single();
    expect(kept.data!.metadata).toEqual({ surface: "plus", chose: "A", asked: true });
  }, 60_000);

  it("counts what they write to V in the chat in the same day", async () => {
    const now = new Date();
    const before = (await loadUsage(admin, member.userId, now)).today;
    const conversation = randomUUID();
    const { error } = await admin.from("chat_interactions").insert(Array.from({ length: MESSAGES_A_DAY - before }, () => ({ user_id: member.userId, event_type: "typed_question", message: "hello", conversation_id: conversation })));
    expect(error).toBeNull();
    expect(await loadUsage(admin, member.userId, now)).toMatchObject({ today: MESSAGES_A_DAY });
    const day = await dayIsFull(admin, member.userId, now);
    expect(day.full).toBe(true);
    expect(day.retryAfter).toBeGreaterThan(0);
    expect(day.retryAfter).toBeLessThanOrEqual(86_400);
    expect((await say({ at: "question", ref: q.main4, said: "one more" })).body).toEqual({ ok: true, status: "away", full: true });
    await admin.from("chat_interactions").delete().eq("conversation_id", conversation);
  });

  it("stops at the month's money for everyone", async () => {
    const [first] = await turnsOf();
    await admin.from("v_plus_turns").update({ tokens_out: 1_000_000 }).eq("id", first.id);
    expect((await talkState(admin, { ...member, live: true }, first.lesson_id, new Date())).live).toBe(false);
  });

  it("says no to a signed-out visitor and to a body it cannot read", async () => {
    expect((await post({ action: "pick", questionId: "nope", label: "A" })).status).toBe(400);
    const user = session.user;
    session.user = null;
    expect((await post({ action: "start" })).status).toBe(401);
    session.user = user;
  });

  const offer = async (questionId: string) => {
    const res = await IDEA(new NextRequest(`http://localhost:3000/api/plus/idea?question=${questionId}`));
    return { status: res.status, body: await res.json() };
  };
  const open = () => loadOpenLesson(admin, member.userId, new Date());

  it("offers to teach the idea behind a question only when V is V+ for them, it is weak, and there are steps (0406)", async () => {
    const miss = (ref: string) => admin.from("user_activity").insert({ user_id: member.userId, kind: "answer_wrong", ref_id: ref, ref_kind: "question", metadata: { surface: "bank", chose: "B" } });
    expect((await miss(q.base1)).error).toBeNull();
    expect((await miss(q.main5)).error).toBeNull();
    expect((await offer(q.base1)).body).toEqual({ ok: true, offer: null, today: null });
    expect((await post({ action: "teach-me", questionId: q.base1 })).status).toBe(409);
    expect((await admin.from("v_plus_members").update({ in_v: true }).eq("user_id", member.userId)).error).toBeNull();
    expect((await offer(q.base1)).body.offer).toMatchObject({ name: "The base idea" });
    const today = await IDEA(new NextRequest("http://localhost:3000/api/plus/idea"));
    expect((await today.json()).today).toEqual(expect.any(String));
    // No steps written for the main idea.
    expect((await offer(q.main5)).body.offer).toBeNull();
    expect((await offer("nonsense")).status).toBe(400);
  });

  it("opens the lesson they asked for at the idea, keeps the one they were in, and brings it back after (0406)", async () => {
    const { resumeLesson } = await import("@/lib/plus/query");
    await admin.from("v_plus_lessons").update({ dropped_at: new Date().toISOString() }).eq("user_id", member.userId).is("finished_at", null).is("dropped_at", null);
    const made = await admin.from("v_plus_lessons").insert({ user_id: member.userId, chapter_id: chapterId, idea: idea("main"), planned_at: new Date().toISOString(), questions: [q.main2, q.main3] }).select("id").single();
    expect(made.error).toBeNull();
    const before = (await open())!;
    await post({ action: "pick", questionId: q.main2, label: "B" });
    const left = await now();
    // Two taps at once make one lesson.
    const taps = await Promise.all([post({ action: "teach-me", questionId: q.base1 }), post({ action: "teach-me", questionId: q.base1 })]);
    expect(taps.map((t) => t.status)).toEqual([200, 200]);
    const asked = (await open())!;
    expect(asked).toMatchObject({ idea: idea("base"), gap: idea("base"), asked: true, recall: [], checks: [] });
    expect(asked.questions).not.toContain(q.base1);
    expect((await now()).step).toEqual({ step: "teach", idea: idea("base") });
    const rows = await admin.from("v_plus_lessons").select("id, paused_at").eq("user_id", member.userId).is("finished_at", null).is("dropped_at", null);
    expect(rows.data).toHaveLength(2);
    // Asking for the same idea again is the same lesson.
    expect((await post({ action: "teach-me", questionId: q.base1 })).status).toBe(200);
    expect((await open())!.id).toBe(asked.id);

    expect((await admin.from("v_plus_lessons").update({ finished_at: new Date().toISOString() }).eq("id", asked.id)).error).toBeNull();
    expect((await post({ action: "start" })).status).toBe(200);
    expect((await open())!.id).toBe(before.id);
    expect((await now()).step).toEqual(left.step);
    expect((await now()).events).toHaveLength(1);
    // Start with one open changes nothing.
    expect((await post({ action: "start" })).status).toBe(200);
    expect((await open())!.id).toBe(before.id);

    // One set aside too long ago is not brought back.
    const old = new Date(Date.now() - 4 * DAY).toISOString();
    expect((await admin.from("v_plus_lessons").update({ paused_at: old, started_at: old }).eq("id", before.id)).error).toBeNull();
    expect(await resumeLesson(admin, member.userId, new Date())).toBeNull();
  }, 90_000);

  it("puts an idea in the plan when they say they are stuck and tap, and takes out what they do not want (0408)", async () => {
    const { startLesson, todayOf } = await import("@/lib/plus/query");
    await admin.from("v_plus_lessons").update({ dropped_at: new Date().toISOString() }).eq("user_id", member.userId).is("finished_at", null).is("dropped_at", null);
    const conversation = randomUUID();
    const said = async (message: string, o: object = {}) => {
      const { data, error } = await admin.from("chat_interactions").insert({ user_id: member.userId, event_type: "typed_question", message, conversation_id: conversation, asked_question_id: q.base1, ...o }).select("id").single();
      expect(error).toBeNull();
      const res = await IDEA(new NextRequest(`http://localhost:3000/api/plus/idea?question=${q.base1}&reply=${data!.id}`));
      return (await res.json()).offer;
    };
    // Only when they say so, and only from their own message.
    expect(await said("explain this")).toMatchObject({ idea: idea("base"), plan: null });
    expect(await said("I am stuck on this one", { user_id: null })).toMatchObject({ plan: null });
    expect(await said("I am stuck on this one")).toMatchObject({ idea: idea("base"), plan: "ask" });
    const choices = async () => (await admin.from("v_plus_choices").select("idea, choice").eq("user_id", member.userId).order("idea")).data;
    expect(await choices()).toEqual([]);

    // One tap. Then it is today's, straight into teaching, until a lesson on it has ended.
    expect((await post({ action: "choose", to: "in", idea: idea("base") })).status).toBe(200);
    expect(await said("still stuck")).toMatchObject({ plan: "in" });
    let rows = await belief();
    expect(todayOf(rows, new Date())).toMatchObject({ idea: { idea: idea("base") }, back: [] });
    const lesson = (await startLesson(admin, member, rows, new Date()))!;
    expect(lesson).toMatchObject({ idea: idea("base"), gap: idea("base"), checks: [], recall: [] });
    expect((await belief()).find((r) => r.idea === idea("base"))!.card.choice).toBe("in");
    await admin.from("v_plus_lessons").update({ finished_at: new Date(Date.now() + 1000).toISOString() }).eq("id", lesson.id);
    expect((await belief()).find((r) => r.idea === idea("base"))!.card.choice).toBeNull();

    // No steps written, no such idea, or a whole chapter: none can be put first.
    for (const what of [{ idea: idea("main") }, { idea: "no/such" }, { chapterId }]) expect((await post({ action: "choose", to: "in", ...what })).status).toBe(409);

    // Taken out, then put back: one idea, and the whole chapter.
    expect((await post({ action: "choose", to: "out", idea: idea("main") })).status).toBe(200);
    rows = await belief();
    expect(todayOf(rows, new Date()).idea?.idea).not.toBe(idea("main"));
    expect((await post({ action: "choose", to: "out", chapterId })).status).toBe(200);
    expect(todayOf(await belief(), new Date())).toEqual({ idea: null, back: [] });
    expect(await choices()).toEqual([{ idea: idea("base"), choice: "out" }, { idea: idea("main"), choice: "out" }]);
    expect((await offer(q.base1)).body.offer).toBeNull();
    expect((await post({ action: "choose", to: "back", chapterId })).status).toBe(200);
    expect(await choices()).toEqual([]);
    await admin.from("chat_interactions").delete().eq("conversation_id", conversation);
  }, 90_000);

  it("tells V the plan in words, for this student alone (0406)", async () => {
    const { plusBriefFor } = await import("@/lib/plus/briefServer");
    const b = (await plusBriefFor(admin, member.userId, new Date()))!;
    expect(b).toContain("V+");
    expect(b).toContain("The base idea");
    expect(await plusBriefFor(admin, randomUUID(), new Date())).toBeNull();
  });
});
