/**
 * MH HSC Class 12 LANGUAGE and Computer Science board papers (2026-12-18).
 *
 * A fourth HSC lane, beside the textbook lane (scripts/stateboard), the science
 * board-paper lane (scripts/mh-hsc-12-pyq/paper) and Geography
 * (scripts/mh-hsc-12-geo-pyq), because a language paper is neither: every task
 * is written, built on a printed passage, poem or prompt, and no key exists
 * anywhere, so every model answer is ours. It follows the SSC Class 10 language
 * papers (scripts/mh-ssc-10, English and Marathi first language) and reuses that
 * lane's pure core (scripts/mh-ssc-10/lib.ts) rather than copying it.
 *
 * Sources (C:\Vilas\PYQVault\PYQs\MH_State_Board\HSC_12_Papers, SOURCES.tsv):
 *   - English: the board's own PDFs, all six sittings 2024-2026.
 *   - Hindi, Marathi: the board's session archives for 2024-2025; February 2026
 *     from AglaSem's re-host of the board print (page images). June 2026 is not
 *     published anywhere yet.
 *   - Computer Science: AglaSem's re-host of the board print only (the board's
 *     archives leave out the bifocal subjects).
 * Every sitting is named by its COVER ("2024 II 21" = February), never by the
 * board's label (it files the June 2025 papers under "July 2025").
 */
import { join } from "node:path";
import { slugify } from "../../src/lib/slug";
import type { PatternName } from "../question-papers/mhPatterns";

export { ORG_ID, CREATED_BY, EXAM_ID } from "../mh-hsc-12-pyq/config";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\MH_State_Board\\HSC_12_Papers";
export const OUT = join(__dirname, "out"); // gitignored: rendered page PNGs
export const DATA = join(__dirname, "data"); // committed: transcription + answers (source of truth)

export type SubjectCatalog = { subjectName: string; chapters: Record<string, string[]> };

export const CATALOG: Record<string, SubjectCatalog> = {
  // ── ENGLISH (code 01, book Yuvakbharati). Chapters are the paper's printed
  // parts in paper order; subtopics are the kinds of task they print. A passage
  // activity that tests grammar or vocabulary stays under its passage's chapter
  // (Prose / Poetry), because it is answered from that passage.
  English: {
    subjectName: "English",
    chapters: {
      Prose: ["Comprehension Activities", "Personal Response", "Grammar in Context", "Vocabulary"],
      "Language Study": [
        "Direct and Indirect Speech",
        "Modal Auxiliaries",
        "Conditional Sentences",
        "Voice",
        "Tenses",
        "Sentence Transformation",
        "Spot the Error",
      ],
      "Summary and Mind Mapping": ["Summary Writing", "Mind Mapping"],
      Poetry: ["Comprehension Activities", "Poetic Devices", "Personal Response", "Composing a Poem", "Poem Appreciation"],
      "Writing Skills": [
        "Drafting a Virtual Message",
        "Statement of Purpose",
        "Group Discussion",
        "E-mail",
        "Report Writing",
        "Interview",
        "Speech",
        "Compering",
        "Expansion of Ideas",
        "Review",
        "Blog",
        "Appeal",
      ],
      Novel: ["Genre and History of the Novel", "To Sir, With Love", "Around the World in Eighty Days", "The Sign of Four"],
    },
  },
};

export type Paper = {
  id: string; // slug → data/<id>.*.json
  subjectName: string; // a CATALOG key; the DB subject must exist under the HSC exam
  year: number; // from the printed cover
  month: string; // from the printed cover ("February", "July", "June")
  paperCode: string; // printed code, e.g. "J-801"
  pdf: string; // absolute path to the source (a PDF, or a folder of page images)
  sourceFile: string; // questions.source_file + upload_jobs.filename (dedup/rollback key)
  note: string; // questions.pyq_note
  /** merge.ts refuses a model answer that breaks the board-answer format. */
  answerStyle: "board";
  /** Transcribed first, answered in a second pass (join-answers.ts). */
  answersLater: true;
  /** "hi" / "mr": printed in that language only (no English row exists). */
  language?: "hi" | "mr";
};

