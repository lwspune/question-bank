/**
 * DeepSeek: OpenAI-shaped Chat Completions, one request at a time (no batch
 * service). It has a JSON mode but takes no schema, so the required shape goes
 * into the instructions (before the scheme, so it is part of the shared start
 * DeepSeek caches) and finish() checks every answer against it.
 *
 * Unverified until a real call (2026-12-26, third-party write-ups only): image
 * input on the flash model, reportedly capped near 384 tokens an image, which
 * would shrink a page to about 550 px, likely too small for handwriting. Try it
 * on a few graded sheets before trusting it with a class.
 */
import type { Job } from "../api";
import { postJsonLong, requireKey } from "./http";
import { chatMessages, readCompletion, type ChatBody } from "./openai";
import type { Provider, Settings } from "./types";

export function deepseekBody(job: Job, s: Settings): ChatBody {
  const shape = `## The answer's shape\n\nAnswer with one JSON object that follows this JSON Schema exactly:\n${JSON.stringify(job.schema)}\n`;
  return {
    model: s.model,
    max_tokens: s.maxTokens,
    response_format: { type: "json_object" },
    messages: chatMessages(job, shape),
  };
}

export const deepseek: Provider = {
  name: "deepseek",
  label: "DeepSeek",
  keyEnv: "DEEPSEEK_API_KEY",
  defaultModel: null,
  defaultEffort: null,
  defaultMaxTokens: 8192,
  batchDiscount: null,
  writesCache: false,
  async send(job, s) {
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${requireKey("DEEPSEEK_API_KEY", "DeepSeek")}` };
    return readCompletion(job.id, await postJsonLong(`https://api.deepseek.com/chat/completions`, headers, deepseekBody(job, s), "DeepSeek"));
  },
};
