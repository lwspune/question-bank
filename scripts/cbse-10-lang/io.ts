import { existsSync, readFileSync, readdirSync } from "node:fs";
import { CATALOG, DATA, parseId, questionsPath } from "./config";
import { resolveCopies, type LangPaper, type LangPaperFile } from "./lib";
import { buildPaperRecords } from "../mh-ssc-10/lib";

/** The same notice the CBSE Maths, Science and Social Science papers carry (migration 0119). */
const VOIDED = "Voided by CBSE: the marking scheme gives the mark to every student who attempted it.";

export function readFile(id: string): LangPaperFile {
  const path = questionsPath(id);
  if (!existsSync(path)) throw new Error(`${id} is not transcribed yet (${path})`);
  return JSON.parse(readFileSync(path, "utf8"));
}
export const readPaper = (id: string): LangPaper => resolveCopies(readFile(id), readFile);
export const transcribedIds = (): string[] =>
  readdirSync(DATA)
    .filter((f) => /^\d{4}-[234]-\d-\d\.questions\.json$/.test(f))
    .map((f) => f.replace(".questions.json", ""))
    .sort();
/** Upload rows for a paper, and what it warns about. */
export function paperRecords(id: string, paper = readPaper(id)) {
  const r = buildPaperRecords(CATALOG[parseId(id).lang], paper.questions);
  const rows = r.rows.map((row, i) => (paper.questions[i]._noCorrectOption ? { ...row, cancelledNote: VOIDED } : row));
  return { ...r, rows };
}
