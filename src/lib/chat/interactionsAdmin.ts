/**
 * Service-role reads and writes for public.chat_interactions (migration 0127).
 * The table has RLS on with zero policies, so nothing else can touch it.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { AiUsageDay, ChatEventCount, TypedQuestion } from "./interactions";
import type { BuilderStepId } from "./builderSteps";
import { groupConversations, toolCallsForStorage, toolResultsForStorage, type Conversation, type ConversationRow } from "./conversation";
import { takePage } from "./usagePaging";
import type { ToolCallLog } from "./anthropic";
import type { PlanSite } from "@/lib/billing/plans";
import { isVReaction, type VReaction } from "./reaction";
import { parseStoredCheck, type ReplyCheck } from "./checkLine";

/**
 * Migration 0159: the conversation a row belongs to and the page it came from.
 * Migration 0284: the site it came from (planSiteForHost on the request's Host)
 * and the visitor's country (readCountry; null off Vercel). Required so no
 * writer can leave them out: many paths exist on both sites.
 */
type InConversation = { conversationId?: string | null; pagePath?: string | null; site: PlanSite; country: string | null };

export type RecordChatInteraction = InConversation &
  (
    | { eventType: "launcher_open"; questionId?: null; userId: string | null }
    /** Migration 0159: the templated answer the button gave. */
    | { eventType: "faq_click"; questionId: string; userId: string | null; replyText?: string }
    /** Migration 0145: the text a student typed, already masked (maskPersonal).
     *  Migration 0158: V's reply, where it came from and, for AI, its token use.
     *  Migration 0159: the paths the window made tappable. */
    | {
        eventType: "typed_question";
        message: string;
        userId: string | null;
        /** Migration 0174: the question the student had tapped Ask V on, and the earlier message this replies to. */
        askedQuestionId?: string | null;
        /** Migration 0181: a notes question instead, as notesRefKey (its page is pagePath). */
        askedNotesItem?: string | null;
        replyToId?: string | null;
        /** Migration 0259: the step of that message's explanation it replies to (step chips), 1-based. */
        replyToStep?: number | null;
        /** Migration 0350: V's emoji on the message instead of a reply (lib/chat/reaction.ts). Never with `reply`. */
        vReaction?: VReaction;
        reply?: {
          text: string;
          /**
           * ai_failed (migration 0162): the fixed reply, after an AI answer failed part-way; carries what it spent.
           * board (migration 0286): a stored board answer (lib/chat/boardAnswer.ts); its cost sits on the stored answer.
           */
          source: "ai" | "ai_failed" | "fallback" | "board";
          tokensIn?: number;
          tokensOut?: number;
          /** Migration 0161: input read from / written to the prompt cache. */
          cacheReadTokens?: number;
          cacheWriteTokens?: number;
          /** Migration 0180: the part of the writes kept for an hour. */
          cacheWrite1hTokens?: number;
          links?: string[];
          /** Migration 0167: what V searched for this reply. */
          toolCalls?: ToolCallLog[];
          /** Migration 0373: the check the window holds the steps behind (lib/chat/checkLine.ts). Signed-in AI replies only. */
          check?: ReplyCheck | null;
        };
      }
    /** Migration 0157: one step of the practice-test builder. */
    | { eventType: "builder_step"; step: BuilderStepId; userId: string | null }
    /** Migration 0226: a message V's hourly limit stopped, kept with no reply. */
    | { eventType: "hourly_limit"; message: string; userId: string | null }
    /** Migration 0252: one step tap, coded "<action>:<step>": the step chips (lib/chat/stepChips stepTapCode) since 2026-11-15, "Teach me step by step" before. */
    | { eventType: "step_by_step"; code: string; questionId: string; userId: string }
  );

/**
 * Best effort: a lost telemetry row must never fail the request that carries
 * it. Returns the new row's id (the thumbs buttons need it), null on failure.
 */
