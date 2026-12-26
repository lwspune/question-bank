/**
 * V remembers earlier chats (migration 0384, lib/chat/chatMemory.ts) against
 * the TEST Supabase project: v_my_recent_chats returns the caller's own typed
 * messages and nobody else's, the 30-day window, the Clear chat cutoff
 * (v_forget_my_chats), and the brief's earlier-chat lines with the chat in
 * progress left out.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { loadStudentBrief, loadStudentBriefInput } from "@/lib/chat/studentBriefServer";
import type { StudentPerformancePayload } from "@/lib/performance/types";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const STAMP = testRunId();
const DAY = 24 * 60 * 60 * 1000;
const ago = (days: number) => new Date(Date.now() - days * DAY).toISOString();

type ChatRow = { conversation_id: string; message: string; chapter_name: string | null; asked: boolean; understood: boolean | null };

describe.skipIf(!HAS_ENV)("V remembers earlier chats: v_my_recent_chats + v_forget_my_chats", () => {
  let admin: SupabaseClient;
  const users: string[] = [];
  const clients: Record<string, SupabaseClient> = {};
  const ids: Record<string, string> = {};
  const conv = {
    a: crypto.randomUUID(),
    b: crypto.randomUUID(),
    old: crypto.randomUUID(),
    current: crypto.randomUUID(),
    peer: crypto.randomUUID(),
  };
  let chapterName = "";

  async function student(tag: string): Promise<void> {
    const email = `vmem_${tag}_${STAMP}@test.local`;
    const password = `Pw-${STAMP}-${tag}`;
    const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
    if (created.error) throw new Error(created.error.message);
    ids[tag] = created.data.user!.id;
    users.push(ids[tag]);
    const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    await mustSignIn(`vmem ${tag}`, client, { email, password });
    clients[tag] = client;
  }

  const typed = (user: string, conversation: string, at: string, message: string, extra: Record<string, unknown> = {}) => ({
    event_type: "typed_question",
    user_id: user,
    conversation_id: conversation,
    created_at: at,
    message,
    page_path: "/notes/nda-maths/vectors",
    ...extra,
  });

  const payloadOf = (client: SupabaseClient) => async (): Promise<StudentPerformancePayload | null> => {
    const { data, error } = await client.rpc("get_own_performance");
    if (error) throw new Error(error.message);
    return data as StudentPerformancePayload;
  };

  async function recent(tag: string): Promise<ChatRow[]> {
    const { data, error } = await clients[tag].rpc("v_my_recent_chats");
    if (error) throw new Error(error.message);
    return data as ChatRow[];
  }

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    const { data: q, error: qErr } = await admin
      .from("questions")
      .select("id, chapters(name)")
      .eq("visibility", "PUBLIC")
      .not("chapter_id", "is", null)
      .order("created_at", { ascending: true })
      .limit(1)
      .single();
    if (qErr) throw new Error(qErr.message);
    const question = q as unknown as { id: string; chapters: { name: string } };
    chapterName = question.chapters.name;

    await student("me");
    await student("peer");

    const { error } = await admin.from("chat_interactions").insert([
      typed(ids.me, conv.a, ago(5), `MINE angle between two vectors ${STAMP}`),
      typed(ids.me, conv.a, new Date(Date.parse(ago(5)) + 60_000).toISOString(), "Explain this question.", {
        asked_question_id: question.id,
        reply: "Here is how.",
        reply_source: "ai",
        understood: false,
        understood_at: ago(5),
      }),
      typed(ids.me, conv.b, ago(2), `MINE plan for april ${STAMP}`, { page_path: null }),
      typed(ids.me, conv.old, ago(40), `MINE too old ${STAMP}`),
      typed(ids.me, conv.current, ago(0.01), `MINE in progress ${STAMP}`),
      typed(ids.peer, conv.peer, ago(1), `PEER secret ${STAMP}`),
    ]);
    if (error) throw new Error(error.message);
  });

  afterAll(async () => {
    for (const id of users) {
      await admin.from("chat_interactions").delete().eq("user_id", id);
      await admin.from("v_chat_forget").delete().eq("user_id", id);
      await admin.auth.admin.deleteUser(id);
    }
  });

  it("returns the caller's own typed messages of the last 30 days, newest first, with the tapped question's chapter", async () => {
    const rows = await recent("me");
    const messages = rows.map((r) => r.message);
    expect(messages).toEqual([
      `MINE in progress ${STAMP}`,
      `MINE plan for april ${STAMP}`,
      "Explain this question.",
      `MINE angle between two vectors ${STAMP}`,
    ]);
    const tapped = rows.find((r) => r.message === "Explain this question.")!;
    expect(tapped.asked).toBe(true);
    expect(tapped.chapter_name).toBe(chapterName);
    expect(tapped.understood).toBe(false);
    expect(messages.join(" ")).not.toContain("PEER");
  });

  it("never returns another student's messages", async () => {
    const rows = await recent("peer");
    expect(rows.map((r) => r.message)).toEqual([`PEER secret ${STAMP}`]);
  });

  it("is closed to a signed-out caller", async () => {
    const anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    const { data, error } = await anon.rpc("v_my_recent_chats");
    expect(error !== null || (data as unknown[]).length === 0).toBe(true);
    const forget = await anon.rpc("v_forget_my_chats");
    expect(forget.error).not.toBeNull();
  });

  it("gives the brief earlier-chat lines, the chat in progress left out", async () => {
    const input = await loadStudentBriefInput({
      db: clients.me,
      userId: ids.me,
      now: new Date(),
      loadPayload: payloadOf(clients.me),
      loadCalendar: async () => [],
      conversationId: conv.current,
    });
    expect(input!.chats!.map((c) => c.said[0])).toEqual([`MINE plan for april ${STAMP}`, `MINE angle between two vectors ${STAMP}`]);
    const brief = await loadStudentBrief({
      db: clients.me,
      userId: ids.me,
      now: new Date(),
      loadPayload: payloadOf(clients.me),
      loadCalendar: async () => [],
      conversationId: conv.current,
    });
    expect(brief).toContain(`they wrote "MINE plan for april ${STAMP}"`);
    expect(brief).toContain(`asked about 1 ${chapterName} question; said they did not understand a reply.`);
    expect(brief).not.toContain("MINE in progress");
    expect(brief).not.toContain("MINE too old");
    expect(brief).not.toContain("PEER");
  });

  it("forgets everything before Clear chat, for that student alone, and remembers what comes after", async () => {
    const peerForget = await clients.peer.rpc("v_forget_my_chats");
    expect(peerForget.error).toBeNull();
    expect((await recent("me")).length).toBe(4);
    expect(await recent("peer")).toEqual([]);

    const forget = await clients.me.rpc("v_forget_my_chats");
    expect(forget.error).toBeNull();
    expect(await recent("me")).toEqual([]);
    const brief = await loadStudentBrief({
      db: clients.me,
      userId: ids.me,
      now: new Date(),
      loadPayload: payloadOf(clients.me),
      loadCalendar: async () => [],
      conversationId: null,
    });
    expect(brief).not.toContain("Earlier chat");

    const after = crypto.randomUUID();
    const { error } = await admin
      .from("chat_interactions")
      .insert(typed(ids.me, after, new Date(Date.now() + 1000).toISOString(), `MINE after clear ${STAMP}`));
    if (error) throw new Error(error.message);
    expect((await recent("me")).map((r) => r.message)).toEqual([`MINE after clear ${STAMP}`]);
  });
});
