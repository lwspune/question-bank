/**
 * `diagnose_runs` (migration 0351; sources widened by 0352): one "Find what's missing" run
 * after a wrong answer.
 *
 * Load-bearing properties:
 *  - a student reads their own runs and no one else's; anon reads nothing;
 *  - only the server writes (the routes use the service role): a signed-in student can
 *    insert, update or delete nothing, so a browser cannot fake a verdict;
 *  - the row's rules hold in the database: a known source (mock, drill, bank, board), at most 3 answered probes, a
 *    verdict exactly when finished, no question pending once finished, and one open run per
 *    student and question (a finished one may be followed by another).
 *
 * Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { SEED_CONTENT_HASH_PREFIX } from "./helpers/testdb";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const PASSWORD = "diagnose-runs-test-1234";
const RUN = testRunId();
const CHAPTER = `learn-test-${RUN}-diag`;

function payload() {
  const options = (["A", "B", "C", "D"] as const).map((key) => ({
    key,
    text: `option ${key}`,
    is_correct: key === "A",
    misconception: key === "A" ? null : "C01-M1",
    value: key,
  }));
  return {
    slug: CHAPTER,
    title: "Diagnose runs test chapter",
    concepts: [
      {
        code: "C01",
        slug: "concept-c01",
        title: "Concept C01",
        one_liner: "What C01 is",
        grp: "g",
        tier: "core",
        ext: [],
        sources: [],
        prereqs: [],
        status: "draft",
        body: null,
        misconceptions: [{ code: "C01-M1", mistake: "m", remediation: "r", fallback: { kind: "none" } }],
        items: [
          {
            code: "C01-Q1",
            stem: "Stem",
            source: { kind: "authored" },
            verify: { kind: "value", inputs: {} },
            verified: true,
            solution: { steps: ["First step.", "Second step."] },
            figure: null,
            options,
          },
        ],
        translations: [],
      },
    ],
  };
}

describe.skipIf(!HAS_ENV)("diagnose_runs (0351)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let alice: SupabaseClient;
  let bob: SupabaseClient;
  let aliceId = "";
  let bobId = "";
  let questionId = "";
  let otherQuestionId = "";
  let itemId = "";

  const open = (over: Record<string, unknown> = {}) => ({
    user_id: aliceId,
    question_id: questionId,
    source: "mock",
    direct_skills: ["ch/C01"],
    history: [],
    probes: [],
    pending_item: itemId,
    pending_skill: "ch/C01",
    ...over,
  });

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, anonKey, { auth: { persistSession: false } });
    alice = createClient(url, anonKey, { auth: { persistSession: false } });
    bob = createClient(url, anonKey, { auth: { persistSession: false } });

    const aEmail = `diag-alice-${RUN}@test.local`;
    const bEmail = `diag-bob-${RUN}@test.local`;
    const [{ data: a, error: ae }, { data: b, error: be }] = await Promise.all([
      admin.auth.admin.createUser({ email: aEmail, password: PASSWORD, email_confirm: true }),
      admin.auth.admin.createUser({ email: bEmail, password: PASSWORD, email_confirm: true }),
    ]);
    if (ae || be) throw ae ?? be;
    aliceId = a.user!.id;
    bobId = b.user!.id;
    await mustSignIn(aEmail, alice, { email: aEmail, password: PASSWORD });
    await mustSignIn(bEmail, bob, { email: bEmail, password: PASSWORD });

    const { data: qs, error: qe } = await admin
      .from("questions")
      .select("id")
      .like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`)
      .order("id")
      .limit(2);
    if (qe) throw qe;
    if (!qs || qs.length < 2) throw new Error("the test database needs 2 questions (npm run testdb:seed)");
    questionId = qs[0].id;
    otherQuestionId = qs[1].id;

    const { error: se } = await admin.rpc("learn_seed_chapter", { p: payload() });
    if (se) throw new Error(`seed: ${se.message}`);
    const { data: it, error: ie } = await admin
      .from("learn_items")
      .select("id, learn_concepts!inner(learn_chapters!inner(slug))")
      .eq("learn_concepts.learn_chapters.slug", CHAPTER)
      .single();
    if (ie) throw ie;
    itemId = it.id;
  });

  afterAll(async () => {
    // Users first: their runs cascade, which frees the Learn item to delete.
    if (aliceId) await admin.auth.admin.deleteUser(aliceId);
    if (bobId) await admin.auth.admin.deleteUser(bobId);
    await admin.from("learn_chapters").delete().eq("slug", CHAPTER);
  });

  it("lets a student read their own runs only; anon reads nothing", async () => {
    const { data: run, error } = await admin.from("diagnose_runs").insert(open()).select("id").single();
    expect(error).toBeNull();

    const mine = await alice.from("diagnose_runs").select("id").eq("id", run!.id);
    expect(mine.data).toHaveLength(1);
    const theirs = await bob.from("diagnose_runs").select("id").eq("id", run!.id);
    expect(theirs.data).toHaveLength(0);
    const nobody = await anon.from("diagnose_runs").select("id").eq("id", run!.id);
    expect(nobody.data ?? []).toHaveLength(0);

    await admin.from("diagnose_runs").delete().eq("id", run!.id);
  });

  it("lets only the server write", async () => {
    const ins = await alice.from("diagnose_runs").insert(open({ question_id: otherQuestionId }));
    expect(ins.error).not.toBeNull();

    const { data: run } = await admin.from("diagnose_runs").insert(open()).select("id").single();
    const upd = await alice
      .from("diagnose_runs")
      .update({ verdict: { kind: "basics-ok" }, finished_at: new Date().toISOString(), pending_item: null, pending_skill: null })
      .eq("id", run!.id)
      .select("id");
    expect(upd.error !== null || (upd.data ?? []).length === 0).toBe(true);
    const del = await alice.from("diagnose_runs").delete().eq("id", run!.id).select("id");
    expect(del.error !== null || (del.data ?? []).length === 0).toBe(true);

    const { data: still } = await admin.from("diagnose_runs").select("verdict").eq("id", run!.id).single();
    expect(still!.verdict).toBeNull();
    await admin.from("diagnose_runs").delete().eq("id", run!.id);
  });

  it("keeps the row's rules in the database", async () => {
    const bad = async (row: Record<string, unknown>) => (await admin.from("diagnose_runs").insert(row)).error;

    expect(await bad(open({ source: "browse" }))).not.toBeNull();
    expect(await bad(open({ direct_skills: [] }))).not.toBeNull();
    const probe = { skill: "ch/C01", itemId, correct: false };
    expect(await bad(open({ probes: [probe, probe, probe, probe] }))).not.toBeNull();
    expect(await bad(open({ probes: {} }))).not.toBeNull();
    // A verdict exactly when finished, and nothing pending once finished.
    expect(await bad(open({ verdict: { kind: "basics-ok" } }))).not.toBeNull();
    expect(await bad(open({ finished_at: new Date().toISOString(), pending_item: null, pending_skill: null }))).not.toBeNull();
    expect(
      await bad(open({ verdict: { kind: "basics-ok" }, finished_at: new Date().toISOString() })),
    ).not.toBeNull();
    // An open run asks something.
    expect(await bad(open({ pending_item: null, pending_skill: null }))).not.toBeNull();
  });

  it("accepts a run started from the question bank or /board (0352)", async () => {
    for (const source of ["bank", "board"]) {
      const { data, error } = await admin.from("diagnose_runs").insert(open({ source })).select("id").single();
      expect(error).toBeNull();
      await admin.from("diagnose_runs").delete().eq("id", data!.id);
    }
  });

  it("allows one open run per student and question", async () => {
    const first = await admin.from("diagnose_runs").insert(open()).select("id").single();
    expect(first.error).toBeNull();
    const second = await admin.from("diagnose_runs").insert(open());
    expect(second.error).not.toBeNull();

    // Once the first is finished, another may start.
    const fin = await admin
      .from("diagnose_runs")
      .update({ verdict: { kind: "basics-ok" }, finished_at: new Date().toISOString(), pending_item: null, pending_skill: null })
      .eq("id", first.data!.id);
    expect(fin.error).toBeNull();
    const third = await admin.from("diagnose_runs").insert(open()).select("id").single();
    expect(third.error).toBeNull();

    await admin.from("diagnose_runs").delete().in("id", [first.data!.id, third.data!.id]);
  });
});