export async function recordChatInteraction(
  db: SupabaseClient,
  input: RecordChatInteraction
): Promise<string | null> {
  const reply = input.eventType === "typed_question" ? input.reply : undefined;
  const faqReply = input.eventType === "faq_click" ? input.replyText : undefined;
  const spentTokens = reply && (reply.source === "ai" || reply.source === "ai_failed") ? reply : null;
  try {
    const { data, error } = await db
      .from("chat_interactions")
      .insert({
        reply: reply?.text ?? faqReply ?? null,
        reply_source: reply?.source ?? (faqReply ? "template" : null),
        tokens_in: spentTokens ? (spentTokens.tokensIn ?? null) : null,
        tokens_out: spentTokens ? (spentTokens.tokensOut ?? null) : null,
        cache_read_tokens: spentTokens ? (spentTokens.cacheReadTokens ?? null) : null,
        cache_write_tokens: spentTokens ? (spentTokens.cacheWriteTokens ?? null) : null,
        cache_write_1h_tokens: spentTokens ? (spentTokens.cacheWrite1hTokens ?? null) : null,
        reply_links: reply && reply.links && reply.links.length > 0 ? reply.links.slice(0, 10) : null,
        tool_calls: toolCallsForStorage(reply?.toolCalls),
        tool_results: toolResultsForStorage(reply?.toolCalls),
        // The row's CHECK allows a check only on a signed-in student's AI reply: anything else would lose the row.
        reply_check: reply?.source === "ai" && input.userId ? (reply.check ?? null) : null,
        event_type: input.eventType,
        question_id:
          input.eventType === "faq_click"
            ? input.questionId
            : input.eventType === "builder_step"
              ? input.step
              : input.eventType === "step_by_step"
                ? input.code
                : null,
        message: input.eventType === "typed_question" || input.eventType === "hourly_limit" ? input.message : null,
        asked_question_id:
          input.eventType === "typed_question"
            ? (input.askedQuestionId ?? null)
            : input.eventType === "step_by_step"
              ? input.questionId
              : null,
        asked_notes_item: input.eventType === "typed_question" ? (input.askedNotesItem ?? null) : null,
        reply_to_id: input.eventType === "typed_question" ? (input.replyToId ?? null) : null,
        reply_to_step: input.eventType === "typed_question" && input.replyToId ? (input.replyToStep ?? null) : null,
        v_reaction: input.eventType === "typed_question" && !input.reply ? (input.vReaction ?? null) : null,
        user_id: input.userId,
        conversation_id: input.conversationId ?? null,
        page_path: input.pagePath ?? null,
        site: input.site,
        country: input.country,
      })
      .select("id")
      .single();
    if (error) {
      console.error("recordChatInteraction:", error.message);
      return null;
    }
    return (data?.id as string | undefined) ?? null;
  } catch (err) {
    console.error("recordChatInteraction:", err);
    return null;
  }
}

/** Rows per event type and button/step id, counted in the database (migration 0300): no row limit. */
export async function listChatEventCounts(): Promise<ChatEventCount[]> {
  const { data, error } = await createSupabaseAdminClient().rpc("chat_event_counts");
  if (error) throw new Error(`chat event counts failed: ${error.message}`);
  return ((data ?? []) as { event_type: ChatEventCount["eventType"]; question_id: string | null; n: number }[]).map((r) => ({
    eventType: r.event_type,
    questionId: r.question_id,
    n: r.n,
  }));
}

export type ConversationStats = {
  /** Conversations holding at least one exchange (a question with V's reply). */
  conversations: number;
  helpful: number;
  notHelpful: number;
  /** Late answers written (0160), and how many students have opened theirs. */
  lateAnswers: number;
  lateRead: number;
};

/** One row of conversation totals (migration 0300). */
export async function readConversationStats(): Promise<ConversationStats> {
  const { data, error } = await createSupabaseAdminClient().rpc("chat_conversation_stats").single();
  if (error) throw new Error(`chat conversation stats failed: ${error.message}`);
  const r = data as { conversations: number; helpful: number; not_helpful: number; late_answers: number; late_read: number };
  return {
    conversations: r.conversations,
    helpful: r.helpful,
    notHelpful: r.not_helpful,
    lateAnswers: r.late_answers,
    lateRead: r.late_read,
  };
}

/** Typed questions with V's reply, newest first, before `before` (null = the newest); limit + 1 read to know if older exist. */
export async function listTypedQuestions(opts: {
  before: string | null;
  limit?: number;
}): Promise<{ items: TypedQuestion[]; older: string | null }> {
  const limit = opts.limit ?? 100;
  let q = createSupabaseAdminClient()
    .from("chat_interactions")
    .select("message, created_at, user_id, reply, reply_source")
    .eq("event_type", "typed_question");
  if (opts.before) q = q.lt("created_at", opts.before);
  const { data, error } = await q.order("created_at", { ascending: false }).limit(limit + 1);
  if (error) throw new Error(`list typed questions failed: ${error.message}`);
  const rows = (data ?? []).map(
    (r): TypedQuestion => ({
      text: r.message as string,
      createdAt: r.created_at as string,
      signedIn: r.user_id != null,
      userId: (r.user_id as string | null) ?? null,
      reply: (r.reply as string | null) ?? null,
      replySource: (r.reply_source as TypedQuestion["replySource"]) ?? null,
    })
  );
  return takePage(rows, limit, (r) => r.createdAt);
}

