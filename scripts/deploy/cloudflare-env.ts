/**
 * Run by .github/workflows/deploy-cloudflare.yml after `vercel pull` and fill-vercel-env.ts:
 * write the Worker's runtime settings as JSON (for `wrangler deploy --secrets-file` and for the
 * build's own environment). Prints setting NAMES only, never values. Pure core:
 * scripts/lib/cloudflareEnv.ts. CLOUDFLARE_MOVE_SPEC.md Phases 1 and 5.
 *
 *   npx tsx scripts/deploy/cloudflare-env.ts <out.json> [pulled env file]
 *
 * The JSON must be written OUTSIDE the project folder ($RUNNER_TEMP): the adapter compiles any
 * `.env*` file in the project into the Worker's code, so settings never live in one there.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { toWorkerEnv } from "../lib/cloudflareEnv";

const [out, file = ".vercel/.env.production.local"] = process.argv.slice(2);
if (!out) {
  console.error("usage: cloudflare-env.ts <out.json> [pulled env file]");
  process.exit(2);
}

const r = toWorkerEnv(readFileSync(file, "utf8"));
writeFileSync(out, JSON.stringify(r.env), { mode: 0o600 });

console.log(`Worker settings written: ${Object.keys(r.env).length} (${Object.keys(r.env).sort().join(", ")})`);
console.log(`Locked in Vercel, no GitHub copy (add to Cloudflare by hand): ${r.locked.join(", ") || "none"}`);
console.log(`Empty, left out: ${r.empty.join(", ") || "none"}`);
console.log(`Vercel system settings, left out: ${r.skipped.length}`);
