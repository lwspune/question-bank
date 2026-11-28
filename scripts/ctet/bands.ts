/**
 * Step 2: cut a booklet into bands of pages for the transcription agents and
 * write one packet per band. A packet carries the band's pages and the English
 * DRAFTS of the questions that start on them, with NO answer: the key never
 * reaches an agent.
 *
 *   npx tsx scripts/ctet/bands.ts <booklet-id|all> [pagesPerBand=10]
 *
 * Reads  data/<id>.draft.json, out/<id>/pNN.png
 * Writes out/<id>/bands/b<N>.json   { booklet, paper, band, pages, drafts }
 *        prints one line per band: the agent's assignment
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { BOOKLETS, DATA, OUT, requireBooklet, type Booklet } from "./config";
import type { Draft } from "./lib";

function run(b: Booklet, perBand: number) {
  const draftFile = join(DATA, `${b.id}.draft.json`);
  if (!existsSync(draftFile)) throw new Error(`${draftFile} not found: run draft.ts first`);
  const drafts: (Draft & { key?: unknown })[] = JSON.parse(readFileSync(draftFile, "utf8")).drafts;
  const pages = readdirSync(join(OUT, b.id)).filter((f) => /^p\d+\.png$/.test(f)).length;
  // Page 1 is the cover and the last page the back-cover instructions: no questions.
  const first = 2;
  const last = pages - 1;
  const dir = join(OUT, b.id, "bands");
  mkdirSync(dir, { recursive: true });
  let n = 0;
  for (let from = first; from <= last; from += perBand) {
    n++;
    const to = Math.min(last, from + perBand - 1);
    const mine = drafts
      .filter((d) => d.page >= from && d.page <= to)
      .map(({ key: _key, ...rest }) => rest); // never ship the answer
    const packet = { booklet: b.id, paper: b.paper, band: `b${n}`, pages: [from, to], drafts: mine };
    writeFileSync(join(dir, `b${n}.json`), JSON.stringify(packet, null, 1));
    console.log(`${b.id} b${n}  pages ${from}-${to}  ${mine.length} English drafts`);
  }
}

const [arg, per] = process.argv.slice(2);
for (const b of arg === "all" ? BOOKLETS : [requireBooklet(arg)]) run(b, Number(per ?? 10));
