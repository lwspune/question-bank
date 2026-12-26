/**
 * The Message Batches API, by plain fetch like the rest of the repo's Claude
 * calls (src/lib/chat/anthropic.ts: no SDK for a handful of endpoints). Create
 * a batch, wait for it to end, read its results file line by line.
 */
import { chatEnv } from "@/lib/chat/anthropic";
import type { BatchParams } from "./api";

const BASE = "https://api.anthropic.com/v1/messages/batches";
const POLL_MS = 60_000;
const MAX_WAIT_MS = 25 * 60 * 60_000; // a batch ends within 24 hours

function headers(): Record<string, string> {
  return { "Content-Type": "application/json", "x-api-key": chatEnv().apiKey, "anthropic-version": "2023-06-01" };
}

async function call<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, headers: headers() });
  if (!res.ok) throw new Error(`Anthropic batch API ${res.status}: ${(await res.text().catch(() => "")).slice(0, 500)}`);
  return (await res.json()) as T;
}

type Batch = {
  id: string;
  processing_status: "in_progress" | "canceling" | "ended";
  request_counts: { processing: number; succeeded: number; errored: number; canceled: number; expired: number };
  results_url: string | null;
};

export async function createBatch(requests: { custom_id: string; params: BatchParams }[]): Promise<string> {
  const b = await call<Batch>(BASE, { method: "POST", body: JSON.stringify({ requests }) });
  return b.id;
}

/** Wait until the batch ends, printing progress each minute. */
export async function waitForBatch(id: string, log: (line: string) => void): Promise<Batch> {
  const started = Date.now();
  for (;;) {
    const b = await call<Batch>(`${BASE}/${id}`);
    if (b.processing_status === "ended") return b;
    const c = b.request_counts;
    log(`  batch ${id}: ${c.succeeded + c.errored} done, ${c.processing} still processing (${Math.round((Date.now() - started) / 60_000)} min)`);
    if (Date.now() - started > MAX_WAIT_MS) throw new Error(`Batch ${id} has not ended after 25 hours.`);
    await new Promise((r) => setTimeout(r, POLL_MS));
  }
}

export async function batchStatus(id: string): Promise<Batch> {
  return call<Batch>(`${BASE}/${id}`);
}

/** The ended batch's results file: one JSON line per request, in any order. */
export async function batchResultLines(b: Batch): Promise<string[]> {
  if (!b.results_url) throw new Error(`Batch ${b.id} has no results yet.`);
  const res = await fetch(b.results_url, { headers: headers() });
  if (!res.ok) throw new Error(`Batch results ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
  return (await res.text()).split("\n").filter((l) => l.trim());
}
