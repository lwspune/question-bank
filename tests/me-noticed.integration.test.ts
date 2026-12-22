/**
 * "What V noticed about you" (migration 0367), against the TEST Supabase
 * project: the working kept beside a slip, public.v_my_slips (the caller's
 * slips with fixed_at, by v_live_slip's own rule), RLS, and the whole read
 * chain loadNoticed runs on Home.
 *
 * The point of checking v_my_slips beside v_live_slip: the card says Fixed
 * exactly when V's reminder stops, so the two must agree on every row the
 * app really writes (a practice reveal's metadata.correct, a submitted mock).
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { readLiveSlip, saveSlip, WORKING_MAX } from "@/lib/chat/slipServer";
import { loadNoticed, readMySlips } from "@/lib/me/noticedServer";
import type { DrillEvent } from "@/lib/drill/select";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const STAMP = testRunId();
const DAY = 24 * 60 * 60 * 1000;
const ago = (days: number) => new Date(Date.now() - days * DAY).toISOString();

type Q = { id: string; subtopic_id: string; chapter_id: string; exam_id: string; options: { label: string; is_correct: boolean }[] };

describe.skipIf(!HAS_ENV)("What V noticed: the reads", () => {
  let admin: SupabaseClient;
  const users: string[] = [];
  const clients: Record<string, SupabaseClient> = {};
  const ids: Record<string, string> = {};
  let topic: Q[] = [];
  let other: Q | null = null;
  let chapterTwo: Q[] = [];
  let mockId = "";

  async function student(tag: string): Promise<void> {
    const email = `noticed_${tag}_${STAMP}@test.local`;
    const password = `Pw-${STAMP}-${tag}`;
    const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
    if (created.error) throw new Error(created.error.message);
    ids[tag] = created.data.user!.id;
    users.push(ids[tag]);
    const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    await mustSignIn(`noticed ${tag}`, client, { email, password });
    clients[tag] = client;
  }

  const keyOf = (q: Q) => q.options.find((o) => o.is_correct)!.label;

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const { data, error } = await admin
      .from("questions")
      .select("id, subtopic_id, chapter_id, exam_id, options(label, is_correct)")
      .eq("visibility", "PUBLIC")
      .eq("question_format", "mcq")
      .not("subtopic_id", "is", null)
      .not("chapter_id", "is", null)
      .order("created_at", { ascending: true })
      .limit(800);
    if (error) throw new Error(error.message);
    const rows = (data as Q[]).filter((r) => r.options.some((o) => o.is_correct));
    const bySubtopic = new Map<string, Q[]>();
    for (const r of rows) bySubtopic.set(r.subtopic_id, [...(bySubtopic.get(r.subtopic_id) ?? []), r]);
    const big = [...bySubtopic.values()].find((g) => g.length >= 3);
    if (!big) throw new Error("test DB needs a topic with 3 MCQs");
    topic = big;
    other = rows.find((r) => r.subtopic_id !== big[0].subtopic_id) ?? null;
    // Two questions in one chapter, outside the slip's topic, for Getting better.
    const byChapter = new Map<string, Q[]>();
    for (const r of rows) if (r.subtopic_id !== big[0].subtopic_id) byChapter.set(r.chapter_id, [...(byChapter.get(r.chapter_id) ?? []), r]);
    chapterTwo = [...byChapter.values()].find((g) => g.length >= 2)?.slice(0, 2) ?? [];
    if (!other || chapterTwo.length < 2) throw new Error("test DB needs another topic and a chapter with 2 MCQs");

    for (const tag of ["me", "peer", "mocker", "saver"]) await student(tag);

    mockId = crypto.randomUUID();
    const mock = await admin.from("mock_tests").insert({
      id: mockId,
      slug: `noticed-test-${STAMP}`,
      exam_id: topic[0].exam_id,
      paper_code: "test",
      pyq_year: 2026,
      title: "noticed test",
      duration_secs: 600,
      marking: { correct: 1, wrong: 0 },
      total_questions: 1,
      total_marks: 1,
      status: "draft",
    });
    if (mock.error) throw new Error(mock.error.message);
  });

  afterAll(async () => {
    for (const id of users) {
      await admin.from("v_slips").delete().eq("user_id", id);
      await admin.from("user_activity").delete().eq("user_id", id);
      await admin.from("mock_attempts").delete().eq("user_id", id);
      await admin.auth.admin.deleteUser(id);
    }
    if (mockId) await admin.from("mock_tests").delete().eq("id", mockId);
  });

  it("saveSlip keeps the working beside the slip, trimmed and capped", async () => {
    expect(await saveSlip(admin, { userId: ids.saver, questionId: topic[0].id, slip: "you added the speeds", working: `  ${"w".repeat(WORKING_MAX + 40)}  ` })).toBe(true);
    const { data } = await admin.from("v_slips").select("working").eq("user_id", ids.saver).single();
    expect((data as { working: string }).working).toBe("w".repeat(WORKING_MAX));
    expect(await saveSlip(admin, { userId: ids.saver, questionId: topic[0].id, slip: "you halved the angle", working: "   " })).toBe(true);
    const again = await admin.from("v_slips").select("working").eq("user_id", ids.saver).single();
    expect((again.data as { working: string | null }).working).toBeNull();
  });

  it("v_my_slips returns the caller's own slips with their place, text and working, and nobody else's", async () => {
    const ins = await admin
      .from("v_slips")
      .insert({ user_id: ids.me, subtopic_id: topic[0].subtopic_id, question_id: topic[0].id, slip: "you used sin where cos goes", working: "T sin θ = mg", created_at: ago(2) });
    expect(ins.error).toBeNull();
    const mine = await readMySlips(clients.me);
    expect(mine).toHaveLength(1);
    expect(mine[0]).toMatchObject({ questionId: topic[0].id, slip: "you used sin where cos goes", working: "T sin θ = mg", fixedAt: null });
    expect(mine[0].subtopic.length).toBeGreaterThan(0);
    expect(mine[0].chapter).not.toBeNull();
    expect(mine[0].subject).not.toBeNull();
    expect(mine[0].exam).not.toBeNull();
    expect(mine[0].questionText).not.toBeNull();
    expect(await readMySlips(clients.peer)).toEqual([]);
  });

  it("a visitor cannot call v_my_slips", async () => {
    const anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const { error } = await anon.rpc("v_my_slips");
    expect(error).not.toBeNull();
  });

  it("agrees with V's reminder: no fix after a wrong answer or a right one from before the slip; Fixed after a right one since", async () => {
    const rows = [
      { user_id: ids.me, kind: "question_practiced", ref_id: topic[1].id, ref_kind: "question", metadata: { surface: "bank", chose: "A", correct: false }, created_at: ago(1) },
      { user_id: ids.me, kind: "question_practiced", ref_id: topic[2].id, ref_kind: "question", metadata: { surface: "bank", chose: "A", correct: true }, created_at: ago(3) },
    ];
    expect((await admin.from("user_activity").insert(rows)).error).toBeNull();
    expect((await readMySlips(clients.me))[0].fixedAt).toBeNull();
    expect(await readLiveSlip(clients.me, topic[1].id)).not.toBeNull();

    const right = await admin
      .from("user_activity")
      .insert({ user_id: ids.me, kind: "question_practiced", ref_id: topic[2].id, ref_kind: "question", metadata: { surface: "v", chose: "B", correct: true } })
      .select("created_at")
      .single();
    expect(right.error).toBeNull();
    const [after] = await readMySlips(clients.me);
    expect(after.fixedAt).toBe(new Date((right.data as { created_at: string }).created_at).toISOString());
    expect(await readLiveSlip(clients.me, topic[1].id)).toBeNull();
  });

  it("a right answer in a submitted mock fixes it at the submit time; an unsubmitted one does not", async () => {
    await admin.from("v_slips").insert({ user_id: ids.mocker, subtopic_id: topic[0].subtopic_id, question_id: topic[0].id, slip: "you dropped the sign", created_at: ago(1) });
    const attempt = await admin
      .from("mock_attempts")
      .insert({ mock_id: mockId, user_id: ids.mocker, expires_at: new Date(Date.now() + DAY).toISOString(), status: "in_progress" })
      .select("id")
      .single();
    if (attempt.error) throw new Error(attempt.error.message);
    expect((await admin.from("attempt_answers").insert({ attempt_id: attempt.data.id, question_id: topic[2].id, selected_label: keyOf(topic[2]) })).error).toBeNull();
    expect((await readMySlips(clients.mocker))[0].fixedAt).toBeNull();
    const submittedAt = new Date().toISOString();
    await admin.from("mock_attempts").update({ status: "submitted", submitted_at: submittedAt }).eq("id", attempt.data.id);
    expect((await readMySlips(clients.mocker))[0].fixedAt).toBe(submittedAt);
    expect(await readLiveSlip(clients.mocker, topic[1].id)).toBeNull();
  });

  it("leaves out slips older than 37 days", async () => {
    await admin.from("v_slips").insert({ user_id: ids.peer, subtopic_id: other!.subtopic_id, question_id: other!.id, slip: "you used the old formula", created_at: ago(38) });
    expect(await readMySlips(clients.peer)).toEqual([]);
  });

  it("loadNoticed: the whole chain gives a Fixed line and a Getting better line from real rows", async () => {
    const events: DrillEvent[] = chapterTwo.flatMap((q, i) => [
      { questionId: q.id, correct: false, at: ago(10 + i) },
      { questionId: q.id, correct: true, at: ago(2 + i) },
    ]);
    const lines = await loadNoticed(clients.me, { events, focusExam: null, now: new Date() });
    expect(lines.map((l) => l.kind)).toEqual(["fixed", "better"]);
    const better = lines[1];
    expect(better.kind === "better" && better.count).toBe(2);
    expect(better.kind === "better" && better.chapterId).toBe(chapterTwo[0].chapter_id);
  });
});
