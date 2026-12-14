/**
 * The "Find what's missing" service (src/lib/diagnose/service.ts) end to end on the test
 * database, over a small pilot of its own: a Learn chain C01 <- C02 <- C03 and one bank
 * question tagged with a concept that needs C03 (and a second pilot over the same chain, to
 * pin how the service picks among several).
 *
 * Load-bearing properties:
 *  - only a question whose concept the pilot maps can start a run;
 *  - with several pilots, a question starts and is answered under the pilot that maps it
 *    (each subject is a pilot; a concept slug belongs to one subject);
 *  - a probe reaches the browser without its key;
 *  - three misses down the chain end in "missing C01", two levels down, linked to its lesson;
 *    each answer comes back graded (the key, the solution) at that point and not before;
 *  - a second tap resumes the open run, a finished run is shown again rather than restarted,
 *    and a double submit grades nothing twice;
 *  - one student cannot answer another's run;
 *  - earlier Learn answers count: four right answers on C03 send the first probe below it;
 *  - earlier answers in the bank count too, but only on this subject's mapped MCQs, never on the
 *    question being checked, and never an answer with no right/wrong recorded;
 *  - opening the lesson is stamped once;
 *  - each short question is stored with the option picked and when, and a later run reads
 *    an earlier run's short questions as evidence.
 *
 * Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { skillId } from "@/lib/diagnose/graph";
import type { PilotConfig } from "@/lib/diagnose/pilot";
import { answerRun, diagnosableAmong, markLessonOpened, startRun, type RunView } from "@/lib/diagnose/service";
import { seedExamId, SECOND_SEED_EXAM } from "./helpers/seedExam";
import { testRunId } from "./helpers/runId";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN = testRunId();
const LEARN = `learn-test-${RUN}-dsvc`;
const BANK_CHAPTER = `Diagnose test ${RUN}`;
const MAPPED = `diag-${RUN}-c03`;
const MAPPED_ELSEWHERE = `diag-${RUN}-c02`;

const C01 = skillId(LEARN, "C01");
const C02 = skillId(LEARN, "C02");
const C03 = skillId(LEARN, "C03");

function concept(code: string, prereqs: string[]) {
  const items = [1, 2, 3].map((n) => ({
    code: `${code}-Q${n}`,
    stem: `Stem ${code} ${n}`,
    source: { kind: "authored" },
    verify: { kind: "value", inputs: {} },
    verified: true,
    solution: { steps: ["First step.", "Second step."] },
    figure: null,
    options: (["A", "B", "C", "D"] as const).map((key) => ({
      key,
      text: `${code} ${n} option ${key}`,
      is_correct: key === "A",
      misconception: key === "A" ? null : `${code}-M1`,
      value: key,
    })),
  }));
  return {
    code,
    slug: `concept-${code.toLowerCase()}`,
    title: `Concept ${code}`,
    one_liner: `What ${code} is`,
    grp: "g",
    tier: "core",
    ext: [],
    sources: [],
    prereqs,
    status: "approved",
    body: { hook: { prompt: "p", reveal: "r" }, explanation: { intuition: "i", formal: "f", worked: { prompt: "w", steps: ["s"], answer: "a" }, visualSpec: "" } },
    misconceptions: [{ code: `${code}-M1`, mistake: "m", remediation: `Remediation ${code}`, fallback: { kind: "none" } }],
    items,
    translations: [],
  };
}

describe.skipIf(!HAS_ENV)("Find what's missing: the service", () => {
  let admin: SupabaseClient;
  let cfg: PilotConfig;
  let cfg2: PilotConfig;
  const users: Record<"alice" | "bob" | "carol" | "dave" | "erin" | "frank", string> = { alice: "", bob: "", carol: "", dave: "", erin: "", frank: "" };
  let orgId = "";
  let chapterId = "";
  let mappedQ = "";
  let unmappedQ = "";
  let mappedQ2 = "";
  let elsewhereQ = "";
  const itemsOf = new Map<string, string[]>(); // concept code -> item ids

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

    for (const name of Object.keys(users) as (keyof typeof users)[]) {
      const { data, error } = await admin.auth.admin.createUser({ email: `diag-${name}-${RUN}@test.local`, password: `pw-${RUN}-x1`, email_confirm: true });
      if (error) throw error;
      users[name] = data.user!.id;
    }

    const { error: se } = await admin.rpc("learn_seed_chapter", {
      p: { slug: LEARN, title: "Diagnose service test", concepts: [concept("C01", []), concept("C02", ["C01"]), concept("C03", ["C02"])] },
    });
    if (se) throw new Error(`seed: ${se.message}`);
    const { data: its, error: ie } = await admin
      .from("learn_items")
      .select("id, code, learn_concepts!inner(learn_chapters!inner(slug))")
      .eq("learn_concepts.learn_chapters.slug", LEARN)
      .order("code");
    if (ie) throw ie;
    for (const r of its as { id: string; code: string }[]) {
      const c = r.code.split("-")[0];
      itemsOf.set(c, [...(itemsOf.get(c) ?? []), r.id]);
    }

    const examId = await seedExamId(admin, SECOND_SEED_EXAM);
    const { data: sub, error: sbe } = await admin.from("subjects").select("id, name").eq("exam_id", examId).limit(1).single();
    if (sbe) throw sbe;
    const { data: org, error: oe } = await admin.from("organizations").insert({ name: `diag-test-${RUN}` }).select("id").single();
    if (oe) throw oe;
    orgId = org.id;
    const { data: ch, error: che } = await admin.from("chapters").insert({ subject_id: sub.id, name: BANK_CHAPTER }).select("id").single();
    if (che) throw che;
    chapterId = ch.id;

    const question = (n: number) => ({
      org_id: orgId,
      exam_id: examId,
      subject_id: sub.id,
      chapter_id: chapterId,
      text: `Diagnose test question ${n} ${RUN}`,
      difficulty: "EASY",
      content_hash: `diag-${RUN}-${n}`,
      created_by: users.alice,
      visibility: "PUBLIC",
    });
    const { data: qs, error: qe } = await admin.from("questions").insert([question(1), question(2), question(3), question(4)]).select("id, text");
    if (qe) throw qe;
    const idOf = (n: number) => (qs as { id: string; text: string }[]).find((q) => q.text.startsWith(`Diagnose test question ${n} `))!.id;
    mappedQ = idOf(1);
    unmappedQ = idOf(2);
    mappedQ2 = idOf(3);
    elsewhereQ = idOf(4);
    const { error: te } = await admin.from("question_concept_tags").insert([
      { question_id: mappedQ, subtopic_slug: `diag-${RUN}`, concept_slug: MAPPED, tagged_by: users.alice },
      { question_id: unmappedQ, subtopic_slug: `diag-${RUN}`, concept_slug: `diag-${RUN}-other`, tagged_by: users.alice },
      { question_id: mappedQ2, subtopic_slug: `diag-${RUN}`, concept_slug: MAPPED, tagged_by: users.alice },
      { question_id: elsewhereQ, subtopic_slug: `diag-${RUN}`, concept_slug: MAPPED_ELSEWHERE, tagged_by: users.alice },
    ]);
    if (te) throw te;

    cfg = {
      learnChapters: [LEARN],
      bank: { exam: SECOND_SEED_EXAM, subject: sub.name, chapters: [BANK_CHAPTER] },
      skillsOf: (slug) => (slug === MAPPED ? [C03] : null),
      fallbackCross: () => [],
      courses: ["no-such-course"],
    };
    cfg2 = { ...cfg, skillsOf: (slug) => (slug === MAPPED_ELSEWHERE ? [C02] : null) };
  });

  afterAll(async () => {
    // Users first: their runs and Learn answers cascade, which frees the Learn items.
    for (const id of Object.values(users)) if (id) await admin.auth.admin.deleteUser(id);
    const qids = [mappedQ, unmappedQ, mappedQ2, elsewhereQ].filter(Boolean);
    if (qids.length) await admin.from("questions").delete().in("id", qids);
    if (chapterId) await admin.from("chapters").delete().eq("id", chapterId);
    if (orgId) await admin.from("organizations").delete().eq("id", orgId);
    await admin.from("learn_chapters").delete().eq("slug", LEARN);
  });

  const skillOfItem = (itemId: string) => [...itemsOf].find(([, ids]) => ids.includes(itemId))?.[0];

  it("starts only from a question the pilot maps", async () => {
    expect(await diagnosableAmong(admin, [mappedQ, unmappedQ], [cfg])).toEqual([mappedQ]);
    expect(await startRun(admin, users.alice, unmappedQ, "mock", [cfg])).toEqual({ kind: "not-eligible" });
  });

  it("starts and answers under the pilot that maps the question, among several", async () => {
    const both = [cfg, cfg2];
    expect(await diagnosableAmong(admin, [mappedQ, elsewhereQ, unmappedQ], both)).toEqual([mappedQ, elsewhereQ]);
    expect(await startRun(admin, users.erin, unmappedQ, "bank", both)).toEqual({ kind: "not-eligible" });
    const started = await startRun(admin, users.erin, elsewhereQ, "bank", both);
    if (started.kind !== "ok") throw new Error("not started");
    expect(skillOfItem(started.view.probe!.item.id)).toBe("C02");
    const out = await answerRun(admin, users.erin, started.view.runId, "B", both);
    expect(out).toMatchObject({ kind: "ok", answer: { correct: false, correctKey: "A" } });
    const { data: row } = await admin.from("diagnose_runs").select("source, direct_skills").eq("id", started.view.runId).single();
    expect(row).toEqual({ source: "bank", direct_skills: [C02] });
  });

  it("walks the chain down to C01 and names it", async () => {
    const started = await startRun(admin, users.alice, mappedQ, "mock", [cfg]);
    if (started.kind !== "ok") throw new Error("not started");
    let view: RunView = started.view;
    expect(view.probe?.n).toBe(1);
    expect(skillOfItem(view.probe!.item.id)).toBe("C03");
    // The probe carries no key.
    expect(JSON.stringify(view)).not.toMatch(/is_correct|correctKey|correct_key/);

    // A second tap resumes the same run on the same question.
    const again = await startRun(admin, users.alice, mappedQ, "mock", [cfg]);
    expect(again.kind === "ok" && again.view.runId).toBe(view.runId);
    expect(again.kind === "ok" && again.view.probe?.item.id).toBe(view.probe!.item.id);

    const asked: string[] = [];
    for (let i = 0; i < 3; i++) {
      asked.push(skillOfItem(view.probe!.item.id)!);
      const out = await answerRun(admin, users.alice, view.runId, "B", [cfg]);
      if (out.kind !== "ok") throw new Error("not answered");
      expect(out.answer).toMatchObject({ correct: false, correctKey: "A" });
      expect(out.answer!.solution.steps).toHaveLength(2);
      view = out.view;
      if (view.verdict) break;
    }
    expect(asked).toEqual(["C03", "C02", "C01"]);
    expect(view.verdict).toEqual({
      kind: "missing",
      title: "Concept C01",
      lessonHref: `/learn/lesson/${LEARN}/concept-c01`,
      lesson: { chapter: LEARN, concept: "concept-c01", course: null },
      level: null,
      misses: 1,
      below: true,
      trail: [
        { title: "Concept C03", level: null, status: "needs-a-look", root: false },
        { title: "Concept C02", level: null, status: "needs-a-look", root: false },
        { title: "Concept C01", level: null, status: "needs-a-look", root: true },
      ],
    });

    // A double submit grades nothing; a new tap shows the same verdict.
    const late = await answerRun(admin, users.alice, view.runId, "A", [cfg]);
    expect(late).toMatchObject({ kind: "ok", answer: null, view: { runId: view.runId, verdict: { kind: "missing" } } });
    const reopened = await startRun(admin, users.alice, mappedQ, "mock", [cfg]);
    expect(reopened).toMatchObject({ kind: "ok", view: { runId: view.runId, verdict: { kind: "missing" } } });

    const { data: row } = await admin.from("diagnose_runs").select("probes, verdict, finished_at").eq("id", view.runId).single();
    expect(row!.probes).toHaveLength(3);
    expect(row!.verdict).toMatchObject({ kind: "missing", skill: C01, depth: 2 });

    // Another student cannot answer it.
    expect(await answerRun(admin, users.bob, view.runId, "A", [cfg])).toEqual({ kind: "not-found" });

    await markLessonOpened(admin, users.alice, view.runId);
    const { data: o1 } = await admin.from("diagnose_runs").select("lesson_opened_at").eq("id", view.runId).single();
    expect(o1!.lesson_opened_at).not.toBeNull();
    await markLessonOpened(admin, users.alice, view.runId);
    const { data: o2 } = await admin.from("diagnose_runs").select("lesson_opened_at").eq("id", view.runId).single();
    expect(o2!.lesson_opened_at).toBe(o1!.lesson_opened_at);
  });

  it("says basics look fine when every probe is right", async () => {
    const started = await startRun(admin, users.bob, mappedQ, "drill", [cfg]);
    if (started.kind !== "ok") throw new Error("not started");
    let view = started.view;
    for (let i = 0; i < 3 && view.probe; i++) {
      const out = await answerRun(admin, users.bob, view.runId, "A", [cfg]);
      if (out.kind !== "ok") throw new Error("not answered");
      expect(out.answer?.correct).toBe(true);
      view = out.view;
    }
    expect(view.verdict).toEqual({ kind: "basics-ok" });
  });

  it("stores the option and time of each short question, and remembers earlier runs", async () => {
    const first = await startRun(admin, users.dave, mappedQ, "mock", [cfg]);
    if (first.kind !== "ok") throw new Error("not started");
    let view = first.view;
    for (let i = 0; i < 3 && view.probe; i++) {
      const out = await answerRun(admin, users.dave, view.runId, "A", [cfg]);
      if (out.kind !== "ok") throw new Error("not answered");
      view = out.view;
    }
    const { data: r1, error: e1 } = await admin.from("diagnose_runs").select("probes").eq("id", view.runId).single();
    if (e1) throw e1;
    const probes = r1.probes as { skill: string; correct: boolean; key?: string; at?: string }[];
    expect(probes.length).toBeGreaterThan(0);
    for (const p of probes) {
      expect(p.key).toBe("A");
      expect(Number.isNaN(Date.parse(p.at ?? ""))).toBe(false);
    }

    const second = await startRun(admin, users.dave, mappedQ2, "drill", [cfg]);
    if (second.kind !== "ok") throw new Error("not started");
    expect(second.view.runId).not.toBe(view.runId);
    const { data: r2, error: e2 } = await admin.from("diagnose_runs").select("history").eq("id", second.view.runId).single();
    if (e2) throw e2;
    expect(r2.history).toEqual(probes.map((p) => ({ skills: [p.skill], correct: true, options: 4 })));
  });

  it("counts earlier answers in the bank on this subject's mapped questions only", async () => {
    const at = (minAgo: number) => new Date(Date.now() - minAgo * 60_000).toISOString();
    const practiced = (questionId: string, metadata: Record<string, unknown>, minAgo: number) => ({
      user_id: users.frank,
      kind: "question_practiced",
      ref_id: questionId,
      ref_kind: "question",
      metadata,
      created_at: at(minAgo),
    });
    const { error } = await admin.from("user_activity").insert([
      practiced(mappedQ2, { correct: true }, 40),
      practiced(mappedQ2, { correct: true }, 30),
      practiced(mappedQ2, { correct: true }, 20),
      practiced(mappedQ2, { correct: true }, 10),
      practiced(mappedQ2, {}, 5), // no right/wrong recorded
      practiced(mappedQ, { correct: false }, 4), // the question being checked
      practiced(unmappedQ, { correct: false }, 3), // a concept the map does not name
      practiced(elsewhereQ, { correct: false }, 2), // mapped by another subject only
    ]);
    if (error) throw new Error(error.message);
    const started = await startRun(admin, users.frank, mappedQ, "bank", [cfg]);
    if (started.kind !== "ok") throw new Error("not started");
    const { data: row, error: re } = await admin.from("diagnose_runs").select("history").eq("id", started.view.runId).single();
    if (re) throw re;
    expect(row.history).toEqual([1, 2, 3, 4].map(() => ({ skills: [C03], correct: true, options: 4 })));
    expect(skillOfItem(started.view.probe!.item.id)).toBe("C02");
  });

  it("counts earlier Learn answers", async () => {
    const c03 = itemsOf.get("C03")!;
    const rows = [0, 1, 2, 0].map((i) => ({ user_id: users.carol, item_id: c03[i], option_key: "A", correct: true }));
    const { error } = await admin.from("learn_attempts").insert(rows);
    if (error) throw error;
    const started = await startRun(admin, users.carol, mappedQ, "mock", [cfg]);
    if (started.kind !== "ok") throw new Error("not started");
    expect(skillOfItem(started.view.probe!.item.id)).toBe("C02");
  });
});
