/**
 * Merge a paper's transcription batches and check them.
 *
 *   npx tsx scripts/mpsc/merge.ts 2024-b            # report only
 *   npx tsx scripts/mpsc/merge.ts 2024-b --write    # also write data/<id>.merged.json
 *   npx tsx scripts/mpsc/merge.ts 2024-b --show     # print each question's keyed option (both languages)
 *
 * Reads data/<id>.t*.json (the batches, in any order) + data/<id>.key.json.
 * Reports: coverage 1..100, duplicates, the EN/MR parity probe, and the literal
 * "\n" guard commitStaged would otherwise refuse at write time. `--show` is the
 * key-fit read: the keyed option printed beside its stem, so a shifted key or a
 * mis-numbered question is visible to a reader before anything is committed.
 *
 * data/<id>.waivers.json ({"55": "why"}) silences a parity flag that was READ
 * against the page and found to be a genuine print difference (e.g. Marathi
 * "८ व्या" where English prints "Eighth"). A waiver needs a reason, and a waived
 * flag is still counted in the summary so it never disappears.
 *
 * A paper with a fixed chapter list (config.ts Paper.chapters — State Services
 * GS and CSAT) is held to it, and when data/<id>.boxes.json exists (the coaching
 * marks drawn on the scan) every mark is compared with the official key.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DATA_DIR, dataPath, expectedNumbers, requirePaper } from "./config";
import { badDifficulties, markDisagreements, offListChapters, parityIssues, type BilingualQuestion, type KeyLetter } from "./lib";
import { hasBareDollar } from "../lib/textProbes";

export function loadBatches(id: string): BilingualQuestion[] {
  const files = readdirSync(DATA_DIR).filter((f) => f.startsWith(`${id}.t`) && f.endsWith(".json")).sort();
  return files.flatMap((f) => JSON.parse(readFileSync(join(DATA_DIR, f), "utf8")) as BilingualQuestion[]);
}

function main() {
  const args = process.argv.slice(2);
  const paper = requirePaper(args.find((a) => !a.startsWith("--")));
  const qs = loadBatches(paper.id).sort((a, b) => a.n - b.n);
  const keyFile = dataPath(paper.id, "key");
  const key: Record<string, KeyLetter> = existsSync(keyFile) ? JSON.parse(readFileSync(keyFile, "utf8")).key : {};

  const seen = new Map<number, number>();
  for (const q of qs) seen.set(q.n, (seen.get(q.n) ?? 0) + 1);
  const dupes = [...seen].filter(([, c]) => c > 1).map(([n]) => n);
  const missing: number[] = [];
  for (const n of expectedNumbers(paper)) if (!seen.has(n)) missing.push(n);
  const extra = qs.filter((q) => paper.omitted?.[q.n]).map((q) => q.n);

  const waiverFile = dataPath(paper.id, "waivers");
  const waivers: Record<string, string> = existsSync(waiverFile) ? JSON.parse(readFileSync(waiverFile, "utf8")) : {};
  let parity = 0;
  let waived = 0;
  let literal = 0;
  // A bare $ renders as a maths zone (audit:text BARE_DOLLAR). Warn only: shipped papers were escaped in the DB without a hash change.
  const dollars: string[] = [];
  for (const q of qs) {
    const issues = parityIssues(q);
    if (q.printNote && hasBareDollar(q.printNote)) dollars.push(`Q${q.n} note`);
    for (const lang of ["en", "mr"] as const) {
      const v = q[lang];
      if (!v) continue;
      if ([v.stem, v.context ?? "", ...v.options].some(hasBareDollar)) dollars.push(`Q${q.n} ${lang}`);
      for (const s of [v.stem, v.context ?? "", ...v.options]) if (/\\n(?![a-z])/.test(s)) literal++;
    }
    if (issues.length && waivers[q.n]) {
      waived++;
    } else if (issues.length) {
      parity++;
      console.log(`Q${q.n}: ${issues.join(" · ")}`);
    }
    if (args.includes("--show")) {
      const k = key[q.n];
      const idx = k && k !== "#" ? "ABCD".indexOf(k) : -1;
      const v = (q.en ?? q.mr)!;
      const other = q.en && q.mr ? q.mr : null; // printed in one language only: no second column
      console.log(
        `Q${q.n} [${k ?? "?"}] ${v.stem.split("\n")[0].slice(0, 90)}\n    -> ${idx >= 0 ? v.options[idx] : "(cancelled)"}  |  ${idx >= 0 && other ? other.options[idx] : ""}`
      );
    }
  }

  // State Services: a fixed chapter list, and the coaching marks read against the key.
  const offList = paper.chapters ? offListChapters(qs, paper.chapters) : [];
  for (const o of offList) console.log(`off-list chapter — ${o}`);
  const badDiff = badDifficulties(qs);
  for (const d of badDiff) console.log(`bad difficulty — ${d}`);
  const marksFile = dataPath(paper.id, "boxes");
  let marksNote = "";
  if (existsSync(marksFile)) {
    const marks: Record<string, KeyLetter | null> = JSON.parse(readFileSync(marksFile, "utf8"));
    const dis = markDisagreements(marks, key);
    for (const d of dis) console.log(`Q${d.n}: boxes.json mark ${d.mark}, key ${d.key ?? "(none)"}`);
    const marked = Object.values(marks).filter((v) => v !== null).length; // a question with no mark is not an agreement
    marksNote = ` · marks vs key ${marked - dis.length}/${marked} agree`;
  }

  console.log(
    `\n${paper.id}: ${qs.length} transcribed · missing ${missing.length ? `[${missing.join(",")}]` : "none"}` +
      ` · dupes ${dupes.length ? `[${dupes.join(",")}]` : "none"} · parity flags ${parity} (waived ${waived}) · literal \\n ${literal}` +
      ` · figures ${qs.filter((q) => q.figure).length} · print notes ${qs.filter((q) => q.printNote).length}` +
      ` · off-list ${offList.length}${marksNote}` +
      (dollars.length ? ` · BARE $ ${dollars.length} [${dollars.join(", ")}]: write \\$` : "")
  );
  if (args.includes("--write")) {
    if (missing.length || dupes.length) throw new Error("refusing to write an incomplete or duplicated paper");
    if (extra.length) throw new Error(`refusing to write omitted question(s) ${extra.join(", ")} (config.ts omitted)`);
    if (offList.length) throw new Error("refusing to write a paper with off-list chapters");
    if (badDiff.length) throw new Error("refusing to write a paper with a difficulty other than EASY, MODERATE or HARD");
    writeFileSync(dataPath(paper.id, "merged"), JSON.stringify({ paper: paper.id, questions: qs }, null, 1));
    console.log(`wrote ${dataPath(paper.id, "merged")}`);
  }
}

if (/merge\.ts$/.test(process.argv[1] ?? "")) main();
