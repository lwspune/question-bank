/**
 * Study with V (migration 0401) against the test database: the questions a
 * lesson can be made of, starting one, and the lesson moving on from the
 * student's stored answers alone. Fixture rows are inserted and removed here.
 */
import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextRequest } from "next/server";
import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn, SIGN_IN_TEST_TIMEOUT_MS } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { DEFAULT_CHAT_SETTINGS, type ChatSettings } from "@/lib/chat/settings";
import { solutionHash } from "@/lib/chat/boardAnswer";

const session = vi.hoisted(() => ({ user: null as { id: string; email: string } | null, settings: null as unknown as ChatSettings }));
vi.mock("@/lib/auth", () => ({ getSessionUser: async () => session.user }));
vi.mock("@/lib/chat/settingsAdmin", () => ({ readChatSettings: async () => session.settings }));
vi.mock("next/cache", async (orig) => ({ ...(await orig<typeof import("next/cache")>()), unstable_cache: <T,>(fn: T) => fn }));

// The page and its route run as the site runs them, with the student's session and address given here.
vi.mock("next/headers", () => ({ headers: async () => new Headers({ host: "www.pyqvault.com" }) }));
vi.mock("next/navigation", async (orig) => ({
  ...(await orig<typeof import("next/navigation")>()),
  redirect: (url: string) => {
    throw new Error(`REDIRECT ${url}`);
  },
  useRouter: () => ({ refresh: () => {}, replace: () => {} }),
}));
vi.mock("@/components/AppHeader", () => ({ default: () => null }));
vi.mock("@/lib/supabase/server", async () => {
  const { createClient: make } = await import("@supabase/supabase-js");
  const db = () => {
    const c = make(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    c.auth.getUser = (async () => ({ data: { user: session.user }, error: null })) as unknown as typeof c.auth.getUser;
    return c;
  };
  return { createSupabaseServerClient: db, createTypedServerClient: db };
});

import { POST as STUDY } from "@/app/api/study/route";
import StudyPage from "@/app/study/page";
import { POST } from "@/app/api/steps/answer/route";
import { loadBasicsPlan } from "@/lib/basics/query";
import type { DueQuestion } from "@/lib/drill/select";
import { lessonNow, loadLessons, markLearnt, pickQuestions, startLesson } from "@/lib/study/query";
import { homeStudy } from "@/lib/study/service";
import type { Lesson, Minutes } from "@/lib/study/core";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const STAMP = testRunId();
const CHECKS = Array.from({ length: 4 }, () => randomUUID());
const concept = (k: number) => `study-topic-${STAMP}/c${k}`;

describe.skipIf(!HAS_ENV)("Study with V (0401)", () => {
  let admin: SupabaseClient;
  let userId = "";
  let chapterId = "";
  const q: Record<string, string> = {};

  // Three missed questions, then new ones: four on idea 0, one on idea 1, one on none.
  const MADE: { key: string; uses: number[]; format?: string; hidden?: boolean }[] = [
    { key: "missA", uses: [0, 1] },
    { key: "missB", uses: [0] },
    { key: "missC", uses: [2] },
    { key: "new0a", uses: [0] },
    { key: "new0b", uses: [0] },
    { key: "new0c", uses: [0] },
    { key: "new0d", uses: [0] },
    { key: "new1", uses: [1] },
    { key: "plain", uses: [] },
    { key: "hidden", uses: [0], hidden: true },
  ];

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    session.settings = { ...DEFAULT_CHAT_SETTINGS, stepByStep: true, studyLesson: true };
    const email = `study_${STAMP}@test.local`;
    const made = await admin.auth.admin.createUser({ email, password: `Pw-${STAMP}-study`, email_confirm: true });
    if (made.error) throw new Error(made.error.message);
    userId = made.data.user!.id;
    session.user = { id: userId, email };
    // NDA Mathematics: a subject with quick checks.
    const exam = await admin.from("exams").select("id").eq("name", "NDA").single();
    const subject = await admin.from("subjects").select("id").eq("exam_id", exam.data!.id).eq("name", "Mathematics").single();
    const org = await admin.from("questions").select("org_id").eq("visibility", "PUBLIC").order("created_at", { ascending: true }).limit(1).single();
    const seed = { error: exam.error ?? subject.error ?? org.error, data: { org_id: org.data!.org_id, exam_id: exam.data!.id, subject_id: subject.data!.id } };
    if (seed.error) throw new Error(seed.error.message);
    const ch = await admin.from("chapters").insert({ subject_id: seed.data.subject_id, name: `Study ${STAMP}` }).select("id").single();
    if (ch.error) throw new Error(ch.error.message);
    chapterId = ch.data.id as string;
    const checks = await admin.from("step_checks").insert(
      CHECKS.map((id, i) => ({
        id,
        chapter_id: chapterId,
        kind: "formula",
        concept: concept(i),
        concept_name: `Idea ${i}`,
        question: `Which is formula ${i}?`,
        options: [{ text: "right", why: null }, { text: "wrong", why: "It is not." }, { text: "worse", why: "It is not." }],
        right_option: 0,
      }))
    );
    if (checks.error) throw new Error(checks.error.message);
    for (const m of MADE) {
      const solution = `Solution ${m.key} ${STAMP}`;
      const row = await admin
        .from("questions")
        .insert({
          org_id: seed.data.org_id,
          created_by: userId,
          exam_id: seed.data.exam_id,
          subject_id: seed.data.subject_id,
          chapter_id: chapterId,
          text: `Study question ${m.key} ${STAMP}`,
          solution,
          difficulty: "EASY",
          visibility: m.hidden ? "PRIVATE" : "PUBLIC",
          content_hash: `study-${STAMP}-${m.key}`,
        })
        .select("id")
        .single();
      if (row.error) throw new Error(row.error.message);
      q[m.key] = row.data.id as string;
      const opts = await admin.from("options").insert(["A", "B", "C", "D"].map((label) => ({ question_id: q[m.key], label, text: `Option ${label}`, is_correct: label === "A" })));
      if (opts.error) throw new Error(opts.error.message);
      if (m.uses.length === 0) continue;
      const steps = [...m.uses.map((k) => ({ text: "Do this.", check: { use: CHECKS[k] } })), ...Array.from({ length: 3 }, () => ({ text: "Then this.", check: null }))];
      const s = await admin.from("question_steps").insert({ question_id: q[m.key], steps: { steps }, solution_hash: solutionHash(solution), checks: m.uses.length });
      if (s.error) throw new Error(s.error.message);
    }
  }, 60_000);

  afterAll(async () => {
    if (!admin) return;
    const ids = Object.values(q);
    if (userId) await admin.from("v_lessons").delete().eq("user_id", userId);
    if (ids.length) {
      await admin.from("step_check_answers").delete().in("question_id", ids);
      await admin.from("question_steps").delete().in("question_id", ids);
      await admin.from("options").delete().in("question_id", ids);
      await admin.from("questions").delete().in("id", ids);
    }
    await admin.from("step_checks").delete().in("id", CHECKS);
    if (chapterId) await admin.from("chapters").delete().eq("id", chapterId);
    if (userId) {
      await admin.from("rate_limits").delete().eq("bucket", `steps-answer:${userId}`);
      await admin.from("user_activity").delete().eq("user_id", userId);
      await admin.auth.admin.deleteUser(userId);
    }
  });

  const start = async (minutes: Minutes, now = new Date()): Promise<Lesson> => {
    const plan = (await loadBasicsPlan(admin, { userId, chapterId, waiting: [q.missA, q.missB, q.missC], now, skipToday: true }))!;
    return startLesson(admin, { userId, chapterId, minutes, plan, now });
  };
  const now = async () => {
    const { open, last } = await loadLessons(admin, userId, new Date());
    return lessonNow(admin, admin, userId, (open ?? last)!, new Date());
  };
  /** The answers come in a set order of their own, so the right one is read from the card. */
  const pick = async (l: Lesson, i: number, right: boolean) => {
    const c = l.checks[i];
    const card = (await now()).cards.get(c.checkId)!;
    const p = right ? card.right : (card.right + 1) % 3;
    const res = await POST(
      new NextRequest("http://localhost:3000/api/steps/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: c.questionId, step: c.step, pick: p, seconds: 4, surface: "study" }),
      })
    );
    expect(res.status).toBe(200);
  };
  const answer = async (id: string, correct: boolean, kind = correct ? "question_practiced" : "answer_wrong") => {
    const { error } = await admin.from("user_activity").insert({ user_id: userId, kind, ref_id: id, ref_kind: "question", metadata: { surface: "drill", chose: "A" } });
    if (error) throw new Error(error.message);
  };

  it("lists a chapter's questions: on the idea, then its topic, then the rest, and never a hidden one", async () => {
    const { data, error } = await admin.rpc("get_lesson_questions", { p_chapter: chapterId, p_concepts: [concept(1)], p_topics: [concept(1).split("/")[0]] });
    expect(error).toBeNull();
    const rank = new Map((data as { question_id: string; rank: number; idea: string | null }[]).map((r) => [r.question_id, r]));
    expect(rank.get(q.new1)).toMatchObject({ rank: 0, idea: concept(1) });
    expect(rank.get(q.new0a)).toMatchObject({ rank: 1, idea: null });
    expect(rank.get(q.plain)).toMatchObject({ rank: 2, idea: null });
    expect(rank.has(q.hidden)).toBe(false);
  });

  it("keeps lessons and their questions from the public and from students", async () => {
    const anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    expect((await anon.rpc("get_lesson_questions", { p_chapter: chapterId, p_concepts: [], p_topics: [] })).error).not.toBeNull();
    expect((await anon.from("v_lessons").select("id").limit(1)).error).not.toBeNull();
    const signed = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    await mustSignIn("study student", signed, { email: session.user!.email, password: `Pw-${STAMP}-study` });
    expect((await signed.from("v_lessons").select("id").limit(1)).error).not.toBeNull();
  }, SIGN_IN_TEST_TIMEOUT_MS);

  it("goes through a whole lesson from stored answers, and keeps a question for another day", async () => {
    const l = await start(20);
    expect(l.checks).toHaveLength(3);
    expect(l.checks[0].checkId).toBe(CHECKS[0]);
    expect((await now()).part).toEqual({ part: "check", at: 0 });

    // Idea 0 wrong, the rest right. A miss puts nothing on the Review list.
    await pick(l, 0, false);
    await pick(l, 1, true);
    expect((await now()).part).toEqual({ part: "check", at: 2 });
    await pick(l, 2, true);
    let s = await now();
    expect(s.part).toEqual({ part: "learn" });
    expect(s.lesson.ideas).toEqual([concept(0)]);
    const { data: missed } = await admin.from("user_activity").select("id").eq("user_id", userId).eq("kind", "v_not_understood");
    expect(missed).toEqual([]);

    // The set: new questions, those on the idea first, never the old mistake itself.
    const set = s.lesson.practice.map((p) => p.id);
    expect(set).toHaveLength(5);
    for (const k of ["new0a", "new0b", "new0c", "new0d"]) expect(set).toContain(q[k]);
    expect(set).not.toContain(s.lesson.fixId);
    expect(set).not.toContain(q.hidden);

    await markLearnt(admin, userId, s.lesson.id, new Date());
    s = await now();
    expect(s.part).toMatchObject({ part: "practise", done: 0, total: 5 });

    // One question hidden since: passed over.
    const gone = set[4];
    await admin.from("questions").update({ visibility: "PRIVATE" }).eq("id", gone);
    for (const id of set.slice(0, 4)) await answer(id, true);
    expect((await now()).part).toEqual({ part: "fix", id: s.lesson.fixId });
    await admin.from("questions").update({ visibility: "PUBLIC" }).eq("id", gone);
    await answer(gone, true);

    await answer(s.lesson.fixId!, true, "answer_correct");
    s = await now();
    expect(s.part).toEqual({ part: "end" });
    expect(s.lesson.finishedAt).not.toBeNull();
    // Every question on idea 0 was used, so there is none for tomorrow.
    expect(s.lesson.recallId).toBeNull();
    expect((await loadLessons(admin, userId, new Date())).open).toBeNull();
  });

  it("starting another lesson drops the one left open, and two taps start one", async () => {
    await admin.from("step_check_answers").delete().eq("user_id", userId);
    const first = await start(10);
    const second = await start(20);
    const { open } = await loadLessons(admin, userId, new Date());
    expect(open?.id).toBe(second.id);
    const old = await admin.from("v_lessons").select("dropped_at").eq("id", first.id).single();
    expect(old.data?.dropped_at).not.toBeNull();
    await Promise.all([start(20), start(20)]);
    const { count } = await admin.from("v_lessons").select("id", { count: "exact", head: true }).eq("user_id", userId).is("finished_at", null).is("dropped_at", null);
    expect(count).toBe(1);
  });

  it("goes straight to practice for a student who knows the basics", async () => {
    await admin.from("step_check_answers").delete().eq("user_id", userId);
    await pickQuestions(admin, admin, userId, await start(10), []);
    const s = await now();
    expect(s.part.part).toBe("practise");
    expect(s.lesson.ideas).toEqual([]);
  });

  it("treats a quick check that can no longer be asked as one to learn", async () => {
    await admin.from("step_check_answers").delete().eq("user_id", userId);
    const l = await start(10);
    const host = l.checks[0].questionId;
    const { data: was } = await admin.from("question_steps").select("solution_hash").eq("question_id", host).single();
    await admin.from("question_steps").update({ solution_hash: "0".repeat(64) }).eq("question_id", host);
    const s = await now();
    expect(s.answers.checks.get(l.checks[0].checkId)).toBeNull();
    expect(s.part).not.toEqual({ part: "check", at: 0 });
    await admin.from("question_steps").update({ solution_hash: was!.solution_hash }).eq("question_id", host);
  });

  it("Home shows the lesson left open, then tomorrow's question, then a new lesson", async () => {
    const due = [q.missA, q.missB, q.missC].map(
      (questionId) => ({ questionId, exam: "NDA", subject: "Mathematics", chapter: `Study ${STAMP}`, chapterId, place: "NDA Physics", lastWrongAt: new Date().toISOString() }) as unknown as DueQuestion
    );
    expect(await homeStudy(admin, userId, due, null, new Date())).toMatchObject({ kind: "carryOn", chapter: `Study ${STAMP}` });

    await admin.from("v_lessons").update({ dropped_at: new Date().toISOString() }).eq("user_id", userId).is("finished_at", null);
    const yesterday = new Date(Date.now() - 86_400_000).toISOString();
    await admin.from("v_lessons").update({ finished_at: yesterday, started_at: yesterday, recall_id: q.plain }).eq("user_id", userId).not("finished_at", "is", null);
    expect(await homeStudy(admin, userId, due, null, new Date())).toEqual({ kind: "recall", chapter: `Study ${STAMP}`, idea: "Idea 0" });

    await answer(q.plain, false);
    expect(await homeStudy(admin, userId, due, null, new Date())).toMatchObject({ kind: "offer", chapterId, waiting: 3 });
    expect(await homeStudy(admin, userId, due.slice(0, 2), null, new Date())).toBeNull();
    // The chapter has quick checks, but none is behind these mistakes: /study has no lesson, so Home offers none.
    const noSteps = due.map((d) => ({ ...d, questionId: randomUUID() }));
    expect(await homeStudy(admin, userId, noSteps, null, new Date())).toBeNull();
  });

  describe("the page", () => {
    const page = async (sp: Record<string, string> = {}) => {
      const html = renderToStaticMarkup((await StudyPage({ searchParams: Promise.resolve(sp) })) as ReactElement);
      return html.replace(/<!-- -->/g, "").replace(/&#x27;/g, "'");
    };
    const study = async (body: Record<string, unknown>) => {
      const res = await STUDY(new NextRequest("http://www.pyqvault.com/api/study", { method: "POST", headers: { "Content-Type": "application/json", host: "www.pyqvault.com" }, body: JSON.stringify(body) }));
      return res.status;
    };

    beforeAll(async () => {
      await admin.from("v_lessons").delete().eq("user_id", userId);
      await admin.from("step_check_answers").delete().eq("user_id", userId);
      await admin.from("user_activity").delete().eq("user_id", userId);
      for (const k of ["missA", "missB", "missC"]) await answer(q[k], false);
    });

    it("sends a student home while the switch is off, and a signed-out one to sign in", async () => {
      session.settings = { ...session.settings, studyLesson: false };
      await expect(page()).rejects.toThrow("REDIRECT /me");
      expect(await study({ action: "start", chapterId, minutes: 20 })).toBe(404);
      session.settings = { ...session.settings, studyLesson: true };
      const user = session.user;
      session.user = null;
      await expect(page()).rejects.toThrow("REDIRECT /login?next=%2Fstudy");
      expect(await study({ action: "start", chapterId, minutes: 20 })).toBe(401);
      session.user = user;
      expect(await study({ action: "start", chapterId: "x", minutes: 20 })).toBe(400);
    });

    // Every step is several reads of a far-off test database.
    it("shows the plan, then the quick questions, then the ideas missed", { timeout: 60_000 }, async () => {
      const plan = await page();
      expect(plan).toContain(`Study ${STAMP}`);
      expect(plan).toContain("You got 3 questions wrong here");
      expect(plan).toContain("3 quick questions");
      expect(plan).toContain("Let us start");

      expect(await study({ action: "start", chapterId, minutes: 20 })).toBe(200);
      const l = (await loadLessons(admin, userId, new Date())).open!;
      expect(await page()).toContain("Question 1 of 3");
      await pick(l, 0, false);
      expect(await page()).toContain("Question 2 of 3");
      await pick(l, 1, true);
      await pick(l, 2, true);

      const learn = await page();
      expect(learn).toContain("You missed one idea");
      expect(learn).toContain("Idea 0");
      expect(learn).toContain("Explain it another way");
      expect(await study({ action: "learnt", id: l.id })).toBe(200);
    });

    it("then the practice, the old mistake and what changed", { timeout: 60_000 }, async () => {
      const l = (await loadLessons(admin, userId, new Date())).open!;
      expect(await page()).toContain("Question 1");
      const set = (await now()).lesson.practice.map((p) => p.id);
      for (const id of set) await answer(id, true);
      const fix = await page();
      expect(fix).toContain("Last one. You got this question wrong before.");
      await answer(l.fixId!, true, "answer_correct");
      await expect(page()).rejects.toThrow("REDIRECT /study?done=1");
      const end = await page({ done: "1" });
      expect(end).toContain("You can now do questions on this: Idea 0.");
      expect(end).toContain("2 of 3 right");
      expect(end).toContain("5 of 5 right");
      expect(end).toContain("Fixed");
      // No question on it is left for tomorrow, so none is promised.
      expect(end).not.toContain("Tomorrow I will ask");
    });

    it("asks the later day's question, once", async () => {
      const yesterday = new Date(Date.now() - 86_400_000).toISOString();
      await admin.from("user_activity").delete().eq("user_id", userId).eq("ref_id", q.plain);
      await admin.from("v_lessons").update({ finished_at: yesterday, recall_id: q.plain }).eq("user_id", userId);
      const html = await page({ recall: "1" });
      expect(html).toContain("From our last lesson: Idea 0.");
      expect(html).toContain("Study question plain");
      await answer(q.plain, true);
      await expect(page({ recall: "1" })).rejects.toThrow("REDIRECT /study");
    });

    it("with no lesson to give, sends the student somewhere they can go", { timeout: 60_000 }, async () => {
      await admin.from("user_activity").delete().eq("user_id", userId);
      const saved = await admin.from("student_profiles").upsert({ user_id: userId, target_exams: ["mh-hsc-12"] }, { onConflict: "user_id" });
      expect(saved.error).toBeNull();
      const covered = await page();
      expect(covered).toContain('href="/questions/mh-hsc-12"');
      expect(covered).not.toContain('href="/review"');
      await admin.from("student_profiles").update({ target_exams: ["mp-12"] }).eq("user_id", userId);
      expect(await page()).toContain("I do not have lessons for");
      const { data } = await admin.from("user_activity").select("metadata").eq("user_id", userId).eq("metadata->>action", "none");
      expect(data).toEqual([{ metadata: expect.objectContaining({ why: "no_mistakes" }) }]);
    });
  });
});
