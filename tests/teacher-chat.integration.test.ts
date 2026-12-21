/**
 * The teacher site's chat bar (migration 0322, TEACHER_SITE_SPEC.md Phase 3).
 * The DATABASE holds the daily limits: 5 messages an India day, 100 with the
 * Teacher Plan (scope `teacher`, or `all`) or as staff; a message that failed
 * gives its turn back. Rows are written by the server alone and read back by
 * their owner only.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import {
  finishChatMessage,
  readChatAllowance,
  readChatHistory,
  reserveChatMessage,
} from "@/lib/teacher/chat/store";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const RUN_ID = testRunId();
const PASSWORD = "teacher-chat-test-pw-1234";

describe.skipIf(!HAS_ENV)("teacher chat messages and daily limits (migration 0322)", () => {
  let admin: SupabaseClient;
  // [free teacher, plan teacher, another free teacher]
  const users: { id: string; client: SupabaseClient }[] = [];

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    for (let i = 0; i < 3; i++) {
      const email = `teacher-chat-${RUN_ID}-${i}@test.invalid`;
      const { data, error } = await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
      if (error) throw new Error(`user fixture: ${error.message}`);
      const client = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      await mustSignIn(email, client, { email, password: PASSWORD });
      users.push({ id: data.user!.id, client });
    }
    const { error } = await admin
      .from("entitlements")
      .insert({ user_id: users[1].id, scope: "teacher", source: "comp", status: "active" });
    if (error) throw new Error(`entitlement fixture: ${error.message}`);
  });

  afterAll(async () => {
    for (const u of users) {
      await admin.from("teacher_chat_messages").delete().eq("user_id", u.id);
      await admin.from("entitlements").delete().eq("user_id", u.id);
      await admin.auth.admin.deleteUser(u.id);
    }
  });

  it("allows 5 messages a day free, then refuses the 6th", async () => {
    const [t] = users;
    const conv = randomUUID();
    expect(await readChatAllowance(admin, t.id)).toEqual({ used: 0, limit: 5 });
    for (let i = 0; i < 5; i++) {
      const r = await reserveChatMessage(admin, { userId: t.id, conversationId: conv, message: `ask ${i}` });
      expect(r.ok).toBe(true);
    }
    const sixth = await reserveChatMessage(admin, { userId: t.id, conversationId: conv, message: "one more" });
    expect(sixth).toEqual({ ok: false, reason: "limit", limit: 5 });
    expect(await readChatAllowance(admin, t.id)).toEqual({ used: 5, limit: 5 });
  });

  it("gives a failed message its turn back", async () => {
    const [, , t] = users;
    const conv = randomUUID();
    const r = await reserveChatMessage(admin, { userId: t.id, conversationId: conv, message: "will fail" });
    if (!r.ok) throw new Error("reserve failed");
    expect((await readChatAllowance(admin, t.id)).used).toBe(1);
    await finishChatMessage(admin, r.id, { status: "failed" });
    expect((await readChatAllowance(admin, t.id)).used).toBe(0);
  });

  it("gives the Teacher Plan 100 a day", async () => {
    const [, t] = users;
    expect(await readChatAllowance(admin, t.id)).toEqual({ used: 0, limit: 100 });
    const conv = randomUUID();
    for (let i = 0; i < 6; i++) {
      const r = await reserveChatMessage(admin, { userId: t.id, conversationId: conv, message: `plan ask ${i}` });
      expect(r.ok).toBe(true);
    }
  });

  it("reads a conversation's finished exchanges back, oldest first, without failed ones", async () => {
    const [, t] = users;
    const conv = randomUUID();
    const a = await reserveChatMessage(admin, { userId: t.id, conversationId: conv, message: "first" });
    const b = await reserveChatMessage(admin, { userId: t.id, conversationId: conv, message: "second" });
    const c = await reserveChatMessage(admin, { userId: t.id, conversationId: conv, message: "third" });
    if (!a.ok || !b.ok || !c.ok) throw new Error("reserve failed");
    await finishChatMessage(admin, a.id, { status: "ok", reply: "done 1", added: 3, removed: 0, tokens: zeroTokens() });
    await finishChatMessage(admin, b.id, { status: "failed" });
    await finishChatMessage(admin, c.id, { status: "ok", reply: "done 3", added: 0, removed: 2, tokens: zeroTokens() });
    expect(await readChatHistory(admin, t.id, conv, 6)).toEqual([
      { message: "first", reply: "done 1" },
      { message: "third", reply: "done 3" },
    ]);
    // Another teacher's conversation id reads nothing of this one.
    expect(await readChatHistory(admin, users[2].id, conv, 6)).toEqual([]);
  });

  // 2026-12-21: V's long tool results (0363) are for the student chat's audit column only.
  it("stores tool calls without their long results", async () => {
    const [, t] = users;
    const r = await reserveChatMessage(admin, { userId: t.id, conversationId: randomUUID(), message: "long result" });
    if (!r.ok) throw new Error("reserve failed");
    await finishChatMessage(admin, r.id, {
      status: "failed",
      toolCalls: [{ name: "find_chapters", input: { query: "atoms" }, result: "a", fullResult: "a".repeat(1500) }],
    });
    const { data } = await admin.from("teacher_chat_messages").select("tool_calls").eq("id", r.id).single();
    expect(data!.tool_calls).toEqual([{ name: "find_chapters", input: { query: "atoms" }, result: "a" }]);
  });

  it("lets a teacher read only their own rows, and write none", async () => {
    const [t, other] = users;
    const own = await t.client.from("teacher_chat_messages").select("id");
    expect(own.error).toBeNull();
    expect((own.data ?? []).length).toBeGreaterThan(0);
    const theirs = await other.client.from("teacher_chat_messages").select("id").eq("user_id", t.id);
    expect(theirs.data ?? []).toEqual([]);
    const write = await t.client
      .from("teacher_chat_messages")
      .insert({ user_id: t.id, conversation_id: randomUUID(), message: "sneaky" });
    expect(write.error).not.toBeNull();
  });

  it("refuses an empty or over-long message", async () => {
    const [, t] = users;
    const empty = await admin
      .from("teacher_chat_messages")
      .insert({ user_id: t.id, conversation_id: randomUUID(), message: "   " });
    expect(empty.error).not.toBeNull();
    const long = await admin
      .from("teacher_chat_messages")
      .insert({ user_id: t.id, conversation_id: randomUUID(), message: "x".repeat(1001) });
    expect(long.error).not.toBeNull();
  });
});

function zeroTokens() {
  return { tokensIn: 0, tokensOut: 0, cacheReadTokens: 0, cacheWriteTokens: 0, cacheWrite1hTokens: 0 };
}
