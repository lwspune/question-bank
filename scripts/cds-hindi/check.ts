/**
 * Check a paper's Hindi reading (and, unless --no-solutions, its Hindi
 * solutions) against the English rows. Read-only.
 *
 *   npx tsx scripts/cds-hindi/check.ts <sittingId> <maths|gk> [--no-solutions] [--partial]
 *     [--hindi=<draft file>] [--solutions=<draft file>]
 *
 * Run from the main checkout (it reads .env.local there). The checks are the
 * Marathi lane's checkMarathiPaper with the Hindi key line; its messages say
 * "Marathi": read them as "the Hindi print". --partial checks only the
 * questions the reading holds so far. Exits 1 on an error; warnings (a number
 * differing between the prints) are read against the page.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { checkMarathiPaper, mergeSolutions } from "../mh-ssc-10/marathi";
import { parseHindiDraft, relaxScriptFindings } from "../ssc-cgl/hindi";
import { parseSolutionDraft, requirePaper, requireSitting } from "./lib";
import { hindiPath, loadEnglishRows, solutionPath } from "./io";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

async function main() {
  const args = process.argv.slice(2);
  const [sittingId, paperArg] = args.filter((a) => !a.startsWith("--"));
  const sitting = requireSitting(sittingId);
  const paper = requirePaper(paperArg);
  const withSolutions = !args.includes("--no-solutions");
  const partial = args.includes("--partial");
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  // A drafting agent checks its scratch files before they are committed here.
  const flag = (k: string) => args.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  let hindi = parseHindiDraft(readFileSync(flag("hindi") ?? hindiPath(sitting.id, paper), "utf8"));
  if (withSolutions) {
    const file = flag("solutions") ?? solutionPath(sitting.id, paper);
    if (!existsSync(file)) throw new Error(`no solutions file ${file} (pass --no-solutions to check the reading alone)`);
    hindi = mergeSolutions(hindi, parseSolutionDraft(readFileSync(file, "utf8")));
  }
  const refs = new Set(hindi.map((q) => q.ref));
  const english = (await loadEnglishRows(client, sitting, paper)).map((r) => r.paper).filter((p) => !partial || refs.has(p.ref));
  const findings = relaxScriptFindings(
    checkMarathiPaper(english, hindi, { requireSolution: withSolutions, keyLine: "hi" }),
    hindi,
  );
  for (const f of findings) console.log(`${f.level.toUpperCase().padEnd(5)} Q${f.ref}: ${f.reason}`);
  const errors = findings.filter((f) => f.level === "error").length;
  console.log(`${sitting.id} ${paper}: ${hindi.length} read, ${errors} error(s), ${findings.length - errors} warning(s)`);
  if (errors) process.exit(1);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
