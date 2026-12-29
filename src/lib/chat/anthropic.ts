/**
 * Transport for V's AI answers. Raw fetch, no SDK: one endpoint and one small
 * tool loop don't justify @anthropic-ai/sdk under CLAUDE.md's dependency rule
 * ("prefer native APIs; every new dependency must be justified by a clear
 * capability gap"). Mirrors src/lib/email/resend.ts: key read from process.env
 * at CALL time (never module scope), never throws, returns a result type.
 *
 * NOT marked "server-only" for the same reason as resend.ts: belongs to route
 * handlers only, by convention, not by import restriction.
 *
 * 2026-10-15: Haiku 5.5 at low effort (chat does well at low; $0.10/$0.50 per
 * million tokens), plus V's tools, run here for at most MAX_TOOL_ROUNDS.
 *
 * 2026-10-16 prompt caching: the tools and the fixed instructions (`system`)
 * are marked for Anthropic's 5-minute cache, so a re-read costs a tenth of the
 * price (a first read in a quiet spell costs a quarter extra). The second call
 * of a chapter search always hits it, and students' follow-ups come in bursts.
 * Anything that changes per question goes in `systemTail`, AFTER the mark,
 * or it would make every request a miss.
 *
 * 2026-10-23 the 1-hour cache: the 5-minute one was written afresh for 58 of
 * 127 answers in a day, 39 of them 5-60 minutes after the previous answer. An
 * hour-long write costs 2x the input price instead of 1.25x, but those 39 turn
 * into reads at a tenth. 1-hour writes are counted apart (`cacheWrite1hTokens`,
 * migration 0180) because they are priced apart.
 * Spec: tests/chat-ask-v.test.ts.
 */
const ENDPOINT = "https://api.anthropic.com/v1/messages";
export const V_MODEL = "claude-haiku-5-5";
// Room for the reply plus Haiku 5.5's adaptive thinking, which counts against it.
const MAX_TOKENS = 2000;
// 4 since 2026-12-28: read the question, look for its drawing, draw it, correct it once.
const MAX_TOOL_ROUNDS = 4;

/**
 * V's board answers (2026-11-24, lib/chat/boardAnswer.ts) are written once per
 * question and then served to every student as stored, so they use the stronger
 * model: about $0.04 an answer, against Haiku's fraction of a cent on every
 * chat reply. Low effort: the job is cutting and laying out a solution we
 * already have, not solving.
 */
export const BOARD_ANSWER_MODEL = "claude-opus-5-5";
const BOARD_MAX_TOKENS = 8000;
// A photo read: up to 3 questions with options, plus Haiku's thinking (Step 0 used at most ~900).
const PHOTO_MAX_TOKENS = 4000;
// On a policy decline the API re-runs the request on a fallback model it picks (beta, opt-in).
const FALLBACK_BETA = "server-side-fallback-2026-07-01";

export type OnceResult =
  | { ok: true; text: string; model: string; tokensIn: number; tokensOut: number }
  | { ok: false; error: string };

/** One request, no tools, no cache: a board answer. Never throws. */
export async function generateOnce(input: { system: string; user: string }): Promise<OnceResult> {
  let apiKey: string;
  try {
    ({ apiKey } = chatEnv());
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-beta": FALLBACK_BETA,
      },
      body: JSON.stringify({
        model: BOARD_ANSWER_MODEL,
        max_tokens: BOARD_MAX_TOKENS,
        output_config: { effort: "low" },
        fallbacks: "default",
        system: input.system,
        messages: [{ role: "user", content: input.user }],
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      return { ok: false, error: `Anthropic API ${res.status}: ${body.slice(0, 300)}` };
    }
    const data = (await res.json()) as ApiResponse & { model?: string };
    if (data.stop_reason === "refusal") return { ok: false, error: "model refused" };
    if (data.stop_reason === "max_tokens") return { ok: false, error: "cut off at max_tokens" };
    const text = (data.content ?? [])
      .filter((b): b is { type: "text"; text: string } => b.type === "text" && typeof b.text === "string")
      .map((b) => b.text)
      .join("")
      .trim();
    if (!text) return { ok: false, error: `no text (stop_reason ${data.stop_reason ?? "none"})` };
    return {
      ok: true,
      text,
      // The model that answered: a fallback, when one ran.
      model: data.model ?? BOARD_ANSWER_MODEL,
      tokensIn: (data.usage?.input_tokens ?? 0) + (data.usage?.cache_read_input_tokens ?? 0) + (data.usage?.cache_creation_input_tokens ?? 0),
      tokensOut: data.usage?.output_tokens ?? 0,
    };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

export type PhotoReadResult =
  | { ok: true; text: string; tokensIn: number; tokensOut: number }
  | { ok: false; error: string; tokensIn: number; tokensOut: number };

/**
 * Photo questions (0364, lib/chat/photo.ts): Haiku copies the question in a
 * photo out as JSON, to PHOTO_READ_SCHEMA. Low effort, as tested in Step 0
 * (19 photos read right at about $0.0003 each). No fallback model: Haiku has
 * none, and a refused read is just a failed one. Never throws.
 */
export async function readQuestionPhoto(input: {
  base64: string;
  mediaType: string;
  system: string;
  schema: object;
}): Promise<PhotoReadResult> {
  let apiKey: string;
  try {
    ({ apiKey } = chatEnv());
  } catch (e) {
    return { ok: false, error: (e as Error).message, tokensIn: 0, tokensOut: 0 };
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: V_MODEL,
        max_tokens: PHOTO_MAX_TOKENS,
        output_config: { effort: "low", format: { type: "json_schema", schema: input.schema } },
        system: input.system,
        messages: [
          {
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: input.mediaType, data: input.base64 } },
              { type: "text", text: "Copy out the question(s) in this photo." },
            ],
          },
        ],
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      return { ok: false, error: `Anthropic API ${res.status}: ${body.slice(0, 300)}`, tokensIn: 0, tokensOut: 0 };
    }
    const data = (await res.json()) as ApiResponse;
    const tokensIn = (data.usage?.input_tokens ?? 0) + (data.usage?.cache_read_input_tokens ?? 0) + (data.usage?.cache_creation_input_tokens ?? 0);
    const tokensOut = data.usage?.output_tokens ?? 0;
    if (data.stop_reason === "refusal") return { ok: false, error: "model refused", tokensIn, tokensOut };
    if (data.stop_reason === "max_tokens") return { ok: false, error: "cut off at max_tokens", tokensIn, tokensOut };
    const text = (data.content ?? [])
      .filter((b): b is { type: "text"; text: string } => b.type === "text" && typeof b.text === "string")
      .map((b) => b.text)
      .join("")
      .trim();
    if (!text) return { ok: false, error: `no text (stop_reason ${data.stop_reason ?? "none"})`, tokensIn, tokensOut };
    return { ok: true, text, tokensIn, tokensOut };
  } catch (e) {
    return { ok: false, error: (e as Error).message, tokensIn: 0, tokensOut: 0 };
  }
}

