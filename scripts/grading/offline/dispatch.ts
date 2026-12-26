/**
 * Sending jobs to a provider and getting checked answers back, the same way for
 * every provider: one batch (half price, answers within the day) or one request
 * at a time (a provider with no batch service, or --one-at-a-time). Every answer
 * is read as JSON and checked against its schema here, whatever sent it.
 */
import { finish, type Job, type Result } from "./api";
import type { Provider, Settings } from "./providers";

/**
 * One request at a time, in order, each answer handed on as it arrives so the
 * run can save it before the next. A request that throws (network, a 400) comes
 * back as a failed answer; the rest still go.
 */
export async function sendOneByOne(
  provider: Provider,
  jobs: Job[],
  s: Settings,
  onResult: (job: Job, result: Result) => void | Promise<void>,
): Promise<void> {
  for (const job of jobs) {
    let result: Result;
    try {
      result = finish(await provider.send(job, s), job.schema);
    } catch (e) {
      result = { id: job.id, ok: false, error: `request failed: ${(e as Error).message}`, usage: null };
    }
    await onResult(job, result);
  }
}

const MAX_WAIT_MS = 25 * 60 * 60_000; // batches end within 24 hours

/**
 * A submitted batch's answers, checked. "running" when it has not ended and the
 * run was told not to wait. An answer whose id the run does not know (schemaOf
 * gives null) is skipped.
 */
export async function collectBatch(
  provider: Provider,
  ref: string,
  schemaOf: (id: string) => object | null,
  opts: { wait: boolean; log: (line: string) => void; pollMs: number },
): Promise<Result[] | "running"> {
  if (!provider.poll) throw new Error(`${provider.label} has no batch service.`);
  const started = Date.now();
  for (;;) {
    const st = await provider.poll(ref);
    if (st.done) break;
    if (!opts.wait) return "running";
    opts.log(`  batch ${ref}: ${st.progress} (${Math.round((Date.now() - started) / 60_000)} min)`);
    if (Date.now() - started > MAX_WAIT_MS) throw new Error(`Batch ${ref} has not ended after 25 hours.`);
    await new Promise((r) => setTimeout(r, opts.pollMs));
  }
  if (!provider.results) throw new Error(`${provider.label} has no batch service.`);
  const out: Result[] = [];
  for (const raw of await provider.results(ref)) {
    const schema = schemaOf(raw.id);
    if (schema) out.push(finish(raw, schema));
  }
  return out;
}
