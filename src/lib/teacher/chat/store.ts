/**
 * The teacher chat's rows (migration 0322, TEACHER_SITE_SPEC.md Phase 3):
 * reserve a message before the model is called (the database refuses it past
 * the day's limit), finish it with the reply and its tokens, read a
 * conversation back for follow-ups. Service-role client only: the route checks
 * the session first, and the table has no write policy.
 */
import type { SupabaseClient } from "@supabase/supabase-js";

export type ChatAllowance = { used: number; limit: number };

export type ReserveResult = { ok: true; id: string } | { ok: false; reason: "limit"; limit: number };

export type ChatTokens = {
  tokensIn: number;
  tokensOut: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  cacheWrite1hTokens: number;
};

export type FinishInput =
  | { status: "failed"; tokens?: ChatTokens; toolCalls?: unknown }
  | { status: "ok"; reply: string; added: number; removed: number; tokens: ChatTokens; toolCalls?: unknown };

export type ChatExchange = { message: string; reply: string };

const LIMIT_RE = /teacher chat daily limit (\d+)/;

export async function readChatAllowance(admin: SupabaseClient, userId: string): Promise<ChatAllowance> {
  const { data, error } = await admin.rpc("teacher_chat_allowance", { p_user: userId });
  if (error) throw new Error(`teacher chat allowance: ${error.message}`);
  const row = (Array.isArray(data) ? data[0] : data) as { used?: number; day_limit?: number } | null;
  return { used: Number(row?.used ?? 0), limit: Number(row?.day_limit ?? 5) };
}

export async function reserveChatMessage(
  admin: SupabaseClient,
  input: { userId: string; conversationId: string; message: string }
): Promise<ReserveResult> {
  const { data, error } = await admin
    .from("teacher_chat_messages")
    .insert({ user_id: input.userId, conversation_id: input.conversationId, message: input.message })
    .select("id")
    .single();
  if (error) {
    const m = LIMIT_RE.exec(error.message);
    if (error.code === "QB429" || m) return { ok: false, reason: "limit", limit: m ? Number(m[1]) : 5 };
    throw new Error(`teacher chat reserve: ${error.message}`);
  }
  return { ok: true, id: (data as { id: string }).id };
}

/** The tool calls without V's long results (0363, 2026-12-21): those are kept for the student chat's audits only. */
function withoutLongResults(calls: unknown): unknown {
  if (!Array.isArray(calls)) return calls ?? null;
  return calls.map((c) => {
    if (!c || typeof c !== "object") return c;
    const { fullResult: _full, ...rest } = c as Record<string, unknown>;
    return rest;
  });
}

export async function finishChatMessage(admin: SupabaseClient, id: string, input: FinishInput): Promise<void> {
  const t = input.tokens;
  const row: Record<string, unknown> = {
    status: input.status,
    tool_calls: withoutLongResults(input.toolCalls),
    ...(t
      ? {
          tokens_in: t.tokensIn,
          tokens_out: t.tokensOut,
          cache_read_tokens: t.cacheReadTokens,
          cache_write_tokens: t.cacheWriteTokens,
          cache_write_1h_tokens: t.cacheWrite1hTokens,
        }
      : {}),
  };
  if (input.status === "ok") {
    row.reply = input.reply.slice(0, 4000);
    row.added = input.added;
    row.removed = input.removed;
  }
  const { error } = await admin.from("teacher_chat_messages").update(row).eq("id", id);
  if (error) throw new Error(`teacher chat finish: ${error.message}`);
}

/** The last `n` finished exchanges of one conversation, oldest first. */
export async function readChatHistory(
  admin: SupabaseClient,
  userId: string,
  conversationId: string,
  n: number
): Promise<ChatExchange[]> {
  const { data, error } = await admin
    .from("teacher_chat_messages")
    .select("message, reply")
    .eq("user_id", userId)
    .eq("conversation_id", conversationId)
    .eq("status", "ok")
    .order("created_at", { ascending: false })
    .limit(n);
  if (error) throw new Error(`teacher chat history: ${error.message}`);
  return ((data ?? []) as { message: string; reply: string | null }[])
    .filter((r) => r.reply)
    .map((r) => ({ message: r.message, reply: r.reply as string }))
    .reverse();
}