export function chatEnv(): { apiKey: string } {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");
  return { apiKey };
}

export type VTool = {
  name: string;
  description: string;
  input_schema: Record<string, unknown>;
  /** Returns the text the model reads back. */
  run: (input: unknown) => Promise<string>;
  /** Keep the start of what it returned with the reply (migration 0167). Off for a student's own results. */
  logResult?: boolean;
};

/**
 * One tool call, kept with the reply (migration 0167) so a "not found" can be explained.
 * `fullResult` (2026-12-21) is a longer start of the same result, stored apart in
 * `tool_results` (0363), never in `tool_calls`, which V reads back on every message.
 */
export type ToolCallLog = { name: string; input: unknown; result?: string; fullResult?: string };

/** The start of a tool's result that is kept: a search's first lines say what it found. */
const LOGGED_RESULT_CHARS = 300;
/** Enough to see whether a number V wrote came from the tool (300 could not show "asked 9 times"). */
const FULL_RESULT_CHARS = 2000;

export type AskVResult =
  | {
      ok: true;
      reply: string;
      /** Input at full price (not read from or written to the cache). */
      tokensIn: number;
      tokensOut: number;
      /** Input read from the cache (a tenth of the price) and written to it (a quarter extra). */
      cacheReadTokens: number;
      cacheWriteTokens: number;
      /** The part of `cacheWriteTokens` written for an hour: twice the input price. */
      cacheWrite1hTokens: number;
      toolCalls: ToolCallLog[];
    }
  /** Failed after `tokensIn`... were already spent (and billed) on earlier rounds: 0 when nothing came back. */
  | {
      ok: false;
      error: string;
      tokensIn: number;
      tokensOut: number;
      cacheReadTokens: number;
      cacheWriteTokens: number;
      cacheWrite1hTokens: number;
      toolCalls: ToolCallLog[];
    };

type ContentBlock =
  | { type: "text"; text?: string }
  | { type: "tool_use"; id: string; name: string; input: unknown }
  | { type: string; [k: string]: unknown };

type ApiResponse = {
  stop_reason?: string;
  content?: ContentBlock[];
  usage?: {
    input_tokens?: number;
    output_tokens?: number;
    cache_read_input_tokens?: number;
    cache_creation_input_tokens?: number;
    cache_creation?: { ephemeral_5m_input_tokens?: number; ephemeral_1h_input_tokens?: number };
  };
};

// "system" is a mid-conversation operator note (Haiku 5.5 takes it with no beta), kept after the cache mark.
type Message = { role: "user" | "assistant" | "system"; content: unknown };

/**
 * One answer. The system prompt carries every fact;  carries the
 * conversation so far (read from the database by the route, never the device).
 * The model may call a tool; its result goes back and the model answers.
 */
