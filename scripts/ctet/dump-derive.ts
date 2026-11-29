/**
 * Step 6: write the blind-derivation packets for a booklet (DERIVATION_BRIEF.md).
 * Each packet holds the question as printed, in English (Hindi for the Hindi
 * language questions), its passage and its figure path: NO subject, chapter,
 * difficulty, transcription notes or key.
 *
 *   npx tsx scripts/ctet/dump-derive.ts <booklet-id> [perPacket=40]
 *
 * Reads  data/<id>.merged.json, figures/<id>/<section>-<n>.png
 * Writes out/derive/<id>.p<N>.json
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, LANE, OUT, requireBooklet } from "./config";
import { keyOf, type BandQuestion } from "./merge-lib";

const [id, per] = process.argv.slice(2);
const b = requireBooklet(id);
const size = Number(per ?? 40);
const questions: BandQuestion[] = JSON.parse(readFileSync(join(DATA, `${b.id}.merged.json`), "utf8")).questions;
const dir = join(OUT, "derive");
mkdirSync(dir, { recursive: true });

const items = questions.map((q) => {
  const hindi = q.section.startsWith("hindi");
  const fig = join(LANE, "figures", b.id, `${q.section}-${q.number}.png`);
  if (q.figure && !existsSync(fig)) throw new Error(`${keyOf(q)} needs ${fig}: run crop.py first`);
  const stem = hindi ? q.hi!.stem : q.stem!;
  const options = hindi ? q.hi!.options : q.options!;
  const context = hindi ? q.hi?.context : q.context;
  return {
    id: keyOf(q),
    stem,
    options: options.map((text, i) => ({ label: "ABCD"[i], text })),
    ...(context ? { context } : {}),
    ...(q.figure ? { figureImage: fig } : {}),
  };
});

let n = 0;
for (let i = 0; i < items.length; i += size) {
  n++;
  const name = `${b.id}.p${n}`;
  writeFileSync(join(dir, `${name}.json`), JSON.stringify({ packet: name, paper: `CTET ${b.sitting}, Paper ${b.paper === 1 ? "I" : "II"}`, questions: items.slice(i, i + size) }, null, 1));
  console.log(`${name}: ${Math.min(size, items.length - i)} questions`);
}
