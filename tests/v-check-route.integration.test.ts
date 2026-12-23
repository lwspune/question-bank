/**
 * Check as it goes (2026-12-23, migration 0373) against the test database:
 * the row's CHECKs keep a check only on a signed-in student's AI reply, and a
 * pick only with its time and its check; POST /api/chat/check takes the first
 * tap only, from the reply's own student, grades it from the stored check, and
 * puts a wrong pick on the Review list once (a v_not_understood row with
 * surface v_check). A skip writes no miss.
 *
 * The real route as a signed-in student, with only the session lookup
 * substituted. Fixture rows are inserted and removed by this file.
 */
import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { NextRequest } from "next/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { SEED_CONTENT_HASH_PREFIX } from "./helpers/testdb";
import { testRunId } from "./helpers/runId";
import type { ReplyCheck } from "@/lib/chat/checkLine";

const session = vi.hoisted(() => ({ user: null as { id: string; email: string } | null }));
vi.mock("@/lib/auth", () => ({ getSessionUser: async () => session.user }));

import { POST } from "@/app/api/chat/check/route";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const STAMP = testRunId();

const CHECK: ReplyCheck = {
  after: 1,
  question: "What is \\(\\int a^x dx\\)?",
  options: [
    { text: "\\(a^x \\log a + C\\)", why: "That is the derivative." },
    { text: "\\(\\frac{a^x}{\\log a} + C\\)", why: null },
    { text: "\\(x a^{x-1} + C\\)", why: "The power rule needs a fixed power." },
  ],
  right: 1,
};

