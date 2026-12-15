/**
 * V remembers the slip (migration 0355), against the TEST Supabase project:
 * public.v_slips (one slip per student per topic, readable and deletable by
 * its student only, written by the server) and public.v_live_slip, the one
 * read that decides whether a saved slip is still shown on a tap.
 *
 * Proves what the pure spec cannot: the retirement rule reads the rows the
 * app really writes (a practice reveal's metadata.correct, a submitted mock's
 * selected label against the key), the 30-day end, and RLS.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { readLiveSlip, saveSlip } from "@/lib/chat/slipServer";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const STAMP = testRunId();
const DAY = 24 * 60 * 60 * 1000;
const ago = (days: number) => new Date(Date.now() - days * DAY).toISOString();

describe.skipIf(!HAS_ENV)("V's saved slips", () => {
  let admin: SupabaseClient;
  const users: string[] = [];
  const clients: Record<string, SupabaseClient> = {};
  const ids: Record<string, string> = {};
  // Topic A: three MCQs (the slip's question, the tapped one, one to answer right). Topic B: one more.
  let topicA = "";
  let topicAName = "";
  let topicB = "";
  let a1 = "";
  let a2 = "";
  let a3 = "";
  let a3Key = "";
  let b1 = "";
  let mockId = "";

  async function student(tag: string): Promise<void> {
    const email = `slip_${tag}_${STAMP}@test.local`;
    const password = `Pw-${STAMP}-${tag}`;
    const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
    if (created.error) throw new Error(created.error.message);
    ids[tag] = created.data.user!.id;
    users.push(ids[tag]);
    const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    await mustSignIn(`slip ${tag}`, client, { email, password });
    clients[tag] = client;
  }

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const { data, error } = await admin
      .from("questions")
      .select("id, subtopic_id, exam_id, options(label, is_correct)")
      .eq("visibility", "PUBLIC")
      .eq("question_format", "mcq")
      .not("subtopic_id", "is", null)
      .order("created_at", { ascending: true })
      .limit(500);
    if (error) throw new Error(error.message);
    const rows = (data as { id: string; subtopic_id: string; exam_id: string; options: { label: string; is_correct: boolean }[] }[]).filter((r) =>
      r.options.some((o) => o.is_correct)
    );
    const bySubtopic = new Map<string, typeof rows>();
    for (const r of rows) bySubtopic.set(r.subtopic_id, [...(bySubtopic.get(r.subtopic_id) ?? []), r]);
    const groups = [...bySubtopic.entries()];
    const big = groups.find(([, g]) => g.length >= 3);
    const other = groups.find(([s]) => s !== big?.[0]);
    if (!big || !other) throw new Error("test DB needs a topic with 3 MCQs and another topic");
    topicA = big[0];
    [a1, a2, a3] = big[1].map((r) => r.id);
    a3Key = big[1][2].options.find((o) => o.is_correct)!.label;
    topicB = other[0];
    b1 = other[1][0].id;
    const st = await admin.from("subtopics").select("name").eq("id", topicA).single();
    if (st.error) throw new Error(st.error.message);
    topicAName = (st.data as { name: string }).name;

    for (const tag of ["me", "other", "mocker", "saver"]) await student(tag);

    // A draft mock, never listed, to hold the mocker's submitted attempt.
    mockId = crypto.randomUUID();
    const mock = await admin.from("mock_tests").insert({
      id: mockId,
      slug: `slip-test-${STAMP}`,
      exam_id: big[1][0].exam_id,
      paper_code: "test",
      pyq_year: 2026,
      title: "slip test",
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

  it("saveSlip keeps one slip per topic, the newest, and skips a question with no topic", async () => {
    expect(await saveSlip(admin, { userId: ids.saver, questionId: a1, slip: "you added the speeds" })).toBe(true);
    expect(await saveSlip(admin, { userId: ids.saver, questionId: a2, slip: "you halved the angle" })).toBe(true);
    const { data } = await admin.from("v_slips").select("slip, question_id").eq("user_id", ids.saver);
    expect(data).toEqual([{ slip: "you halved the angle", question_id: a2 }]);
    expect(await saveSlip(admin, { userId: ids.saver, questionId: crypto.randomUUID(), slip: "you did x" })).toBe(false);
  });

  it("the database refuses a slip longer than 160 characters", async () => {
    const { error } = await admin.from("v_slips").insert({ user_id: ids.other, subtopic_id: topicB, question_id: b1, slip: `you ${"x".repeat(160)}` });
    expect(error).not.toBeNull();
  });

  it("a live slip is found from any question in its topic, by its own student only", async () => {
    const ins = await admin.from("v_slips").insert({ user_id: ids.me, subtopic_id: topicA, question_id: a1, slip: "you used sin where cos goes", created_at: ago(2) });
    expect(ins.error).toBeNull();
    const live = await readLiveSlip(clients.me, a2);
    expect(live).toMatchObject({ slip: "you used sin where cos goes", subtopic: topicAName });
    expect(Date.parse(live!.savedAt)).toBeGreaterThan(Date.now() - 3 * DAY);
    expect(await readLiveSlip(clients.me, b1)).toBeNull();
    expect(await readLiveSlip(clients.other, a2)).toBeNull();
    const peek = await clients.other.from("v_slips").select("slip").eq("user_id", ids.me);
    expect(peek.data).toEqual([]);
  });

  it("a student cannot write a slip themselves", async () => {
    const { error } = await clients.other.from("v_slips").insert({ user_id: ids.other, subtopic_id: topicA, question_id: a1, slip: "you did x" });
    expect(error).not.toBeNull();
  });

  it("stays live after a wrong answer, a right one elsewhere, or a right one from before it", async () => {
    const rows = [
      // A multi-row insert needs every column on every row (PostgREST sends null for a missing one).
      { user_id: ids.me, kind: "question_practiced", ref_id: a3, ref_kind: "question", metadata: { surface: "bank", chose: "A", correct: false }, created_at: ago(0) },
      { user_id: ids.me, kind: "question_practiced", ref_id: b1, ref_kind: "question", metadata: { surface: "bank", chose: "A", correct: true }, created_at: ago(0) },
      { user_id: ids.me, kind: "question_practiced", ref_id: a3, ref_kind: "question", metadata: { surface: "bank", chose: "A", correct: true }, created_at: ago(3) },
    ];
    const { error } = await admin.from("user_activity").insert(rows);
    expect(error).toBeNull();
    expect(await readLiveSlip(clients.me, a2)).not.toBeNull();
  });

  it("ends after a right answer in the topic", async () => {
    const { error } = await admin.from("user_activity").insert({ user_id: ids.me, kind: "question_practiced", ref_id: a3, ref_kind: "question", metadata: { surface: "v", chose: "B", correct: true } });
    expect(error).toBeNull();
    expect(await readLiveSlip(clients.me, a2)).toBeNull();
  });

  it("ends after a right answer in a submitted mock", async () => {
    await admin.from("v_slips").insert({ user_id: ids.mocker, subtopic_id: topicA, question_id: a1, slip: "you dropped the sign", created_at: ago(1) });
    expect(await readLiveSlip(clients.mocker, a2)).not.toBeNull();
    const attempt = await admin
      .from("mock_attempts")
      .insert({ mock_id: mockId, user_id: ids.mocker, expires_at: new Date(Date.now() + DAY).toISOString(), status: "in_progress" })
      .select("id")
      .single();
    if (attempt.error) throw new Error(attempt.error.message);
    const ans = await admin.from("attempt_answers").insert({ attempt_id: attempt.data.id, question_id: a3, selected_label: a3Key });
    expect(ans.error).toBeNull();
    // Still in progress: not graded yet.
    expect(await readLiveSlip(clients.mocker, a2)).not.toBeNull();
    await admin.from("mock_attempts").update({ status: "submitted", submitted_at: new Date().toISOString() }).eq("id", attempt.data.id);
    expect(await readLiveSlip(clients.mocker, a2)).toBeNull();
  });

  it("ends after 30 days", async () => {
    await admin.from("v_slips").insert({ user_id: ids.other, subtopic_id: topicB, question_id: b1, slip: "you used the old formula", created_at: ago(31) });
    expect(await readLiveSlip(clients.other, b1)).toBeNull();
  });

  it("Forget this: the student deletes their own slip, and only their own", async () => {
    const theirs = await clients.other.from("v_slips").delete().eq("user_id", ids.saver).select();
    expect(theirs.data ?? []).toEqual([]);
    const mine = await clients.saver.from("v_slips").delete().eq("subtopic_id", topicA).select();
    expect(mine.data).toHaveLength(1);
    const { data } = await admin.from("v_slips").select("slip").eq("user_id", ids.saver);
    expect(data).toEqual([]);
  });
});
