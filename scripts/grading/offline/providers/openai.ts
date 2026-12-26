/**
 * OpenAI: Chat Completions with strict JSON (response_format json_schema), and
 * the Batch API at half price (a JSONL file uploaded, then a batch made from
 * it). OpenAI caches a shared start of a request on its own, so the rules and
 * then the scheme go first. Model names and prices are not kept here: --model
 * and --price, read off OpenAI's pricing page. Request shapes are pure and
 * tested; the fetch calls are at the bottom. DeepSeek reuses the shapes.
 */
import type { Job, Raw } from "../api";
import { callJson, callText, postJsonLong, requireKey } from "./http";
import type { Provider, Settings } from "./types";

type Part = { type: "text"; text: string } | { type: "image_url"; image_url: { url: string; detail: "high" } };
export type ChatBody = {
  model: string;
  max_completion_tokens?: number;
  max_tokens?: number;
  reasoning_effort?: string;
  response_format: { type: "json_schema"; json_schema: { name: string; strict: true; schema: object } } | { type: "json_object" };
  messages: [{ role: "system"; content: string }, { role: "user"; content: Part[] }];
};

/** System first (rules, anything the provider needs, then the scheme), then the pages each after its label, then the ask. */
export function chatMessages(job: Job, extra = ""): ChatBody["messages"] {
  return [
    { role: "system", content: [job.instructions, extra, job.shared ?? ""].filter(Boolean).join("\n") },
    {
      role: "user",
      content: [
        ...job.pages.flatMap((p): Part[] => [
          { type: "text", text: `Page ${p.page}` },
          { type: "image_url", image_url: { url: `data:image/jpeg;base64,${p.base64}`, detail: "high" } },
        ]),
        { type: "text", text: job.ask },
      ],
    },
  ];
}

export function openaiBody(job: Job, s: Settings): ChatBody {
  return {
    model: s.model,
    max_completion_tokens: s.maxTokens,
    ...(s.effort ? { reasoning_effort: s.effort } : {}),
    response_format: { type: "json_schema", json_schema: { name: job.kind, strict: true, schema: job.schema } },
    messages: chatMessages(job),
  };
}

export function openaiBatchLine(job: Job, s: Settings) {
  return { custom_id: job.id, method: "POST" as const, url: "/v1/chat/completions" as const, body: openaiBody(job, s) };
}

type Completion = {
  choices?: { finish_reason?: string; message?: { content?: string | null; refusal?: string | null } }[];
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    prompt_tokens_details?: { cached_tokens?: number };
    /** DeepSeek's own counts of the cached start and the rest. */
    prompt_cache_hit_tokens?: number;
    prompt_cache_miss_tokens?: number;
  };
};

/** A Chat Completions reply, OpenAI's or DeepSeek's. Reasoning tokens are inside completion_tokens. */
export function readCompletion(id: string, body: Completion): Raw {
  const u = body.usage ?? {};
  const prompt = u.prompt_tokens ?? 0;
  const cached = u.prompt_cache_hit_tokens ?? u.prompt_tokens_details?.cached_tokens ?? 0;
  const usage = { input: prompt - cached, output: u.completion_tokens ?? 0, cacheRead: cached, cacheWrite1h: 0, cacheWrite5m: 0 };
  const choice = body.choices?.[0];
  if (!choice) return { id, ok: false, error: "the reply carried no answer", usage };
  if (choice.message?.refusal) return { id, ok: false, error: `the model declined to answer: ${choice.message.refusal.slice(0, 200)}`, usage };
  if (choice.finish_reason === "length") return { id, ok: false, error: "the answer was cut off at the length limit", usage };
  if (choice.finish_reason === "content_filter") return { id, ok: false, error: "the provider's content filter stopped the answer", usage };
  return { id, ok: true, text: (choice.message?.content ?? "").trim(), usage };
}

type OutLine = { custom_id: string; response: { status_code: number; body: Completion & { error?: { message?: string } } } | null; error: { code?: string; message?: string } | null };

/** One line of a batch's output or error file. */
export function readOpenAIBatchLine(line: string): Raw {
  const r = JSON.parse(line) as OutLine;
  const id = r.custom_id;
  if (r.error) return { id, ok: false, error: `API error: ${r.error.code ?? "unknown"}: ${r.error.message ?? ""}`.trim(), usage: null };
  if (!r.response) return { id, ok: false, error: "no response", usage: null };
  if (r.response.status_code !== 200) return { id, ok: false, error: `API error ${r.response.status_code}: ${r.response.body?.error?.message ?? ""}`.trim(), usage: null };
  return readCompletion(id, r.response.body);
}

const API = "https://api.openai.com/v1";
const auth = () => ({ Authorization: `Bearer ${requireKey("OPENAI_API_KEY", "OpenAI")}` });
type Batch = {
  id: string;
  status: "validating" | "in_progress" | "finalizing" | "completed" | "failed" | "expired" | "cancelling" | "cancelled";
  request_counts?: { total: number; completed: number; failed: number };
  output_file_id: string | null;
  error_file_id: string | null;
  errors?: { data?: { message?: string; line?: number }[] };
};
const ENDED = new Set(["completed", "failed", "expired", "cancelled"]);
const batch = (id: string) => callJson<Batch>(`${API}/batches/${id}`, { headers: auth() }, "OpenAI batch");

export const openai: Provider = {
  name: "openai",
  label: "OpenAI",
  keyEnv: "OPENAI_API_KEY",
  defaultModel: null,
  defaultEffort: null,
  defaultMaxTokens: 32000,
  batchDiscount: 0.5,
  writesCache: false,
  async send(job, s) {
    return readCompletion(job.id, await postJsonLong<Completion>(`${API}/chat/completions`, { "Content-Type": "application/json", ...auth() }, openaiBody(job, s), "OpenAI"));
  },
  async submit(jobs, s) {
    const jsonl = jobs.map((j) => JSON.stringify(openaiBatchLine(j, s))).join("\n") + "\n";
    const form = new FormData();
    form.append("purpose", "batch");
    form.append("file", new Blob([jsonl], { type: "application/jsonl" }), "grading.jsonl");
    const file = await callJson<{ id: string }>(`${API}/files`, { method: "POST", headers: auth(), body: form }, "OpenAI file upload");
    const body = JSON.stringify({ input_file_id: file.id, endpoint: "/v1/chat/completions", completion_window: "24h" });
    return (await callJson<Batch>(`${API}/batches`, { method: "POST", headers: { "Content-Type": "application/json", ...auth() }, body }, "OpenAI batch")).id;
  },
  async poll(ref) {
    const b = await batch(ref);
    const c = b.request_counts;
    return { done: ENDED.has(b.status), progress: `${b.status}${c ? `: ${c.completed + c.failed} of ${c.total} done` : ""}` };
  },
  async results(ref) {
    const b = await batch(ref);
    if (b.status === "failed" && !b.output_file_id && !b.error_file_id) {
      throw new Error(`OpenAI rejected batch ${ref}: ${(b.errors?.data ?? []).map((e) => e.message).join("; ") || "no reason given"}`);
    }
    const lines: string[] = [];
    for (const f of [b.output_file_id, b.error_file_id]) {
      if (f) lines.push(...(await callText(`${API}/files/${f}/content`, { headers: auth() }, "OpenAI batch results")).split("\n").filter((l) => l.trim()));
    }
    return lines.map(readOpenAIBatchLine);
  },
};