async function post(body: unknown): Promise<{ status: number; json: Record<string, unknown> | null }> {
  const res = await POST(
    new NextRequest("http://localhost:3000/api/chat/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
  return { status: res.status, json: (await res.json().catch(() => null)) as Record<string, unknown> | null };
}

describe.skipIf(!HAS_ENV)("check as it goes (0373)", () => {
  let admin: SupabaseClient;
  let questionId = "";
  const users: string[] = [];
  const chatRows: string[] = [];

  const newUser = async (name: string) => {
    const { data, error } = await admin.auth.admin.createUser({
      email: `v_check_${name}_${STAMP}@test.local`,
      password: `Pw-${STAMP}-check`,
      email_confirm: true,
    });
    if (error) throw new Error(error.message);
    users.push(data.user!.id);
    return data.user!.id;
  };

  const insert = async (row: Record<string, unknown>) => {
    const { data, error } = await admin.from("chat_interactions").insert(row).select("id").maybeSingle();
    if (data?.id) chatRows.push(data.id as string);
    return { id: (data?.id as string | undefined) ?? null, error };
  };

  const replyRow = (userId: string | null, extra: Record<string, unknown> = {}) => ({
    event_type: "typed_question",
    message: "Explain this question.",
    reply: "1. a\n2. b\n3. c\n\nAnswer: (B)",
    reply_source: "ai",
    user_id: userId,
    conversation_id: randomUUID(),
    asked_question_id: questionId,
    reply_check: CHECK,
    ...extra,
  });

  const misses = async (userId: string) => {
    const { data, error } = await admin
      .from("user_activity")
      .select("ref_id, metadata")
      .eq("user_id", userId)
      .eq("kind", "v_not_understood");
    if (error) throw new Error(error.message);
    return (data ?? []) as { ref_id: string; metadata: { surface?: string } }[];
  };

  let student = "";
  let other = "";

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    const { data, error } = await admin
      .from("questions")
      .select("id")
      .eq("visibility", "PUBLIC")
      .like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`)
      .limit(1)
      .single();
    if (error) throw new Error(`seed question: ${error.message}`);
    questionId = data.id as string;
    student = await newUser("student");
    other = await newUser("other");
  });

  afterAll(async () => {
    if (!admin) return;
    if (chatRows.length) await admin.from("chat_interactions").delete().in("id", chatRows);
    for (const id of users) {
      await admin.from("user_activity").delete().eq("user_id", id);
      await admin.from("rate_limits").delete().eq("bucket", `chat-check:${id}`);
      await admin.auth.admin.deleteUser(id);
    }
  });

  describe("the row's CHECKs", () => {
    it("keeps a check on a signed-in student's AI reply", async () => {
      expect((await insert(replyRow(student))).error).toBeNull();
    });

    it("refuses a check on a signed-out reply, a fixed reply, or in the wrong shape", async () => {
      expect((await insert(replyRow(null))).error?.code).toBe("23514");
      expect((await insert(replyRow(student, { reply_source: "fallback" }))).error?.code).toBe("23514");
      expect((await insert(replyRow(student, { reply_check: { ...CHECK, options: CHECK.options.slice(0, 2) } }))).error?.code).toBe("23514");
      expect((await insert(replyRow(student, { reply_check: { ...CHECK, right: 3 } }))).error?.code).toBe("23514");
    });

    it("refuses a pick without its time, or without a check", async () => {
      expect((await insert(replyRow(student, { check_pick: 1 }))).error?.code).toBe("23514");
      expect((await insert(replyRow(student, { reply_check: null, check_pick: 1, check_at: new Date().toISOString() }))).error?.code).toBe("23514");
      expect((await insert(replyRow(student, { check_pick: -1, check_at: new Date().toISOString() }))).error).toBeNull();
    });
  });

  describe("POST /api/chat/check", () => {
    it("refuses a signed-out tap and a bad body", async () => {
      session.user = null;
      expect((await post({ id: randomUUID(), pick: 0 })).status).toBe(401);
      session.user = { id: student, email: "s" };
      expect((await post({ id: "nope", pick: 0 })).status).toBe(400);
      expect((await post({ id: randomUUID(), pick: 3 })).status).toBe(400);
      expect((await post({ id: randomUUID(), pick: 1.5 })).status).toBe(400);
    });

    it("refuses another student's reply, and a reply with no check", async () => {
      const { id } = await insert(replyRow(other));
      session.user = { id: student, email: "s" };
      expect((await post({ id, pick: 1 })).status).toBe(404);
      const plain = await insert(replyRow(student, { reply_check: null }));
      expect((await post({ id: plain.id, pick: 1 })).status).toBe(404);
    });

    it("grades a right pick, and writes no miss", async () => {
      const { id } = await insert(replyRow(student));
      session.user = { id: student, email: "s" };
      const r = await post({ id, pick: 1 });
      expect(r.status).toBe(200);
      expect(r.json).toMatchObject({ ok: true, result: "right", pick: 1 });
      expect(await misses(student)).toHaveLength(0);
    });

    it("keeps the first tap only", async () => {
      const { id } = await insert(replyRow(student));
      session.user = { id: student, email: "s" };
      await post({ id, pick: 1 });
      const again = await post({ id, pick: 0 });
      expect(again.json).toMatchObject({ ok: true, result: "right", pick: 1 });
      const { data } = await admin.from("chat_interactions").select("check_pick").eq("id", id).single();
      expect(data?.check_pick).toBe(1);
    });

    it("writes no miss on a skip", async () => {
      const { id } = await insert(replyRow(student));
      session.user = { id: student, email: "s" };
      expect((await post({ id, pick: -1 })).json).toMatchObject({ ok: true, result: "skip" });
      expect(await misses(student)).toHaveLength(0);
    });

    it("puts a wrong pick on the Review list once a day", async () => {
      session.user = { id: student, email: "s" };
      const a = await insert(replyRow(student));
      expect((await post({ id: a.id, pick: 0 })).json).toMatchObject({ ok: true, result: "wrong", pick: 0 });
      const b = await insert(replyRow(student));
      await post({ id: b.id, pick: 2 });
      const rows = await misses(student);
      expect(rows).toHaveLength(1);
      expect(rows[0].ref_id).toBe(questionId);
      expect(rows[0].metadata.surface).toBe("v_check");
    });
  });
});
