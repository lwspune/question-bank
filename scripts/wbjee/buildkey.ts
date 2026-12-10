/**
 * Write data/<paper>.key.json: WBJEEB's final key for the paper's booklet set (data/key-<year>.json,
 * keyparse.py), with each question's `keyOverride` applied (lib.ts applyOverrides); or, for a year
 * WBJEEB published no key for (config.ts PAPERS set null), each question's own derived `answer`.
 *
 *   npx tsx scripts/wbjee/buildkey.ts 2024-maths
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, PAPERS } from "./config";
import { applyOverrides, keyFromAnswers, keyFromSet, wbSitting, type WbPaper } from "./lib";

const paper = process.argv[2];
if (!paper) throw new Error("usage: buildkey.ts <paper>");
const sitting = wbSitting(paper);
const transcription: WbPaper = JSON.parse(readFileSync(join(DATA, `${paper}.questions.json`), "utf8"));
const set = PAPERS[paper].set;
let key;
if (set === null) {
  key = keyFromAnswers(paper, transcription.questions);
  console.log(`${paper}: no WBJEEB key; keyed from our derived answers`);
} else {
  const all = JSON.parse(readFileSync(join(DATA, `key-${sitting.year}.json`), "utf8"));
  const printed = keyFromSet(paper, all[sitting.kind][set]);
  const { key: k, issues, changed } = applyOverrides(printed, transcription.questions);
  if (changed.length) console.log(`overridden: ${changed.join("; ")}`);
  if (issues.length) {
    console.error(`REFUSING: ${issues.join("; ")}`);
    process.exit(1);
  }
  key = k;
}
writeFileSync(join(DATA, `${paper}.key.json`), JSON.stringify(key, null, 1) + "\n");
const kinds = key.answers.reduce<Record<string, number>>((m, a) => ({ ...m, [`${a.type}${"cancelled" in a ? " withdrawn" : ""}`]: (m[`${a.type}${"cancelled" in a ? " withdrawn" : ""}`] ?? 0) + 1 }), {});
console.log(`${paper}: ${key.answers.length} answers ${JSON.stringify(kinds)}`);