const CONVERSATION_COLUMNS =
  "id, event_type, question_id, created_at, message, reply, reply_source, reply_links, feedback, conversation_id, page_path, user_id, seen_at, tool_calls, asked_question_id, asked_notes_item, reply_to_id, reply_to_step, understood, v_reaction, reply_check, check_pick";

type RawConversationRow = {
  id: string;
  event_type: ConversationRow["eventType"];
  question_id: string | null;
  created_at: string;
  message: string | null;
  reply: string | null;
  reply_source: ConversationRow["replySource"];
  reply_links: string[] | null;
  feedback: number | null;
  conversation_id: string | null;
  page_path: string | null;
  user_id: string | null;
  seen_at: string | null;
  tool_calls: ToolCallLog[] | null;
  asked_question_id: string | null;
  asked_notes_item: string | null;
  reply_to_id: string | null;
  reply_to_step: number | null;
  understood: boolean | null;
  v_reaction: string | null;
  reply_check: unknown;
  check_pick: number | null;
};

function toConversationRow(r: RawConversationRow): ConversationRow & { userId: string | null } {
  return {
    id: r.id,
    eventType: r.event_type,
    questionId: r.question_id,
    createdAt: r.created_at,
    message: r.message,
    reply: r.reply,
    replySource: r.reply_source,
    replyLinks: r.reply_links,
    feedback: r.feedback,
    conversationId: r.conversation_id,
    pagePath: r.page_path,
    signedIn: r.user_id != null,
    seenAt: r.seen_at,
    toolCalls: r.tool_calls,
    askedQuestionId: r.asked_question_id,
    askedNotesItem: r.asked_notes_item,
    replyToId: r.reply_to_id,
    replyToStep: r.reply_to_step,
    understood: r.understood,
    vReaction: isVReaction(r.v_reaction) ? r.v_reaction : null,
    check: parseStoredCheck(r.reply_check),
    checkPick: r.check_pick,
    userId: r.user_id,
  };
}

/** The newest rows of one conversation (a conversation stays well under this). */
export async function readConversation(
  db: SupabaseClient,
  conversationId: string,
  limit = 60
): Promise<(ConversationRow & { userId: string | null })[]> {
  const { data, error } = await db
    .from("chat_interactions")
    .select(CONVERSATION_COLUMNS)
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) {
    console.error("readConversation:", error.message);
    return [];
  }
  return ((data ?? []) as RawConversationRow[]).map(toConversationRow);
}

/**
 * V may remember a conversation only if it is this person's: every signed-in
 * row in it must be theirs. A conversation started signed out and continued
 * after signing in is still theirs.
 */
export function conversationBelongsTo(
  rows: readonly { userId: string | null }[],
  userId: string | null
): boolean {
  return rows.every((r) => r.userId === null || r.userId === userId);
}

/** A signed-in student's latest conversation, for their history on another device. */
export async function readLatestConversation(
  db: SupabaseClient,
  userId: string
): Promise<(ConversationRow & { userId: string | null })[]> {
  const { data, error } = await db
    .from("chat_interactions")
    .select("conversation_id")
    .eq("user_id", userId)
    .not("conversation_id", "is", null)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error || !data?.conversation_id) {
    if (error) console.error("readLatestConversation:", error.message);
    return [];
  }
  return readConversation(db, data.conversation_id as string);
}

/**
 * The student's Yes or No to "Did you understand?" under one AI reply
 * (migration 0182). Ownership as for the thumbs below. False when no row matched.
 */
export type UnderstoodReply = {
  toolCalls: ToolCallLog[] | null;
  message: string | null;
  askedQuestionId: string | null;
};

/** Saves the answer and returns what the reply explained (for a No's question,
 *  lib/chat/understood notUnderstoodQuestionId), or null when no row matched. */
export async function setReplyUnderstood(
  db: SupabaseClient,
  input: { id: string; conversationId: string; userId: string | null; value: boolean }
): Promise<UnderstoodReply | null> {
  let q = db
    .from("chat_interactions")
    .update({ understood: input.value, understood_at: new Date().toISOString() })
    .eq("id", input.id)
    .eq("conversation_id", input.conversationId)
    .eq("reply_source", "ai");
  q = input.userId ? q.or(`user_id.is.null,user_id.eq.${input.userId}`) : q.is("user_id", null);
  const { data, error } = await q.select("tool_calls, message, asked_question_id");
  if (error) {
    console.error("setReplyUnderstood:", error.message);
    return null;
  }
  const rows = (data ?? []) as { tool_calls: ToolCallLog[] | null; message: string | null; asked_question_id: string | null }[];
  if (rows.length !== 1) return null;
  const r = rows[0];
  return { toolCalls: Array.isArray(r.tool_calls) ? r.tool_calls : null, message: r.message, askedQuestionId: r.asked_question_id };
}

