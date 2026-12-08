// Extract a chapter's Group E files (Cadetprep AFCAT Reasoning figure sets) to
// data/<chapter>/<key>.source.json. One row per printed question; `n` is the
// printed number, so an id is file x question ("03-12").
//
//   npx tsx scripts/afcat/extract-figureset.ts <chapterId> [--files=a,b]
//
// The page is Word's "filtered HTML" save (Windows-1252). Each question's
// picture is checked to exist beside the page and recorded as a path relative
// to the page's folder; attach-figures converts it to PNG and uploads it after
// the commit. Options that are only the picture's labels become "Figure (a)"
// and keep their printed order (lockOptionOrder).
//
// The page's key and the .xlsx key are the SAME source written twice; where
// they disagree the row carries a flag, and neither decides anything: the
// blind pass does. Prints counts only, never a key.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import * as XLSX from "xlsx";
import { requireChapter, DATA, sourcePathOf } from "./config";
import { filesArg } from "./read";
import { applyTextFixes, figureOptionTexts, parseFigureSetHtml, type SourceFile, type SourceRecord } from "./lib";

const chapter = requireChapter(process.argv[2]);
const only = filesArg();
mkdirSync(join(DATA, chapter.id), { recursive: true });

/** The .xlsx key: rows of [question number, letter, ...]; a header row, if any, is skipped. */
function readKeySheet(path: string): Map<number, string> {
  const wb = XLSX.read(readFileSync(path), { type: "buffer" });
  const aoa = XLSX.utils.sheet_to_json<(string | number)[]>(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: "", blankrows: false });
  const out = new Map<number, string>();
  for (const row of aoa) {
    const n = Number(row[0]);
    const letter = String(row[1] ?? "").trim().toUpperCase();
    if (Number.isInteger(n) && n > 0 && /^[A-D]$/.test(letter)) out.set(n, letter);
  }
  return out;
}

for (const file of chapter.files) {
  if (file.group !== "E" || (only && !only.includes(file.key))) continue;
  const pagePath = sourcePathOf(file);
  const html = applyTextFixes(new TextDecoder("windows-1252").decode(readFileSync(pagePath)), file.textFixes ?? [], file.key);
  const { questions, errors } = parseFigureSetHtml(html);
  if (errors.length) throw new Error(`${file.key}: ${errors.join("; ")}`);
  const sheet = file.keySheet ? readKeySheet(join(dirname(pagePath), file.keySheet)) : null;

  const missing: string[] = [];
  const records: SourceRecord[] = questions.map((q) => {
    if (q.image && !existsSync(join(dirname(pagePath), q.image))) missing.push(`Q${q.n} ${q.image}`);
    const { options, lockOrder } = figureOptionTexts(q.options);
    const flags: string[] = [];
    const second = sheet?.get(q.n);
    if (sheet && !second) flags.push("the .xlsx key has no row for this question");
    else if (second && second !== q.key) flags.push(`the page's key and the .xlsx key disagree`);
    if (q.explanation) flags.push("the page prints an explanation");
    const r: SourceRecord = {
      n: q.n,
      stem: q.stem || file.defaultStem || "",
      options,
      key: q.key,
      keyValue: second && second !== q.key ? `.xlsx key ${second}` : undefined,
      keySolution: q.explanation || undefined,
    };
    if (q.image) r.image = q.image;
    if (lockOrder) r.lockOptionOrder = true;
    if (flags.length) r.flags = flags;
    return r;
  });
  if (missing.length) throw new Error(`${file.key}: pictures not found beside the page: ${missing.join(", ")}`);
  const noStem = records.filter((r) => !r.stem.trim()).map((r) => r.n);
  if (noStem.length) throw new Error(`${file.key}: no stem on Q${noStem.join(", Q")}: set defaultStem in config`);

  const src: SourceFile & { transcribed: string } = {
    path: file.path,
    group: "E",
    transcribed: "read from the Cadetprep figure-set page by extract-figureset.ts (n = printed number); the key is the source's, kept as evidence",
    questions: records,
  };
  writeFileSync(join(DATA, chapter.id, `${file.key}.source.json`), JSON.stringify(src, null, 2) + "\n");
  const pics = records.filter((r) => r.image).length;
  const locked = records.filter((r) => r.lockOptionOrder).length;
  const flagged = records.filter((r) => r.flags?.length).length;
  console.log(`${file.key}: ${records.length} rows, ${pics} with a picture, ${locked} with figure options (order locked)${sheet ? `, ${flagged} flagged` : ""}`);
}
