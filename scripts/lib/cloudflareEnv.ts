/**
 * The Cloudflare Worker's runtime settings, from the `vercel pull` file after
 * fillLockedSettings (scripts/lib/vercelEnv.ts) has replaced what it can.
 * CLOUDFLARE_MOVE_SPEC.md Phases 1 and 5. Spec: tests/cloudflare-env.test.ts.
 *
 * The result is uploaded with `wrangler deploy --secrets-file`, so anything
 * doubtful is left OUT rather than sent: a still-locked placeholder or an empty
 * value would overwrite a working secret. Vercel's own system settings describe
 * the Vercel deploy and are dropped. The caller prints names only, never values.
 */
import { SENSITIVE_PLACEHOLDER } from "./vercelEnv";

const SYSTEM_PREFIXES = ["VERCEL", "TURBO_", "NX_"];

export type WorkerEnv = {
  env: Record<string, string>;
  /** Locked in Vercel with no GitHub copy: must be added to Cloudflare by hand. */
  locked: string[];
  /** Vercel/Turbo system settings, not ours. */
  skipped: string[];
  /** Present but empty. */
  empty: string[];
};

function unquote(raw: string): string {
  const m = /^"(.*)"$/.exec(raw);
  if (!m) return raw;
  return m[1].replace(/\\(n|"|\\)/g, (_, c: string) => (c === "n" ? "\n" : c));
}

export function toWorkerEnv(envText: string): WorkerEnv {
  const out: WorkerEnv = { env: {}, locked: [], skipped: [], empty: [] };
  for (const rawLine of envText.split("\n")) {
    const m = /^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/.exec(rawLine.replace(/\r$/, ""));
    if (!m) continue;
    const [, name, raw] = m;
    if (SYSTEM_PREFIXES.some((p) => name.startsWith(p))) {
      out.skipped.push(name);
      continue;
    }
    const value = unquote(raw);
    if (value === SENSITIVE_PLACEHOLDER) out.locked.push(name);
    else if (value === "") out.empty.push(name);
    else out.env[name] = value;
  }
  return out;
}