/** The code the board prints for each subject, as in the cover's "ENGLISH (01)". */
const SUBJECT_CODE: Record<string, string> = { English: "01" };
const ID_PREFIX: Record<string, string> = { English: "eng" };
const MONTH_SUFFIX: Record<string, string> = { February: "feb", March: "mar", June: "jun", July: "jul" };

function mkPaper(subjectName: string, year: number, month: string, paperCode: string, file: string): Paper {
  const folder = subjectName.replace(/ /g, "_");
  return {
    id: `${ID_PREFIX[subjectName]}-${year}-${MONTH_SUFFIX[month]}`,
    subjectName,
    year,
    month,
    paperCode,
    pdf: join(SOURCE_ROOT, folder, file),
    sourceFile: `MH_HSC_12_${folder}_${year}_${month}.pdf`,
    note: `Maharashtra HSC Class 12 board question paper, ${subjectName} (subject code ${SUBJECT_CODE[subjectName]}), ${month} ${year} sitting (paper code ${paperCode})`,
    answerStyle: "board",
    answersLater: true,
  };
}

const ENGLISH_SPECS: Array<[number, string, string, string]> = [
  [2024, "February", "J-801", "MH_HSC_12_English_2024_February_J-801.pdf"],
  [2024, "July", "J-101", "MH_HSC_12_English_2024_July_J-101.pdf"],
  [2025, "February", "J-251", "MH_HSC_12_English_2025_February_J-251.pdf"],
  [2025, "June", "J-311", "MH_HSC_12_English_2025_June_J-311.pdf"],
  [2026, "February", "J-101", "MH_HSC_12_English_2026_February_J-101.pdf"],
  [2026, "June", "J-201", "MH_HSC_12_English_2026_June_J-201.pdf"],
];

export const PAPERS: Record<string, Paper> = Object.fromEntries(
  ENGLISH_SPECS.map(([year, month, code, file]) => mkPaper("English", year, month, code, file)).map((p) => [p.id, p]),
);

export function requirePaper(id: string | undefined): Paper {
  const p = id ? PAPERS[id] : undefined;
  if (!p) throw new Error(`unknown paper "${id}". Known: ${Object.keys(PAPERS).join(", ")}`);
  return p;
}

export function paperCatalogs(paper: Paper): SubjectCatalog[] {
  const cat = CATALOG[paper.subjectName];
  if (!cat) throw new Error(`no catalog for subject "${paper.subjectName}"`);
  return [cat];
}

/** /question-papers slug + group, the same shape as the other HSC papers. */
export function paperSlugs(paper: Paper): { slug: string; groupSlug: string } {
  const month = paper.month.toLowerCase();
  return { slug: `${slugify(paper.subjectName)}-${paper.year}-${month}`, groupSlug: `${paper.year}-${month}` };
}

/** What scripts/question-papers/build.ts hands mhManifest for one paper: the
 *  same slug, title and sitting shape as the other HSC board papers. */
export function paperMeta<Q>(paper: Paper, questions: Q[]) {
  return {
    ...paperSlugs(paper),
    title: `Maharashtra HSC Class 12 ${paper.subjectName} ${paper.month} ${paper.year}`,
    year: paper.year,
    sitting: paper.month,
    paperCode: paper.paperCode ?? null,
    questions,
  };
}

/** The marks pattern each paper family prints (scripts/question-papers/mhPatterns.ts). */
export function patternFor(paper: Paper): PatternName {
  if (paper.subjectName === "English") return "hscEnglish";
  throw new Error(`no marks pattern for ${paper.subjectName}`);
}

export const questionsJsonPath = (id: string) => join(DATA, `${id}.questions.json`);
