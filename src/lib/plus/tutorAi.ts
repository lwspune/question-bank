/**
 * The one AI call V+ makes (0403): the student's working in, a reply to
 * TUTOR_SCHEMA out. Raw fetch as in lib/chat/anthropic.ts, key read at call
 * time, never throws. Route handlers only. Spec: tests/plus-tutor-ai.test.ts.
 */
import { chatEnv } from "@/lib/chat/anthropic";
import { TUTOR_MODEL, TUTOR_SCHEMA } from "./tutor";

/** Thinking counts against it. */
const MAX_TOKENS = 8000;
/** The server and CloudFront both give up at 60 s: the student is told before that. */
const WAIT_MS = 45_000;

export type AskInput = { system: string; text: string; photo: { base64: string; mediaType: string } | null; /** The question's own figure, at its public address. */ figure: string | null };
export type AskResult = { text: string | null; error: string | null; model: string; tokensIn: number; tokensOut: number };

type ApiReply = {
  model?: string;
  stop_reason?: string;
  content?: { type: string; text?: string }[];
  usage?: { input_tokens?: number; output_tokens?: number; cache_read_input_tokens?: number; cache_creation_input_tokens?: number };
};

export async function askTutor(i: AskInput): Promise<AskResult> {
  if (isFake()) return new Promise((done) => setTimeout(() => done(fakeReply(i)), 1000));
  const failed = (error: string): AskResult => ({ text: null, error, model: TUTOR_MODEL, tokensIn: 0, tokensOut: 0 });
  try {
    const { apiKey } = chatEnv();
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: AbortSignal.timeout(WAIT_MS),
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-beta": "server-side-fallback-2026-07-01",
      },
      body: JSON.stringify({
        model: TUTOR_MODEL,
        max_tokens: MAX_TOKENS,
        output_config: { effort: "medium", format: { type: "json_schema", schema: TUTOR_SCHEMA } },
        // A wrongly declined request is run again on a model the API picks.
        fallbacks: "default",
        system: i.system,
        messages: [
          {
            role: "user",
            content: [
              ...(i.figure ? [{ type: "text", text: "The question's figure:" }, { type: "image", source: { type: "url", url: i.figure } }] : []),
              ...(i.photo ? [{ type: "text", text: "The student's photo:" }, { type: "image", source: { type: "base64", media_type: i.photo.mediaType, data: i.photo.base64 } }] : []),
              { type: "text", text: i.text },
            ],
          },
        ],
      }),
    });
    if (!res.ok) return failed(`Anthropic API ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
    const data = (await res.json()) as ApiReply;
    const u = data.usage ?? {};
    const spent = { model: data.model ?? TUTOR_MODEL, tokensIn: (u.input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0), tokensOut: u.output_tokens ?? 0 };
    // refusal, max_tokens and schema_enforcement_failed all come back as 200.
    if (data.stop_reason !== "end_turn") return { text: null, error: `stopped: ${data.stop_reason ?? "no reason"}`, ...spent };
    const text = (data.content ?? []).flatMap((b) => (b.type === "text" && b.text ? [b.text] : [])).join("").trim();
    return text ? { text, error: null, ...spent } : { text: null, error: "no text", ...spent };
  } catch (e) {
    return failed(e instanceof Error ? e.message : String(e));
  }
}

/** For working on the screens without paying: set by hand on a developer's machine, and dead in production. */
const isFake = () => process.env.V_PLUS_FAKE_AI === "1" && process.env.NODE_ENV !== "production";

function fakeReply(i: AskInput): AskResult {
  const left = Number(/Replies left after this one: (\d)/.exec(i.text)?.[1] ?? 0);
  const teach = i.text.includes("THE NOTE THEY ARE READING");
  const say = teach
    ? ["Say you walk 3 steps east and then 4 steps north. How far are you from where you began?", "Close. Draw the two walks as two sides of a triangle. Which side is the distance you want?", "Yes, that is it. The distance is the third side."]
    : ["Look at your second line. You took the square of the sum as the sum of the squares. What does \\((a+b)^2\\) open out to?", "Nearly. There are three terms, not two. Which one is missing from your line?", "Yes, that was the missing term. Put it in, and carry it through to the end."];
  const body = { read: i.photo ? "|a + b|^2 = |a|^2 + |b|^2\n= 9 + 16 = 25" : "", wrong_line: teach ? "" : "\\(|a+b|^2 = |a|^2 + |b|^2\\)", sure: true, kind: "formula", say: say[2 - left], done: left === 0 };
  return { text: JSON.stringify(body), error: null, model: "fake", tokensIn: 0, tokensOut: 0 };
}
