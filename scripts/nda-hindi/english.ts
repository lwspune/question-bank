/**
 * Print a range of a paper's English rows (stem, options, key, solution): what
 * a Hindi solution is written FROM. Read-only. Use it only for the solution
 * step: the Hindi question and options are read from UPSC's print, never from
 * this.
 *
 *   npx tsx scripts/nda-hindi/english.ts <sittingId> <maths|gat> <first> <last> > <scratch file>
 *   ... --json   prints the raw rows (ids included), for building a fixes file
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { requirePaper, requireSitting } from "./lib";
import { loadEnglishRows } from "./io";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

async function main() {
  const json = process.argv.includes("--json");
  const [sittingId, paperArg, first, last] = process.argv.slice(2).filter((a) => a !== "--json");
  const sitting = requireSitting(sittingId);
  const paper = requirePaper(paperArg);
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const lo = Number(first ?? 0);
  const hi = Number(last ?? 999);
  const rows = (await loadEnglishRows(client, sitting, paper)).filter((r) => {
    const n = Number(r.paper.ref);
    return n >= lo && n <= hi;
  });
  if (json) {
    console.log(JSON.stringify(rows, null, 1));
    return;
  }
  for (const r of rows) {
    const p = r.paper;
    console.log(`Q ${p.ref}  key ${p.answer}`);
    if (p.context) console.log(`context: ${p.context}`);
    console.log(`stem: ${p.stem}`);
    for (const o of p.options ?? []) console.log(`${o.label}: ${o.text}`);
    console.log(`solution: ${p.solution ?? ""}`);
    console.log("");
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