/** A check's pick as kept on its reply (0373): `first` is false when an earlier tap had already been kept. */
export type CheckedReply = {
  check: ReplyCheck;
  pick: number;
  first: boolean;
  toolCalls: ToolCallLog[] | null;
  message: string | null;
  askedQuestionId: string | null;
};

const CHECKED_COLUMNS = "reply_check, check_pick, tool_calls, message, asked_question_id";
type CheckedRow = {
  reply_check: unknown;
  check_pick: number | null;
  tool_calls: ToolCallLog[] | null;
  message: string | null;
  asked_question_id: string | null;
};

function checkedReply(r: CheckedRow, first: boolean): CheckedReply | null {
  const check = parseStoredCheck(r.reply_check);
  if (!check || r.check_pick === null) return null;
  return {
    check,
    pick: r.check_pick,
    first,
    toolCalls: Array.isArray(r.tool_calls) ? r.tool_calls : null,
    message: r.message,
    askedQuestionId: r.asked_question_id,
  };
}

/**
 * Keeps the student's pick on the check of their own reply (0373). The first
 * tap wins: a later one changes nothing and gets the kept pick back. Null when
 * the reply is not theirs, has no check, or the database failed.
 */
export async function setReplyCheckPick(
  db: SupabaseClient,
  input: { id: string; userId: string; pick: number }
): Promise<CheckedReply | null> {
  const { data, error } = await db
    .from("chat_interactions")
    .update({ check_pick: input.pick, check_at: new Date().toISOString() })
    .eq("id", input.id)
    .eq("user_id", input.userId)
    .not("reply_check", "is", null)
    .is("check_at", null)
    .select(CHECKED_COLUMNS);
  if (error) {
    console.error("setReplyCheckPick:", error.message);
    return null;
  }
  const rows = (data ?? []) as CheckedRow[];
  if (rows.length === 1) return checkedReply(rows[0], true);
  // Nothing updated: picked already, or not theirs.
  const kept = await db
    .from("chat_interactions")
    .select(CHECKED_COLUMNS)
    .eq("id", input.id)
    .eq("user_id", input.userId)
    .not("check_at", "is", null)
    .maybeSingle();
  if (kept.error) {
    console.error("setReplyCheckPick:", kept.error.message);
    return null;
  }
  return kept.data ? checkedReply(kept.data as CheckedRow, false) : null;
}

/** The reply a thumbs landed on: a board answer's thumbs down reaches the report queue (0286). */
export type RatedReply = { source: "ai" | "board"; askedQuestionId: string | null; reply: string | null };

/**
 * Thumbs up (1), down (-1) or cleared (null) on one AI reply or board answer.
 * Proof of ownership is the conversation id the device holds, and the account
 * when the row was written signed in. Null when no row matched.
 */
export async function setReplyFeedback(
  db: SupabaseClient,
  input: { id: string; conversationId: string; userId: string | null; value: 1 | -1 | null }
): Promise<RatedReply | null> {
  let q = db
    .from("chat_interactions")
    .update({ feedback: input.value, feedback_at: input.value === null ? null : new Date().toISOString() })
    .eq("id", input.id)
    .eq("conversation_id", input.conversationId)
    .in("reply_source", ["ai", "board"]);
  q = input.userId ? q.or(`user_id.is.null,user_id.eq.${input.userId}`) : q.is("user_id", null);
  const { data, error } = await q.select("reply_source, asked_question_id, reply");
  if (error) {
    console.error("setReplyFeedback:", error.message);
    return null;
  }
  const rows = (data ?? []) as { reply_source: "ai" | "board"; asked_question_id: string | null; reply: string | null }[];
  if (rows.length !== 1) return null;
  return { source: rows[0].reply_source, askedQuestionId: rows[0].asked_question_id, reply: rows[0].reply };
}

