/**
 * Migration 0286: V's board answers. A question's board answer is stored once
 * (question_board_answers, service role only), and each one a student sees is
 * a typed_question row with reply_source 'board', which takes the thumbs like
 * an AI reply and carries no token counts (those sit on the stored answer).
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { recordChatInteraction, setReplyFeedback } from "@/lib/chat/interactionsAdmin";
import { solutionHash } from "@/lib/chat/boardAnswer";
import { testRunId } from "./helpers/runId";
import { SEED_CONTENT_HASH_PREFIX } from "./helpers/testdb";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

describe.skipIf(!HAS_ENV)("V's board answers (0286)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let questionId: string;
  const tag = `board-test-${testRunId()}`;
  const conversationId = randomUUID();

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    // A seed question (another file's fixture can be deleted mid-run, tests/test-db-sharing.test.ts),
    // and one with no board answer yet, so the cleanup deletes only ours.
    const { data: taken } = await admin.from("question_board_answers").select("question_id");
    const skip = new Set(((taken ?? []) as { question_id: string }[]).map((r) => r.question_id));
    const { data } = await admin.from("questions").select("id").like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`).limit(50);
    questionId = ((data ?? []) as { id: string }[]).find((r) => !skip.has(r.id))!.id;
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("chat_interactions").delete().eq("conversation_id", conversationId);
    if (questionId) await admin.from("question_board_answers").delete().eq("question_id", questionId);
  });

  const row = (over: Record<string, unknown> = {}) => ({
    question_id: questionId,
    answer: `${tag}\nGiven: a.\nProof\n1. Take O as origin.`,
    marks: 4,
    solution_hash: solutionHash("solution"),
    model: "claude-opus-5-5",
    tokens_in: 900,
    tokens_out: 400,
    ...over,
  });

  it("stores one answer per question, and refuses a second", async () => {
    expect((await admin.from("question_board_answers").insert(row())).error).toBeNull();
    expect((await admin.from("question_board_answers").insert(row())).error).not.toBeNull();
  });

  it("refuses a bad hash, out-of-range marks, and an answer past the chat's limit", async () => {
    const other = { question_id: randomUUID() };
    expect((await admin.from("question_board_answers").insert(row({ ...other, solution_hash: "abc" }))).error).not.toBeNull();
    expect((await admin.from("question_board_answers").insert(row({ ...other, marks: 0 }))).error).not.toBeNull();
    expect((await admin.from("question_board_answers").insert(row({ ...other, answer: "x".repeat(3801) }))).error).not.toBeNull();
  });

  it("is invisible to a visitor: only the server reads it", async () => {
    const { data } = await anon.from("question_board_answers").select("question_id").eq("question_id", questionId);
    expect(data ?? []).toEqual([]);
  });

  it("records a board answer a student saw, which takes a thumbs down", async () => {
    const id = await recordChatInteraction(admin, {
      eventType: "typed_question",
      site: "pyqvault",
      country: null,
      message: "Write it for the board.",
      userId: null,
      conversationId,
      askedQuestionId: questionId,
      reply: { text: `${tag} Given: a.`, source: "board" },
    });
    expect(id).not.toBeNull();
    const fb = await setReplyFeedback(admin, { id: id!, conversationId, userId: null, value: -1 });
    expect(fb).toEqual({ source: "board", askedQuestionId: questionId, reply: `${tag} Given: a.` });
  });

  it("refuses token counts on a board row: the answer's cost is on the stored answer", async () => {
    const { error } = await admin.from("chat_interactions").insert({
      event_type: "typed_question",
      message: "Write it for the board.",
      reply: `${tag} x`,
      reply_source: "board",
      tokens_in: 10,
      tokens_out: 10,
      conversation_id: conversationId,
      site: "pyqvault",
    });
    expect(error).not.toBeNull();
  });
});
