/**
 * Past-year questions in a /notes chapter that carry NO concept tag, per chapter.
 *
 *   npm run notes:untagged                       # busiest 30 chapters + total
 *   npm run notes:untagged -- --all              # every chapter with a gap
 *   npm run notes:untagged -- --update-baseline  # record today's counts (after a tagging batch)
 *
 * Read-only triage, exits 0, except --update-baseline, which rewrites
 * scripts/lib/notesUntaggedBaseline.json: the counts the daily check
 * (tests/notes-untagged-baseline.test.ts) holds the bank to. Lower it after
 * tagging; raise it only for questions that honestly fit no concept.
 *
 * Earned 2026-09-14 (SUGGESTIONS.md): the NDA II 2026 tagging pass left three
 * questions untagged because no concept fit, and nothing reported it. The baseline
 * and the shared core (lib/notesUntagged.ts) came 2026-12-13, after MHT-CET 2026
 * and SSC CGL 2026 were found wholly untagged.
 *
 * Counts follow the notes count rule: pyq only, PUBLIC.
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { overBaseline, toBaseline } from "./lib/notesUntagged";
import { loadUntaggedCounts, readBaseline, writeBaseline } from "./lib/notesUntaggedLoad";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

async function main() {
  const all = process.argv.includes("--all");
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const perChapter = await loadUntaggedCounts(db);

  if (process.argv.includes("--update-baseline")) {
    const before = readBaseline();
    const next = toBaseline(perChapter);
    const sum = (b: Record<string, number>) => Object.values(b).reduce((n, v) => n + v, 0);
    writeBaseline(next);
    console.log(`baseline: ${sum(before)} -> ${sum(next)} untagged across ${Object.keys(next).length} chapters (scripts/lib/notesUntaggedBaseline.json)`);
    const raised = overBaseline(perChapter, before);
    for (const r of raised) console.log(`  RAISED ${r.route}: ${r.baseline} -> ${r.untagged} (only for questions no concept fits)`);
    return;
  }

  const list = [...perChapter].filter(([, v]) => v.untagged > 0).sort((a, b) => b[1].untagged - a[1].untagged);
  const sum = list.reduce((n, [, v]) => n + v.untagged, 0);
  const total = [...perChapter.values()].reduce((n, v) => n + v.total, 0);
  console.log(`notes:untagged: ${sum} of ${total} PUBLIC PYQs in ${perChapter.size} noted chapters carry no concept tag\n`);
  for (const [route, v] of all ? list : list.slice(0, 30)) console.log(`  ${String(v.untagged).padStart(4)} of ${String(v.total).padStart(4)}  ${route}`);
  if (!all && list.length > 30) console.log(`  … ${list.length - 30} more chapters (--all)`);
  const over = overBaseline(perChapter, readBaseline());
  if (over.length) {
    console.log(`\n${over.length} chapter(s) above the baseline (the daily check fails on these):`);
    for (const o of over) console.log(`  ${o.route}: ${o.untagged} untagged, baseline ${o.baseline}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
