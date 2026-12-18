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
  // ── HINDI (code 04, book Yuvakbharati Hindi). Printed in Hindi only, so names
  // are bilingual as in the SSC Marathi paper: "गद्य (Prose)". Chapters are the
  // paper's printed parts; its fourth part (व्यावहारिक हिंदी, अपठित गद्यांश एवं
  // पारिभाषिक शब्दावली) is three, because a student studies them apart.
  Hindi: {
    subjectName: "Hindi",
    chapters: {
      "गद्य (Prose)": [
        "आकलन (Comprehension)",
        "शब्द संपदा (Vocabulary)",
        "अभिव्यक्ति (Personal Expression)",
        "पाठ पर आधारित प्रश्न (Questions on the Lessons)",
        "साहित्य संबंधी सामान्य ज्ञान (Literary General Knowledge)",
      ],
      "पद्य (Poetry)": [
        "आकलन (Comprehension)",
        "शब्द संपदा (Vocabulary)",
        "अभिव्यक्ति (Personal Expression)",
        "रसास्वादन (Poem Appreciation)",
        "साहित्य संबंधी सामान्य ज्ञान (Literary General Knowledge)",
      ],
      "विशेष अध्ययन (Special Study)": [
        "आकलन (Comprehension)",
        "अभिव्यक्ति (Personal Expression)",
        "कनुप्रिया पर आधारित प्रश्न (Questions on Kanupriya)",
      ],
      "व्यावहारिक हिंदी (Applied Hindi)": [
        "पल्लवन (Expansion of Ideas)",
        "आकलन (Comprehension)",
        "पाठ पर आधारित प्रश्न (Questions on the Lessons)",
        "रिक्त स्थान (Fill in the Blanks)",
      ],
      "अपठित गद्यांश (Unseen Passage)": [
        "आकलन (Comprehension)",
        "शब्द संपदा (Vocabulary)",
        "अभिव्यक्ति (Personal Expression)",
      ],
      "पारिभाषिक शब्दावली (Technical Terms)": ["पारिभाषिक शब्द (Technical Terms)"],
      "व्याकरण (Grammar)": [
        "काल परिवर्तन (Tense Change)",
        "अलंकार (Figures of Speech)",
        "रस (Rasa)",
        "मुहावरे (Idioms)",
        "वाक्य शुद्धि (Sentence Correction)",
      ],
    },
  },
  // ── MARATHI (code 02, book Yuvakbharati Marathi). Printed in Marathi only;
  // names bilingual like Hindi. Chapters are the paper's five विभाग, the fifth
  // (व्याकरण व लेखन) split in two because grammar and the essay are studied apart.
  Marathi: {
    subjectName: "Marathi",
    chapters: {
      "गद्य (Prose)": ["आकलन कृती (Comprehension Activities)", "स्वमत (Personal Opinion)"],
      "पद्य (Poetry)": [
        "आकलन कृती (Comprehension Activities)",
        "अभिव्यक्ती (Expression)",
        "ओळींचा अर्थ (Meaning of Lines)",
        "काव्यसौंदर्य (Poetic Beauty)",
        "रसग्रहण (Poem Appreciation)",
      ],
      "साहित्यप्रकार (Literary Forms)": [
        "आकलन कृती (Comprehension Activities)",
        "पाठावर आधारित प्रश्न (Questions on the Lessons)",
      ],
      "उपयोजित मराठी (Applied Marathi)": [
        "मुलाखत (Interview)",
        "माहितीपत्रक (Brochure)",
        "अहवाल (Report)",
        "वृत्तलेख (Feature Article)",
      ],
      "व्याकरण (Grammar)": [
        "वाक्यप्रकार (Sentence Types)",
        "समास (Compound Words)",
        "प्रयोग (Voice)",
        "अलंकार (Figures of Speech)",
        "वाक्प्रचार (Idioms)",
      ],
      "निबंधलेखन (Essay Writing)": ["निबंध (Essay)"],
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
const SUBJECT_CODE: Record<string, string> = { English: "01", Hindi: "04", Marathi: "02" };
const ID_PREFIX: Record<string, string> = { English: "eng", Hindi: "hin", Marathi: "mar" };
const LANGUAGE: Record<string, "hi" | "mr" | undefined> = { Hindi: "hi", Marathi: "mr" };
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
    ...(LANGUAGE[subjectName] ? { language: LANGUAGE[subjectName] } : {}),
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

// June 2026 is not published yet (the board's archive, AglaSem): add it then.
const HINDI_SPECS: Array<[number, string, string, string]> = [
  [2024, "February", "J-802", "MH_HSC_12_Hindi_2024_February_J-802.pdf"],
  [2024, "July", "J-102", "MH_HSC_12_Hindi_2024_July_J-102.pdf"],
  [2025, "February", "J-252", "MH_HSC_12_Hindi_2025_February_J-252.pdf"],
  [2025, "June", "J-312", "MH_HSC_12_Hindi_2025_June_J-312.pdf"],
  [2026, "February", "J-102", "MH_HSC_12_Hindi_2026_February_J-102_pages"],
];

// Marathi: February 2026 is AglaSem's page images; its cover reads 2026 II 12, J-109.
const MARATHI_SPECS: Array<[number, string, string, string]> = [
  [2024, "February", "J-809", "MH_HSC_12_Marathi_2024_February_J-809.pdf"],
  [2024, "July", "J-109", "MH_HSC_12_Marathi_2024_July_J-109.pdf"],
  [2025, "February", "J-259", "MH_HSC_12_Marathi_2025_February_J-259.pdf"],
  [2025, "June", "J-319", "MH_HSC_12_Marathi_2025_June_J-319.pdf"],
  [2026, "February", "J-109", "MH_HSC_12_Marathi_2026_pages"],
];

export const PAPERS: Record<string, Paper> = Object.fromEntries(
  [
    ...ENGLISH_SPECS.map(([year, month, code, file]) => mkPaper("English", year, month, code, file)),
    ...HINDI_SPECS.map(([year, month, code, file]) => mkPaper("Hindi", year, month, code, file)),
    ...MARATHI_SPECS.map(([year, month, code, file]) => mkPaper("Marathi", year, month, code, file)),
  ].map((p) => [p.id, p]),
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
  if (paper.subjectName === "Hindi") return "hscHindi";
  if (paper.subjectName === "Marathi") return "hscMarathi";
  throw new Error(`no marks pattern for ${paper.subjectName}`);
}

/** Subtopics whose printed task IS English words (the student writes the Hindi
 *  or Marathi term), so the mostly-Devanagari language gate cannot apply. */
const PRINTS_ENGLISH = new Set(["पारिभाषिक शब्द (Technical Terms)"]);

/** The rows the language gate (merge.ts, join-answers.ts) reads. */
export function languageGateRows<Q extends { subtopic: string }>(rows: Q[]): Q[] {
  return rows.filter((q) => !PRINTS_ENGLISH.has(q.subtopic));
}

export const questionsJsonPath = (id: string) => join(DATA, `${id}.questions.json`);