export async function askV(input: {
  /** The fixed instructions, the same for every question: cached. */
  system: string;
  /**
   * The signed-in student's brief (lib/chat/studentBrief.ts, 2026-12-26): the same across one student's tool rounds
   * and follow-ups, so it is cached per student on its own 5-minute mark, after the fixed instructions.
   */
  studentBrief?: string | null;
  /** What changes per question (the page, signed out or not): sent after the cache mark. */
  systemTail?: string;
  message: string;
  tools: readonly VTool[];
  /** Earlier exchanges of this conversation, oldest first (lib/chat/conversation modelHistory). */
  history?: readonly { role: "user" | "assistant"; content: string }[];
  /**
   * A note for this turn alone, sent as a system message straight after the student's message, where the
   * model reads it last (facts.ts tapTurnNote, 2026-11-24). It sits after every cache mark, so it costs no cache.
   */
  turnNote?: string | null;
}): Promise<AskVResult> {
  let tokensIn = 0;
  let tokensOut = 0;
  let cacheReadTokens = 0;
  let cacheWriteTokens = 0;
  let cacheWrite1hTokens = 0;
  const toolCalls: ToolCallLog[] = [];
  // Words written in the same turn as a tool call: the reply, when the last turn has none.
  let earlierText = "";
  // Every failure carries what was already spent: a failed second round still billed the first.
  const fail = (error: string): AskVResult => ({
    ok: false,
    error,
    tokensIn,
    tokensOut,
    cacheReadTokens,
    cacheWriteTokens,
    cacheWrite1hTokens,
    toolCalls,
  });

  let apiKey: string;
  try {
    ({ apiKey } = chatEnv());
  } catch (e) {
    return fail((e as Error).message);
  }

  const toolDefs = input.tools.map(({ name, description, input_schema }) => ({ name, description, input_schema }));
  const messages: Message[] = [
    ...(input.history ?? []),
    { role: "user", content: input.message },
    ...(input.turnNote ? [{ role: "system" as const, content: input.turnNote }] : []),
  ];
  const system = [
    { type: "text", text: input.system, cache_control: { type: "ephemeral", ttl: "1h" } },
    ...(input.studentBrief ? [{ type: "text", text: input.studentBrief, cache_control: { type: "ephemeral" } }] : []),
    ...(input.systemTail ? [{ type: "text", text: input.systemTail }] : []),
  ];

  try {
    for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: V_MODEL,
          max_tokens: MAX_TOKENS,
          output_config: { effort: "low" },
          system,
          tools: toolDefs,
          // The last round must answer: a call there would lose the whole reply (a figure corrected late, 2026-12-28).
          ...(round === MAX_TOOL_ROUNDS && toolDefs.length > 0 ? { tool_choice: { type: "none" } } : {}),
          messages,
        }),
      });

      if (!res.ok) {
        const body = await res.text().catch(() => "");
        return fail(`Anthropic API ${res.status}: ${body.slice(0, 300)}`);
      }

      const data = (await res.json()) as ApiResponse;
      tokensIn += data.usage?.input_tokens ?? 0;
      tokensOut += data.usage?.output_tokens ?? 0;
      cacheReadTokens += data.usage?.cache_read_input_tokens ?? 0;
      cacheWriteTokens += data.usage?.cache_creation_input_tokens ?? 0;
      cacheWrite1hTokens += data.usage?.cache_creation?.ephemeral_1h_input_tokens ?? 0;
      const content = data.content ?? [];
      const text = content
        .filter((b): b is { type: "text"; text: string } => b.type === "text" && typeof b.text === "string")
        .map((b) => b.text)
        .join("")
        .trim();

      if (data.stop_reason === "tool_use") {
        if (text) earlierText = text;
        if (round === MAX_TOOL_ROUNDS) break;
        const calls = content.filter(
          (b): b is { type: "tool_use"; id: string; name: string; input: unknown } => b.type === "tool_use"
        );
        const results = await Promise.all(
          calls.map(async (call) => {
            const tool = input.tools.find((t) => t.name === call.name);
            const log: ToolCallLog = { name: call.name, input: call.input };
            toolCalls.push(log);
            if (!tool) return { type: "tool_result", tool_use_id: call.id, content: "Unknown tool", is_error: true };
            try {
              const content = await tool.run(call.input);
              if (tool.logResult) {
                log.result = content.slice(0, LOGGED_RESULT_CHARS);
                log.fullResult = content.slice(0, FULL_RESULT_CHARS);
              }
              return { type: "tool_result", tool_use_id: call.id, content };
            } catch (e) {
              return { type: "tool_result", tool_use_id: call.id, content: (e as Error).message, is_error: true };
            }
          })
        );
        messages.push({ role: "assistant", content }, { role: "user", content: results });
        continue;
      }

      if (data.stop_reason === "refusal") return fail("model refused");

      // 2026-12-29: V answered and called send_feedback in one turn, then had nothing to add; the student got the
      // stock "let me get back to you" line (2 of 43 send_feedback replies in 30 days).
      const reply = text || earlierText;
      if (!reply) return fail(`no text (stop_reason ${data.stop_reason ?? "none"})`);
      return { ok: true, reply, tokensIn, tokensOut, cacheReadTokens, cacheWriteTokens, cacheWrite1hTokens, toolCalls };
    }
    return fail(`still calling tools after ${MAX_TOOL_ROUNDS} rounds`);
  } catch (e) {
    return fail((e as Error).message);
  }
}
