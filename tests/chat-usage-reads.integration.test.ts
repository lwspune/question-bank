/**
 * /dashboard/chat's reads (migration 0300): totals counted in the database,
 * the newest conversations and typed questions paged by time, and names for
 * the accounts on screen only. The table is shared with every other test, so
 * each check is scoped to this run's own rows: unique button ids, and
 * conversations dated 2099 so they are always the newest.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import {
  listChatEventCounts,
  listConversationPage,
  listTypedQuestions,
  readConversationStats,
} from "@/lib/chat/interactionsAdmin";
import { namesForUserIds } from "@/lib/supabase/authUsers";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

describe.skipIf(!HAS_ENV)("V usage page reads (migration 0300)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  const RUN_ID = testRunId();
  const tapA = `usage-a-${RUN_ID}`;
  const tapB = `usage-b-${RUN_ID}`;
  const convA = randomUUID();
  const convB = randomUUID();
  const convNoReply = randomUUID();
  let userId: string | null = null;

  const base = { site: "pyqvault" } as const;

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    const { data: u, error: userError } = await admin.auth.admin.createUser({
      email: `usage-${RUN_ID}@test.local`,
      password: `pw-${RUN_ID}-${randomUUID()}`,
      email_confirm: true,
      user_metadata: { full_name: `Usage Student ${RUN_ID}` },
    });
    if (userError) throw userError;
    userId = u.user!.id;

    const { error } = await admin.from("chat_interactions").insert([
      // Two button taps on one id and one on another: the counts must say 2 and 1.
      { ...base, event_type: "faq_click", question_id: tapA },
      { ...base, event_type: "faq_click", question_id: tapA },
      { ...base, event_type: "faq_click", question_id: tapB },
      // Conversation A: two exchanges, the last at :03, the first marked helpful.
      {
        ...base,
        event_type: "typed_question",
        message: `${RUN_ID} first`,
        reply: "First reply",
        reply_source: "ai",
        feedback: 1,
        feedback_at: "2099-01-01T00:00:01Z",
        conversation_id: convA,
        user_id: userId,
        created_at: "2099-01-01T00:00:01Z",
      },
      {
        ...base,
        event_type: "typed_question",
        message: `${RUN_ID} second`,
        reply: "Second reply",
        reply_source: "fallback",
        conversation_id: convA,
        user_id: userId,
        created_at: "2099-01-01T00:00:03Z",
      },
      // Conversation B: one button tap with its reply, at :02.
      {
        ...base,
        event_type: "faq_click",
        question_id: tapB,
        reply: "Tap reply",
        reply_source: "template",
        conversation_id: convB,
        created_at: "2099-01-01T00:00:02Z",
      },
      // A typed question V never answered: listed as typed, but no conversation.
      {
        ...base,
        event_type: "typed_question",
        message: `${RUN_ID} unanswered`,
        conversation_id: convNoReply,
        created_at: "2099-01-01T00:00:04Z",
      },
      // Rows name different columns: a missing one must take its default, not null.
    ], { defaultToNull: false });
    if (error) throw error;
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("chat_interactions").delete().in("conversation_id", [convA, convB, convNoReply]);
    await admin.from("chat_interactions").delete().in("question_id", [tapA, tapB]);
    if (userId) await admin.auth.admin.deleteUser(userId);
  });

  it("counts rows per event type and button id in the database", async () => {
    const counts = await listChatEventCounts();
    const mine = counts.filter((c) => c.questionId === tapA || c.questionId === tapB);
    expect(mine.sort((a, b) => a.questionId!.localeCompare(b.questionId!))).toEqual([
      { eventType: "faq_click", questionId: tapA, n: 2 },
      // One plain tap and the conversation's tap.
      { eventType: "faq_click", questionId: tapB, n: 2 },
    ]);
  });

  it("reads conversation totals as one row of numbers", async () => {
    const stats = await readConversationStats();
    expect(stats.conversations).toBeGreaterThanOrEqual(2);
    expect(stats.helpful).toBeGreaterThanOrEqual(1);
    for (const v of Object.values(stats)) expect(Number.isInteger(v)).toBe(true);
  });

  it("pages conversations by their last exchange, newest first, leaving out one with no reply", async () => {
    const first = await listConversationPage({ before: null, limit: 1 });
    expect(first.conversations.map((c) => c.conversationId)).toEqual([convA]);
    expect(first.conversations[0].turns.map((t) => t.question)).toEqual([`${RUN_ID} first`, `${RUN_ID} second`]);
    expect(first.conversations[0].userId).toBe(userId);
    expect(first.older).not.toBeNull();

    const second = await listConversationPage({ before: first.older, limit: 1 });
    expect(second.conversations.map((c) => c.conversationId)).toEqual([convB]);

    // On a freshly reset test db A and B are the only conversations, so B's page
    // is the last (older is null) and asking with a null cursor would start over
    // at the newest (CI, 2026-12-12). The unanswered one, newer than A, is already
    // shown left out by A heading the first page.
    if (second.older !== null) {
      const rest = await listConversationPage({ before: second.older, limit: 50 });
      const ids = rest.conversations.map((c) => c.conversationId);
      expect(ids).not.toContain(convA);
      expect(ids).not.toContain(convB);
      expect(ids).not.toContain(convNoReply);
    }
  });

  it("pages typed questions newest first, answered or not", async () => {
    const first = await listTypedQuestions({ before: "2099-01-01T00:00:10Z", limit: 2 });
    expect(first.items.map((q) => q.text)).toEqual([`${RUN_ID} unanswered`, `${RUN_ID} second`]);
    expect(first.items[0]).toMatchObject({ reply: null, replySource: null, signedIn: false });
    expect(first.items[1]).toMatchObject({ reply: "Second reply", replySource: "fallback", signedIn: true, userId });
    expect(first.older).not.toBeNull();

    const next = await listTypedQuestions({ before: first.older, limit: 1 });
    expect(next.items.map((q) => q.text)).toEqual([`${RUN_ID} first`]);
  });

  it("names only the accounts asked for, leaving out an id with no account", async () => {
    const missing = randomUUID();
    const names = await namesForUserIds(admin, [userId!, missing, userId!]);
    expect([...names.entries()]).toEqual([[userId, `Usage Student ${RUN_ID}`]]);
    expect((await namesForUserIds(admin, [])).size).toBe(0);
  });

  it("keeps all four functions from the anon key", async () => {
    const calls = await Promise.all([
      anon.rpc("chat_event_counts"),
      anon.rpc("chat_conversation_stats"),
      anon.rpc("chat_conversation_page", { p_before: null, p_limit: 1 }),
      anon.rpc("auth_user_names", { p_ids: [userId] }),
    ]);
    for (const c of calls) expect(c.error).not.toBeNull();
  });
});
