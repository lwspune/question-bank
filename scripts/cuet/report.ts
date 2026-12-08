/**
 * The blind solve against NTA's final key. Prints NTA's answers: run it only
 * after data/<paper>.derived.json is written.
 *
 *   npx tsx scripts/cuet/report.ts <paper-id>
 *
 * Lists every row that needs a person: DISAGREE, DROPPED, MULTI, NO_KEY, and any
 * solver flag or confidence below HIGH. Adjudications go in
 * data/<paper>.adjudication.json (README "When the solver and NTA disagree").
 */
import { crosscheck, type Adjudication, type DerivedEntry, type UgcPaper } from "../ugc-net/lib";
import { paperById } from "./config";
import { loadKey, loadPaper, paperFile, readJson } from "./io";
import { keySectionFor } from "./lib";

const id = process.argv[2];
if (!id) throw new Error("usage: report.ts <paper-id>");
const p = paperById(id);
const paper = loadPaper(p);
const derived = readJson<{ answers: DerivedEntry[] }>(paperFile(p, "derived"));
if (!paper || !derived) throw new Error(`${id}: ${!paper ? "no transcription" : "no derivation"}`);
const { section, issues } = keySectionFor(loadKey(p.year).key, paper.rows);
const res = crosscheck({ shift: id, rows: paper.rows } as unknown as UgcPaper, [section], derived.answers);
const settled = new Set((readJson<{ adjudications: Adjudication[] }>(paperFile(p, "adjudication"))?.adjudications ?? []).map((a) => a.ref));
const count = (v: string) => res.rows.filter((r) => r.verdict === v).length;
const decided = res.agree + res.disagree;
console.log(`${id}  agree ${res.agree}/${decided}  dropped ${count("DROPPED")}  multi ${count("MULTI")}  no key ${count("NO_KEY")}`);
for (const r of res.rows) {
  if (r.verdict === "AGREE" && r.confidence === "HIGH" && !r.flag) continue;
  console.log(`  Q${r.ref.padStart(2)} ${r.verdict.padEnd(9)} solver ${r.derived ?? "-"} key ${r.key ?? "-"} ${r.confidence ?? ""}${settled.has(r.ref) ? " [adjudicated]" : ""}${r.flag ? `  flag: ${r.flag.slice(0, 120)}` : ""}`);
}
for (const i of issues) console.log(`  !! ${i}`);
