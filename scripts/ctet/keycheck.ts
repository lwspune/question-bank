/**
 * Step 7: score the blind pass against CBSE's final key and settle every
 * question the key and the pass agree on. Disagreements are listed for the
 * main session, which reads each question and records its ruling in
 * data/<id>.hand.json: { "<section:number>": { "answer": "B", "reasoning": "...", "notice"?: "..." } }.
 *
 *   npx tsx scripts/ctet/keycheck.ts <booklet-id>           # report
 *   npx tsx scripts/ctet/keycheck.ts <booklet-id> --apply   # write data/<id>.answers.json (refused while a dispute has no ruling)
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, LANE, requireBooklet } from "./config";
import { settleAgainstKey, type PassAnswer, type Settled } from "./keycheck-lib";
import type { KeyAnswer, KeyPart } from "./lib";

const [id, ...flags] = process.argv.slice(2);
const b = requireBooklet(id);
const apply = flags.includes("--apply");

const derivedDir = join(LANE, "derived");
const files = existsSync(derivedDir) ? readdirSync(derivedDir).filter((f) => f.startsWith(`${b.id}.p`) && f.endsWith(".json")) : [];
if (!files.length) throw new Error(`no derived/${b.id}.p*.json yet`);
const answers: PassAnswer[] = files.flatMap((f) => JSON.parse(readFileSync(join(derivedDir, f), "utf8")).answers);

// This booklet's key, by section:number (P-II CDP is read from the math-sci part; draft.ts checked both agree).
const parts: Record<KeyPart, Record<string, KeyAnswer>> = JSON.parse(readFileSync(join(DATA, `${b.id}.key.json`), "utf8")).parts;
const partFor = (section: string): KeyPart =>
  section.startsWith("english") ? "english" : section.startsWith("hindi") ? "hindi" : b.paper === 1 ? "main" : section === "social" ? "social" : "math-sci";
const key = new Map<string, KeyAnswer>();
for (const a of answers) {
  const [section, n] = a.id.split(":");
  const k = parts[partFor(section)]?.[n];
  if (k) key.set(a.id, k);
}

const r = settleAgainstKey(answers, key);
const pct = ((100 * r.score.agreed) / Math.max(1, r.score.scored)).toFixed(1);
console.log(`${b.id}: blind pass ${r.score.agreed}/${r.score.scored} against CBSE's key (${pct}%), ${r.score.highWrong} HIGH-confidence misses, ${r.cancelled.length} dropped by CBSE`);
const bands = { HIGH: 0, MED: 0, LOW: 0 } as Record<string, number>;
for (const a of answers) bands[a.confidence] = (bands[a.confidence] ?? 0) + 1;
console.log(`  confidence: ${Object.entries(bands).map(([k, v]) => `${k} ${v}`).join(", ")}`);

const handFile = join(DATA, `${b.id}.hand.json`);
const hand: Record<string, Omit<Settled, "id">> = existsSync(handFile) ? JSON.parse(readFileSync(handFile, "utf8")) : {};
const open = r.disputes.filter((d) => !hand[d.id]);
for (const d of r.disputes) console.log(`  ${hand[d.id] ? "ruled  " : "DISPUTE"} ${d.id}: pass ${d.pass} (${d.confidence}), key ${d.key}${d.runnerUp ? `; runner-up ${d.runnerUp}` : ""}`);

if (apply) {
  if (open.length) {
    console.log(`refused: ${open.length} dispute(s) without a ruling in data/${b.id}.hand.json`);
    process.exit(1);
  }
  // A hand entry on a question the key and the pass AGREED on adds to it (a
  // notice about a misprint, say) without changing the letter.
  const disputed = new Set(r.disputes.map((d) => d.id));
  const agreed = r.settled.map((s) => {
    const h = hand[s.id];
    if (!h || disputed.has(s.id)) return s;
    if (h.answer && h.answer !== s.answer) throw new Error(`${s.id}: a hand entry may not change an agreed answer (${s.answer} -> ${h.answer})`);
    return { ...s, ...h, answer: s.answer };
  });
  const settled = [...agreed, ...r.disputes.map((d) => ({ id: d.id, ...hand[d.id] }))];
  writeFileSync(
    join(DATA, `${b.id}.answers.json`),
    JSON.stringify({ booklet: b.id, source: `CBSE final key (${b.key}, set ${b.set})`, score: r.score, cancelled: r.cancelled, answers: settled }, null, 1)
  );
  console.log(`wrote data/${b.id}.answers.json (${settled.length} answers)`);
}
