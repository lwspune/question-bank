/**
 * Offline check of an SSC/RRB re-cut plan against its dump (no database needed).
 *   npx tsx scripts/ssc-cgl/plan-check.ts <plan.ts> generated-papers/_cdsk_<pre><abbr>.json
 * Every dump row must match exactly one prefix, every prefix at least one row, every target must be
 * in `order`, per-target counts must equal `expected`, and `total` must equal the dump's rows.
 * Prints PLAN OK or the problems. The main session's real dry run (reshape.ts) also checks the
 * transcripts and repeats; this is the agent's pre-check.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

async function main() {
  const [planPath, dumpPath] = process.argv.slice(2);
  const plan = (await import(pathToFileURL(resolve(planPath)).href)).default;
  const rows: { id: string; subtopic?: string }[] = JSON.parse(readFileSync(dumpPath, "utf8")).questions;
  const problems: string[] = [];
  const pre = new Map<string, string>();
  for (const [t, ps] of Object.entries(plan.byPrefix as Record<string, string[]>)) {
    if (!plan.order.includes(t)) problems.push(`target not in order: ${t}`);
    for (const p of ps) {
      if (pre.has(p)) problems.push(`prefix twice: ${p}`);
      pre.set(p, t);
    }
  }
  const counts: Record<string, number> = {};
  const used = new Set<string>();
  for (const r of rows) {
    const hits = [...pre.keys()].filter((p) => r.id.startsWith(p));
    if (hits.length !== 1) { problems.push(`${hits.length ? "AMBIGUOUS" : "UNASSIGNED"} ${r.id.slice(0, 8)}`); continue; }
    used.add(hits[0]);
    const t = pre.get(hits[0])!;
    counts[t] = (counts[t] ?? 0) + 1;
  }
  for (const p of pre.keys()) if (!used.has(p)) problems.push(`prefix matched nothing: ${p}`);
  for (const t of plan.order) if ((counts[t] ?? 0) !== plan.expected[t]) problems.push(`count ${t}: got ${counts[t] ?? 0}, expected ${plan.expected[t]}`);
  if (plan.total !== rows.length) problems.push(`total ${plan.total} but the dump has ${rows.length} rows`);
  if (!plan.subject) problems.push("plan has no subject");
  if (!plan.lane) problems.push("plan has no lane");
  console.log(problems.length ? `PLAN PROBLEMS (${problems.length}):\n  ` + problems.slice(0, 30).join("\n  ") : `PLAN OK: ${rows.length} rows, ${plan.order.length} pages`);
  process.exit(problems.length ? 1 : 0);
}
main();
