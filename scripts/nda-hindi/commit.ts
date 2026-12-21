/**
 * Write a paper's Hindi reading and Hindi solutions onto its English rows
 * (question_translations / option_translations, lang 'hi', migrations 0118 +
 * 0171).
 *
 *   npx tsx scripts/nda-hindi/commit.ts <sittingId> <maths|gat> [--apply]
 *
 * Run from the main checkout. DRY RUN by default. Refuses a paper whose check
 * (check.ts) has an error. The English row is never touched, so hash, key,
 * stats and mocks are unchanged. A row that ALREADY carries a different Hindi
 * stem is reported and left alone, never overwritten. Idempotent:
 * put_question_translation upserts.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { checkMarathiPaper, mergeSolutions, planTranslations } from "../mh-ssc-10/marathi";
import { parseHindiDraft, relaxScriptFindings } from "../ssc-cgl/hindi";
import { parseSolutionDraft, requirePaper, requireSitting } from "./lib";
import { hindiPath, loadEnglishRows, solutionPath } from "./io";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const squash = (s: string) => s.replace(/\s+/g, " ").trim();

async function main() {
  const args = process.argv.slice(2);
  const apply = args.includes("--apply");
  const [sittingId, paperArg] = args.filter((a) => !a.startsWith("--"));
  const sitting = requireSitting(sittingId);
  const paper = requirePaper(paperArg);
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  const hindi = mergeSolutions(
    parseHindiDraft(readFileSync(hindiPath(sitting.id, paper), "utf8")),
    parseSolutionDraft(readFileSync(solutionPath(sitting.id, paper), "utf8")),
  );
  const rows = await loadEnglishRows(client, sitting, paper);
  const errors = relaxScriptFindings(
    checkMarathiPaper(rows.map((r) => r.paper), hindi, { requireSolution: true, keyLine: "hi" }),
    hindi,
  ).filter((f) => f.level === "error");
  if (errors.length) throw new Error(`${sitting.id} ${paper}: ${errors.length} check error(s); run check.ts`);

  const byRef = new Map(rows.map((r) => [r.paper.ref, r]));
  const { writes, conflicts } = planTranslations(
    hindi.map((q) => ({ paperId: `${sitting.id}-${paper}`, questionId: byRef.get(q.ref)!.questionId, question: q })),
  );
  if (conflicts.length) throw new Error(`${conflicts.length} question(s) read twice differently`);

  const ids = writes.map((w) => w.questionId);
  const existing = new Map<string, { lang: string; text: string }>();
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await client
      .from("question_translations")
      .select("question_id, lang, text")
      .in("question_id", ids.slice(i, i + 200));
    if (error) throw new Error(`read existing: ${error.message}`);
    for (const t of data ?? []) existing.set(t.question_id, { lang: t.lang, text: t.text });
  }

  let written = 0;
  let same = 0;
  let skipped = 0;
  for (const w of writes) {
    const prev = existing.get(w.questionId);
    if (prev && (prev.lang !== "hi" || squash(prev.text) !== squash(w.stem))) {
      console.log(`SKIP Q${w.ref}: ${w.questionId} already has a ${prev.lang} translation that reads differently`);
      skipped++;
      continue;
    }
    if (prev) same++;
    if (!apply) continue;
    const row = byRef.get(w.ref)!;
    const { error } = await client.rpc("put_question_translation", {
      p_question_id: w.questionId,
      p_lang: "hi",
      p_text: w.stem,
      p_context: w.context,
      p_solution: w.solution,
      p_options: w.options.map((o) => ({ option_id: row.optionIds[o.label], text: o.text })),
    });
    if (error) throw new Error(`Q${w.ref}: ${error.message}`);
    written++;
  }
  console.log(
    `${apply ? "WROTE" : "DRY RUN"} ${sitting.id} ${paper}: ${writes.length} planned, ${same} already present, ${skipped} skipped, ${written} written`,
  );
  if (skipped) process.exit(1);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
