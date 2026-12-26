/**
 * V comes back (migration 0385, lib/chat/comeBack.ts) against the TEST
 * Supabase project: v_my_comeback_facts returns the caller's own Ask V
 * questions and offers and nobody else's, notices a topic practised since,
 * honours the Clear chat cutoff (0384), and v_mark_comeback records an offer
 * only for a question the caller asked V about.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { readComeBack } from "@/lib/chat/comeBackServer";
import { parseComeBackFacts } from "@/lib/chat/comeBack";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const STAMP = testRunId();
const DAY = 24 * 60 * 60 * 1000;
const ago = (days: number) => new Date(Date.now() - days * DAY).toISOString();

type Q = { id: string; subtopic_id: string; chapters: { name: string } };

describe.skipIf(!HAS_ENV)("V comes back: v_my_comeback_facts + v_mark_comeback", () => {
  let admin: SupabaseClient;
  const users: string[] = [];
  const clients: Record<string, SupabaseClient> = {};
  const ids: Record<string, string> = {};
  // Two questions in one topic (asked, then practised), one in another topic (the peer's).
  let asked: Q;
  let sameTopic: Q;
  let other: Q;

  async function student(tag: string): Promise<void> {
    const email = `vcb_${tag}_${STAMP}@test.local`;
    const password = `Pw-${STAMP}-${tag}`;
    const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
    if (created.error) throw new Error(created.error.message);
    ids[tag] = created.data.user!.id;
    users.push(ids[tag]);
    const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    await mustSignIn(`vcb ${tag}`, client, { email, password });
    clients[tag] = client;
  }

  const askV = (user: string, questionId: string, at: string) => ({
    event_type: "typed_question",
    user_id: user,
    conversation_id: crypto.randomUUID(),
    created_at: at,
    message: "Explain this question.",
    asked_question_id: questionId,
  });

  async function facts(tag: string) {
    const { data, error } = await clients[tag].rpc("v_my_comeback_facts");
    if (error) throw new Error(error.message);
    return parseComeBackFacts(data)!;
  }

  async function mark(tag: string, questionId: string, action: string): Promise<boolean> {
    const { data, error } = await clients[tag].rpc("v_mark_comeback", { p_question_id: questionId, p_action: action });
    if (error) throw new Error(error.message);
    return data as boolean;
  }

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    const { data, error } = await admin
      .from("questions")
      .select("id, subtopic_id, chapters(name)")
      .eq("visibility", "PUBLIC")
      .not("subtopic_id", "is", null)
      .not("chapter_id", "is", null)
      .order("created_at", { ascending: true })
      .limit(200);
    if (error) throw new Error(error.message);
    const qs = data as unknown as Q[];
    const pair = qs.find((a) => qs.some((b) => b.id !== a.id && b.subtopic_id === a.subtopic_id))!;
    asked = pair;
    sameTopic = qs.find((b) => b.id !== pair.id && b.subtopic_id === pair.subtopic_id)!;
    other = qs.find((b) => b.subtopic_id !== pair.subtopic_id)!;

    await student("me");
    await student("peer");
    const { error: insErr } = await admin
      .from("chat_interactions")
      .insert([askV(ids.me, asked.id, ago(2)), askV(ids.peer, other.id, ago(1))]);
    if (insErr) throw new Error(insErr.message);
  });

  afterAll(async () => {
    for (const id of users) {
      await admin.from("chat_interactions").delete().eq("user_id", id);
      await admin.from("user_activity").delete().eq("user_id", id);
      await admin.from("v_comebacks").delete().eq("user_id", id);
      await admin.from("v_chat_forget").delete().eq("user_id", id);
      await admin.auth.admin.deleteUser(id);
    }
  });

  it("returns the caller's own Ask V question with its chapter, and nobody else's", async () => {
    const mine = await facts("me");
    expect(mine.asks.map((a) => a.questionId)).toEqual([asked.id]);
    expect(mine.asks[0].chapter).toBe(asked.chapters.name);
    expect(mine.asks[0].practisedSince).toBe(false);
    expect(mine.rows).toEqual([]);
    expect((await facts("peer")).asks.map((a) => a.questionId)).toEqual([other.id]);
  });

  it("gives the offer through the server reader", async () => {
    const cb = await readComeBack(clients.me, new Date());
    expect(cb).toMatchObject({ questionId: asked.id, chapter: asked.chapters.name, bubbleShown: false });
  });

  it("records an offer only for a question the caller asked V about", async () => {
    expect(await mark("me", other.id, "shown")).toBe(false);
    expect(await mark("me", asked.id, "explode")).toBe(false);
    expect(await mark("me", asked.id, "shown")).toBe(true);
    const shown = await facts("me");
    expect(shown.rows).toHaveLength(1);
    expect(shown.rows[0]).toMatchObject({ questionId: asked.id, tapped: false, dismissed: false });
    // Today's offer stays for the window, its bubble already shown.
    expect(await readComeBack(clients.me, new Date())).toMatchObject({ questionId: asked.id, bubbleShown: true });

    expect(await mark("me", asked.id, "tap")).toBe(true);
    expect((await facts("me")).rows[0].tapped).toBe(true);
    expect(await readComeBack(clients.me, new Date())).toBeNull();
    // The peer sees none of it.
    expect((await facts("peer")).rows).toEqual([]);
  });

  it("notices the topic practised since the ask", async () => {
    const { error } = await admin.from("user_activity").insert({
      user_id: ids.me,
      kind: "question_practiced",
      ref_id: sameTopic.id,
      ref_kind: "question",
      metadata: { surface: "test" },
      dedupe_key: `vcb-practised-${STAMP}`,
      created_at: ago(1),
    });
    if (error) throw new Error(error.message);
    expect((await facts("me")).asks[0].practisedSince).toBe(true);
  });

  it("forgets questions asked before Clear chat", async () => {
    const forget = await clients.peer.rpc("v_forget_my_chats");
    expect(forget.error).toBeNull();
    expect((await facts("peer")).asks).toEqual([]);
    expect((await facts("me")).asks).toHaveLength(1);
  });

  it("is closed to a signed-out caller", async () => {
    const anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    expect((await anon.rpc("v_my_comeback_facts")).error).not.toBeNull();
    expect((await anon.rpc("v_mark_comeback", { p_question_id: asked.id, p_action: "shown" })).error).not.toBeNull();
    expect((await anon.from("v_comebacks").select("user_id")).data ?? []).toEqual([]);
  });
});
