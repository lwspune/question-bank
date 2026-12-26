/**
 * Claude (Anthropic): strict JSON through structured outputs, adaptive thinking,
 * the rules and scheme cached for an hour, and the Message Batches API at half
 * price. Request shapes are pure and tested; the fetch calls are at the bottom.
 */
import type { Job, Raw, Usage } from "../api";
import { callJson, callText, postJsonLong, requireKey } from "./http";
import type { Provider, Settings } from "./types";

type TextBlock = { type: "text"; text: string; cache_control?: { type: "ephemeral"; ttl: "1h" } };
type ImageBlock = { type: "image"; source: { type: "base64"; media_type: "image/jpeg"; data: string } };
export type AnthropicParams = {
  model: string;
  max_tokens: number;
  thinking: { type: "adaptive" };
  output_config: { effort?: string; format: { type: "json_schema"; schema: object } };
  system: TextBlock[];
  messages: { role: "user"; content: (TextBlock | ImageBlock)[] }[];
};

export function anthropicParams(job: Job, s: Settings): AnthropicParams {
  const system: TextBlock[] = [{ type: "text", text: job.instructions }];
  // The cache mark covers everything before it: rules and scheme, shared by every sheet of the class.
  if (job.shared) system.push({ type: "text", text: job.shared, cache_control: { type: "ephemeral", ttl: "1h" } });
  return {
    model: s.model,
    max_tokens: s.maxTokens,
    thinking: { type: "adaptive" },
    output_config: { ...(s.effort ? { effort: s.effort } : {}), format: { type: "json_schema", schema: job.schema } },
    system,
    messages: [
      {
        role: "user",
        content: [
          ...job.pages.flatMap((p) => [
            { type: "text" as const, text: `Page ${p.page}` },
            { type: "image" as const, source: { type: "base64" as const, media_type: "image/jpeg" as const, data: p.base64 } },
          ]),
          { type: "text", text: job.ask },
        ],
      },
    ],
  };
}

type ApiUsage = {
  input_tokens: number;
  output_tokens: number;
  cache_creation_input_tokens?: number;
  cache_read_input_tokens?: number;
  cache_creation?: { ephemeral_5m_input_tokens?: number; ephemeral_1h_input_tokens?: number };
};
type Message = { stop_reason?: string; content?: { type: string; text?: string }[]; usage: ApiUsage };

function usageOf(u: ApiUsage): Usage {
  const written = u.cache_creation_input_tokens ?? 0;
  const w1h = u.cache_creation?.ephemeral_1h_input_tokens ?? (u.cache_creation ? 0 : written);
  return { input: u.input_tokens, output: u.output_tokens, cacheRead: u.cache_read_input_tokens ?? 0, cacheWrite1h: w1h, cacheWrite5m: written - w1h };
}

const STOPS: Record<string, string> = {
  refusal: "Claude declined to answer",
  max_tokens: "the answer was cut off at the length limit",
  schema_enforcement_failed: "the answer did not match the required JSON shape",
};

/** A finished message: the JSON is in the last text block (thinking blocks come first). */
export function readAnthropicMessage(id: string, m: Message): Raw {
  const usage = usageOf(m.usage);
  if (m.stop_reason && m.stop_reason !== "end_turn") return { id, ok: false, error: STOPS[m.stop_reason] ?? `stopped: ${m.stop_reason}`, usage };
  const texts = (m.content ?? []).filter((b) => b.type === "text" && typeof b.text === "string");
  return { id, ok: true, text: (texts.at(-1)?.text ?? "").trim(), usage };
}

type BatchLine = { custom_id: string; result: { type: string; message?: Message; error?: { error?: { type?: string; message?: string } } } };

/** One line of a batch's results file. */
export function readAnthropicBatchLine(line: string): Raw {
  const r = JSON.parse(line) as BatchLine;
  const id = r.custom_id;
  if (r.result.type === "errored") {
    const e = r.result.error?.error;
    return { id, ok: false, error: `API error: ${e?.type ?? "unknown"}: ${e?.message ?? ""}`.trim(), usage: null };
  }
  if (r.result.type !== "succeeded" || !r.result.message) return { id, ok: false, error: r.result.type, usage: null };
  return readAnthropicMessage(id, r.result.message);
}

const API = "https://api.anthropic.com/v1";
const headers = () => ({ "Content-Type": "application/json", "x-api-key": requireKey("ANTHROPIC_API_KEY", "Anthropic"), "anthropic-version": "2023-06-01" });
type Batch = {
  id: string;
  processing_status: "in_progress" | "canceling" | "ended";
  request_counts: { processing: number; succeeded: number; errored: number; canceled: number; expired: number };
  results_url: string | null;
};

export const anthropic: Provider = {
  name: "anthropic",
  label: "Anthropic",
  keyEnv: "ANTHROPIC_API_KEY",
  defaultModel: "claude-opus-5-6",
  defaultEffort: "high",
  defaultMaxTokens: 32000,
  batchDiscount: 0.5,
  writesCache: true,
  async send(job, s) {
    return readAnthropicMessage(job.id, await postJsonLong<Message>(`${API}/messages`, headers(), anthropicParams(job, s), "Anthropic"));
  },
  async submit(jobs, s) {
    const requests = jobs.map((j) => ({ custom_id: j.id, params: anthropicParams(j, s) }));
    return (await callJson<Batch>(`${API}/messages/batches`, { method: "POST", headers: headers(), body: JSON.stringify({ requests }) }, "Anthropic batch")).id;
  },
  async poll(ref) {
    const b = await callJson<Batch>(`${API}/messages/batches/${ref}`, { headers: headers() }, "Anthropic batch");
    const c = b.request_counts;
    return { done: b.processing_status === "ended", progress: `${c.succeeded + c.errored + c.expired} done, ${c.processing} still processing` };
  },
  async results(ref) {
    const b = await callJson<Batch>(`${API}/messages/batches/${ref}`, { headers: headers() }, "Anthropic batch");
    if (!b.results_url) throw new Error(`Batch ${ref} has no results yet.`);
    const text = await callText(b.results_url, { headers: headers() }, "Anthropic batch results");
    return text.split("\n").filter((l) => l.trim()).map(readAnthropicBatchLine);
  },
};
