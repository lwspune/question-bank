/**
 * Write data/<paper>.key.json from extract.py's (AP) or tspages.py's (TS) manifest: the option
 * ticked green (APSCHE's preliminary key for AP 2026; TGCHE's final key for TS), with each
 * question's `keyOverride` applied (lib.ts applyOverrides). A question TGCHE dropped is keyed
 * from its `keyOverride`.
 *
 *   npx tsx scripts/ap-eapcet/buildkey.ts 2026-0512-s1
 *
 * Refuses a paper where any question has no tick or two.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, workDir } from "./config";
import { applyOverrides, apSitting, keyFromManifest, type ApPaper } from "./lib";

const paper = process.argv[2];
if (!paper) throw new Error("usage: buildkey.ts <paper>");
const sitting = apSitting(paper);
const manifest: { n: number; correct: number[]; dropped?: boolean }[] = JSON.parse(readFileSync(join(workDir(paper), "manifest.json"), "utf8"));
const ticked = keyFromManifest(manifest, sitting.year);
const transcription: ApPaper = JSON.parse(readFileSync(join(DATA, `${paper}.questions.json`), "utf8"));
const { key, issues: overIssues, changed } = applyOverrides(ticked.key, transcription.questions, sitting.authority, ticked.dropped);
const issues = [...ticked.issues, ...overIssues];
if (changed.length) console.log(`overridden: ${changed.join("; ")}`);
if (issues.length) {
  console.error(`REFUSING: ${issues.join("; ")}`);
  process.exit(1);
}
writeFileSync(join(DATA, `${paper}.key.json`), JSON.stringify(key, null, 1) + "\n");
const counts = key.answers.reduce<Record<string, number>>((m, a) => ("value" in a ? { ...m, [String(a.value)]: (m[String(a.value)] ?? 0) + 1 } : m), {});
console.log(`${paper}: ${key.answers.length} answers, ${JSON.stringify(counts)}`);
