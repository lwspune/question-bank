/**
 * V's student brief (lib/chat/studentBriefServer.ts) against the TEST Supabase
 * project: the whole read chain with a student's own login, and the property
 * that matters most, that one student's brief can never carry another
 * student's data, even when the other student's id is passed in.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { loadStudentBrief, loadStudentBriefInput } from "@/lib/chat/studentBriefServer";
import { planStartIst } from "@/lib/chat/weekPlan";
import type { StudentPerformancePayload } from "@/lib/performance/types";
import { EXAM_REGISTRY } from "@/lib/exam/examContext";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const STAMP = testRunId();
const DAY = 24 * 60 * 60 * 1000;
const ago = (days: number) => new Date(Date.now() - days * DAY).toISOString();
const istDay = (d: Date) => new Date(d.getTime() + 5.5 * 3_600_000).toISOString().slice(0, 10);

type Q = { id: string; subtopic_id: string; chapter_id: string; exam_id: string; chapters: { name: string } | null };

describe.skipIf(!HAS_ENV)("V's student brief: the reads", () => {
  let admin: SupabaseClient;
  const users: string[] = [];
  const clients: Record<string, SupabaseClient> = {};
  const ids: Record<string, string> = {};
  let mine: Q[] = [];
  let theirs: Q[] = [];
  let examName = "";
  let slipMine = { id: "", subtopic_id: "" };
  let slipPeer = { id: "", subtopic_id: "" };

  async function student(tag: string): Promise<void> {
    const email = `brief_${tag}_${STAMP}@test.local`;
    const password = `Pw-${STAMP}-${tag}`;
    const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
    if (created.error) throw new Error(created.error.message);
    ids[tag] = created.data.user!.id;
    users.push(ids[tag]);
    const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    await mustSignIn(`brief ${tag}`, client, { email, password });
    clients[tag] = client;
  }

  const payloadOf = (client: SupabaseClient) => async (): Promise<StudentPerformancePayload | null> => {
    const { data, error } = await client.rpc("get_own_performance");
    if (error) throw new Error(error.message);
    return data as StudentPerformancePayload;
  };

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    const { data: exams, error: examErr } = await admin.from("exams").select("id, name");
    if (examErr) throw new Error(examErr.message);
    // An exam the registry knows, so the brief can name it.
    const known = (exams as { id: string; name: string }[]).filter((e) => EXAM_REGISTRY.some((r) => r.examName === e.name));
    let found: { exam: { id: string; name: string }; byChapter: Q[][] } | null = null;
    for (const exam of known) {
      const { data, error } = await admin
        .from("questions")
        .select("id, subtopic_id, chapter_id, exam_id, chapters(name)")
        .eq("visibility", "PUBLIC")
        .eq("question_format", "mcq")
        .eq("exam_id", exam.id)
        .not("chapter_id", "is", null)
        .order("created_at", { ascending: true })
        .limit(1000);
      if (error) throw new Error(error.message);
      const by = new Map<string, Q[]>();
      for (const r of data as unknown as Q[]) by.set(r.chapter_id, [...(by.get(r.chapter_id) ?? []), r]);
      const groups = [...by.values()].sort((a, b) => b.length - a.length);
      if (groups.length >= 2 && groups[0].length >= 25 && groups[1].length >= 5) {
        found = { exam, byChapter: groups };
        break;
      }
    }
    if (!found) throw new Error("test DB needs a registry exam with a chapter of 25 MCQs and another of 5");
    examName = found.exam.name;
    mine = found.byChapter[0].slice(0, 25);
    theirs = found.byChapter[1].slice(0, 5);
    // A slip needs a topic: two questions that have one, from any exam.
    const withTopic = await admin.from("questions").select("id, subtopic_id").eq("visibility", "PUBLIC").not("subtopic_id", "is", null).order("created_at", { ascending: true }).limit(2);
    if (withTopic.error || (withTopic.data ?? []).length < 2) throw new Error("test DB needs two questions with a topic");
    [slipMine, slipPeer] = withTopic.data as { id: string; subtopic_id: string }[];

    for (const tag of ["me", "peer", "fresh"]) await student(tag);

    // Me: 25 answers yesterday in one chapter, 20 right, and a live slip.
    const mineRows = mine.map((q, i) => ({
      user_id: ids.me,
      kind: "question_practiced",
      ref_id: q.id,
      ref_kind: "question",
      metadata: { surface: "bank", chose: "A", correct: i < 20 },
      created_at: ago(1),
    }));
    expect((await admin.from("user_activity").insert(mineRows)).error).toBeNull();
    expect(
      (
        await admin
          .from("v_slips")
          .insert({ user_id: ids.me, subtopic_id: slipMine.subtopic_id, question_id: slipMine.id, slip: "MINE you dropped the minus sign", created_at: ago(1) })
      ).error
    ).toBeNull();

    // Peer: their own answers, slip, plan and study time, each with a marker that must never reach my brief.
    const peerRows = theirs.map((q) => ({
      user_id: ids.peer,
      kind: "question_practiced",
      ref_id: q.id,
      ref_kind: "question",
      metadata: { surface: "bank", chose: "A", correct: false },
      created_at: ago(2),
    }));
    expect((await admin.from("user_activity").insert(peerRows)).error).toBeNull();
    expect(
      (
        await admin
          .from("v_slips")
          .insert({ user_id: ids.peer, subtopic_id: slipPeer.subtopic_id, question_id: slipPeer.id, slip: "PEER-ONLY slip text", created_at: ago(2) })
      ).error
    ).toBeNull();
    expect(
      (
        await admin.from("study_plans").insert({
          user_id: ids.peer,
          starts_on: planStartIst(new Date()),
          exam_slug: "nda",
          subject: "PEER-ONLY subject",
          items: [{ day: 0, kind: "chapter", chapterId: theirs[0].chapter_id, chapter: "PEER-ONLY chapter", path: "/questions/x", why: "weak" }],
        })
      ).error
    ).toBeNull();
    expect(
      (await admin.from("study_time").insert({ user_id: ids.peer, day: istDay(new Date()), chapter_id: theirs[0].chapter_id, kind: "practice", secs: 7200 }))
        .error
    ).toBeNull();
  });

  afterAll(async () => {
    for (const id of users) {
      await admin.from("v_slips").delete().eq("user_id", id);
      await admin.from("user_activity").delete().eq("user_id", id);
      await admin.from("study_plans").delete().eq("user_id", id);
      await admin.from("study_time").delete().eq("user_id", id);
      await admin.auth.admin.deleteUser(id);
    }
  });

  it("builds my brief from my own activity: the exam, my week, my day, my weak chapter and my slip", async () => {
    const brief = await loadStudentBrief({ db: clients.me, userId: ids.me, now: new Date(), loadPayload: payloadOf(clients.me), loadCalendar: async () => [] });
    expect(brief).not.toBeNull();
    const displayName = EXAM_REGISTRY.find((e) => e.examName === examName)!.displayName;
    expect(brief).toContain(`Main exam: ${displayName}`);
    expect(brief).toContain(`Answered in the last 7 days (${displayName}, practice and mocks): 25, 80% right.`);
    expect(brief).toContain(`(25 answers, most in ${mine[0].chapters!.name})`);
    expect(brief).toContain("MINE you dropped the minus sign");
  });

  it("never carries another student's data", async () => {
    const brief = await loadStudentBrief({ db: clients.me, userId: ids.me, now: new Date(), loadPayload: payloadOf(clients.me), loadCalendar: async () => [] });
    expect(brief).not.toContain("PEER-ONLY");
    expect(brief).not.toContain("Study time");
  });

  it("reads nothing of the other student even when their id is passed with my login", async () => {
    const input = await loadStudentBriefInput({
      db: clients.me,
      userId: ids.peer,
      now: new Date(),
      loadPayload: payloadOf(clients.me),
      loadCalendar: async () => [],
    });
    expect(input).not.toBeNull();
    expect(input!.plan).toBeNull();
    expect(input!.study).toEqual([]);
    expect(input!.slips.map((s) => s.slip)).not.toContain("PEER-ONLY slip text");
    expect(JSON.stringify(input)).not.toContain("PEER-ONLY");
  });

  it("says nothing is recorded for a student with no activity", async () => {
    const brief = await loadStudentBrief({ db: clients.fresh, userId: ids.fresh, now: new Date(), loadPayload: payloadOf(clients.fresh), loadCalendar: async () => [] });
    expect(brief).toContain("Nothing recorded yet");
  });

  it("is null when the login can read no performance (signed out)", async () => {
    const brief = await loadStudentBrief({ db: clients.fresh, userId: ids.fresh, now: new Date(), loadPayload: async () => null, loadCalendar: async () => [] });
    expect(brief).toBeNull();
  });
});
