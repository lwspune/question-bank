/**
 * One AI answer from V: build its context, send the message with V's memory
 * and, when the student pressed Reply, the exchange they replied to, then keep
 * only the links V was given. The reply comes back with its links made plain.
 *
 * Shared by POST /api/chat/typed and V's test runner (scripts/chat/eval/run.ts,
 * V_SPEC.md, 2026-10-22), so a test replays the same path a student's
 * question takes. Each caller passes its own data sources: the route the
 * student's login, the runner stand-ins that write nothing.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { plusLinks } from "@/lib/plus/brief";
import { loadVContext } from "./context";
import { askV, type AskVResult } from "./anthropic";
import { tapTurnNote } from "./facts";
import { allowedReplyLinks, plainLinks, plainQuotes } from "./replyLinks";
import { earlierLinks, forModel, lastQuestionAbout, type ModelTurn } from "./conversation";
import { splitHiddenLines, type RawCheck } from "./checkLine";

export type VContextOptions = NonNullable<Parameters<typeof loadVContext>[1]>;

export async function answerWithV(input: {
  anon: SupabaseClient;
  context: VContextOptions;
  /** The message as stored (masked); what V is told about a Reply goes in `replyTo`. */
  message: string;
  /** replyContext(target) when the student replied to an earlier exchange, else null. */
  replyTo: string | null;
  history: ModelTurn[];
  /** Slips are kept (chat_settings.remember_slip, 0355): V's answer to the working ends with a hidden Slip line. */
  askSlip?: boolean;
  /** Checks are on for this student (lib/chat/checkLine checksOn, signed in): V may end an explanation or hint with a check. */
  checks?: boolean;
  /** The window will offer three basics after this reply's opening line (lib/basics/check, 0398). */
  basicsOffer?: boolean;
  /** What the window just asked them on the basics (lib/basics/check basicsNote), told to V before their message. */
  basicsNote?: string | null;
  /** The signed-in student's brief (lib/chat/studentBrief.ts), when chat_settings.student_brief gives them one. */
  studentBrief?: string | null;
}): Promise<AskVResult & { links: string[]; slip?: string | null; rawCheck?: RawCheck | null }> {
  // The links V gave earlier in this chat (2026-12-10): V is told them and may link them again.
  const ctx = await loadVContext(input.anon, {
    ...input.context,
    earlierLinks: earlierLinks(input.history),
    checks: input.checks === true,
  });
  const result = await askV({
    system: ctx.system,
    studentBrief: input.studentBrief ?? null,
    systemTail: ctx.systemTail,
    message: [input.replyTo, input.basicsNote, input.message].filter(Boolean).join("\n\n"),
    tools: ctx.tools,
    history: forModel(input.history),
    turnNote: tapTurnNote({
      questionId: input.context.question?.id ?? null,
      message: input.message,
      followsUp: Boolean(input.context.followsUp),
      working: input.context.question?.working === true,
      chose: input.context.question?.chose ?? null,
      askSlip: input.askSlip === true,
      slip: input.context.question?.slip ?? null,
      lastAbout: lastQuestionAbout(input.history),
      replying: input.replyTo !== null,
      checks: input.checks === true,
      basicsOffer: input.basicsOffer === true,
    }),
  });
  if (!result.ok) return { ...result, links: [] };
  // A Slip line is always taken off (step 4, lib/chat/rememberSlip.ts); it is kept only from an answer to the working.
  // So are the check lines (0373, lib/chat/checkLine.ts): the caller decides whether the window shows the check.
  const { text, slip, rawCheck } = splitHiddenLines(result.reply);
  const reply = plainLinks(plainQuotes(text));
  return {
    ...result,
    reply,
    links: allowedReplyLinks(reply, new Set([...ctx.allowedPaths, ...plusLinks(input.studentBrief)])),
    slip: input.askSlip && input.context.question?.working ? slip : null,
    rawCheck: input.checks ? rawCheck : null,
  };
}