/** Every row that belongs to a conversation, newest first, paged under the 1000-row cap. */
export async function listConversationRows(limit = 10000): Promise<ConversationRow[]> {
  const db = createSupabaseAdminClient();
  const PAGE = 1000;
  const out: ConversationRow[] = [];
  for (let from = 0; from < limit; from += PAGE) {
    const to = Math.min(from + PAGE, limit) - 1;
    const { data, error } = await db
      .from("chat_interactions")
      .select(CONVERSATION_COLUMNS)
      .not("conversation_id", "is", null)
      .in("event_type", ["typed_question", "faq_click", "v_followup"])
      .order("created_at", { ascending: false })
      .range(from, to);
    if (error) throw new Error(`list conversation rows failed: ${error.message}`);
    const rows = (data ?? []) as RawConversationRow[];
    out.push(...rows.map(toConversationRow));
    if (rows.length < to - from + 1) break;
  }
  return out;
}

/**
 * The newest conversations by their last exchange, before `before` (null = the
 * newest), each with all its rows (migration 0300): only the ones shown are read.
 */
export async function listConversationPage(opts: {
  before: string | null;
  limit?: number;
}): Promise<{ conversations: Conversation[]; older: string | null }> {
  const limit = opts.limit ?? 100;
  const db = createSupabaseAdminClient();
  const { data, error } = await db.rpc("chat_conversation_page", { p_before: opts.before, p_limit: limit + 1 });
  if (error) throw new Error(`chat conversation page failed: ${error.message}`);
  const page = takePage((data ?? []) as { conversation_id: string; last_at: string }[], limit, (r) => r.last_at);
  const ids = page.items.map((r) => r.conversation_id);
  if (ids.length === 0) return { conversations: [], older: null };

  // At most 100 ids in the URL, and their rows paged under the 1000-row cap.
  const PAGE = 1000;
  const rows: ConversationRow[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data: chunk, error: rowsError } = await db
      .from("chat_interactions")
      .select(CONVERSATION_COLUMNS)
      .in("conversation_id", ids)
      .in("event_type", ["typed_question", "faq_click", "v_followup"])
      .order("created_at", { ascending: false })
      .order("id")
      .range(from, from + PAGE - 1);
    if (rowsError) throw new Error(`chat conversation rows failed: ${rowsError.message}`);
    const batch = (chunk ?? []) as RawConversationRow[];
    rows.push(...batch.map(toConversationRow));
    if (batch.length < PAGE) break;
  }
  return { conversations: groupConversations(rows), older: page.older };
}

/**
 * The student opened V with a late answer (0160) waiting: mark it read. Only
 * their own, only once (the first opening is the one worth knowing).
 */
export async function markFollowupsSeen(
  db: SupabaseClient,
  input: { userId: string; conversationId: string }
): Promise<number> {
  const { data, error } = await db
    .from("chat_interactions")
    .update({ seen_at: new Date().toISOString() })
    .eq("user_id", input.userId)
    .eq("conversation_id", input.conversationId)
    .eq("event_type", "v_followup")
    .is("seen_at", null)
    .select("id");
  if (error) {
    console.error("markFollowupsSeen:", error.message);
    return 0;
  }
  return (data ?? []).length;
}

/** The conversation holding a student's newest UNREAD late answer (0160), if any. */
export async function readUnreadFollowupConversation(
  db: SupabaseClient,
  userId: string
): Promise<(ConversationRow & { userId: string | null })[]> {
  const { data, error } = await db
    .from("chat_interactions")
    .select("conversation_id")
    .eq("user_id", userId)
    .eq("event_type", "v_followup")
    .is("seen_at", null)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error || !data?.conversation_id) {
    if (error) console.error("readUnreadFollowupConversation:", error.message);
    return [];
  }
  return readConversation(db, data.conversation_id as string);
}

type AiUsageRow = {
  day: string;
  answers: number;
  failed: number;
  tokens_in: number;
  tokens_out: number;
  cache_read_tokens: number;
  cache_write_tokens: number;
  // Absent until migration 0180 is applied: 0, as no 1-hour write was stored before it.
  cache_write_1h_tokens?: number;
};

/** V's AI use per India-time day, summed in the database (migration 0162): one row a day, no row limit. Null when unreadable. */
export async function listAiUsageByDay(): Promise<AiUsageDay[] | null> {
  const { data, error } = await createSupabaseAdminClient().rpc("chat_ai_usage_by_day");
  if (error) {
    console.error("listAiUsageByDay:", error.message);
    return null;
  }
  return ((data ?? []) as AiUsageRow[]).map((r) => ({
    day: r.day,
    answers: r.answers,
    failed: r.failed,
    tokensIn: Number(r.tokens_in),
    tokensOut: Number(r.tokens_out),
    cacheReadTokens: Number(r.cache_read_tokens),
    cacheWriteTokens: Number(r.cache_write_tokens),
    cacheWrite1hTokens: Number(r.cache_write_1h_tokens ?? 0),
  }));
}
