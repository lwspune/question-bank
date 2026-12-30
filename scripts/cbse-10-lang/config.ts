/**
 * CBSE Class 10 LANGUAGE board papers: English Language and Literature (184,
 * papers 2/s/n), Hindi A (002, 3/s/n) and Hindi B (085, 4/s/n), 2022-2026.
 *
 * Apart from scripts/cbse-12-pyq because a language paper has no per-question
 * mark bands: every task is a sub-question, "any ten of twelve" and whole
 * extract sets are choices, and most answers are prose. It reuses the language
 * record builder (scripts/mh-ssc-10/lib.ts) and the any-N-of-M page engine
 * (src/lib/questionPapers/mhPattern.ts).
 *
 * Source: CBSE's own papers and marking schemes, cbse.gov.in, saved under
 * C:\Vilas\PYQVault\PYQs\CBSE\X\{English,Hindi_A,Hindi_B}\<year>\{qp,ms}.
 */
import { join } from "node:path";
export { ORG_ID, CREATED_BY } from "../mh-hsc-12-pyq/config";

export const EXAM_NAME = "CBSE Class 10";
export const DATA = join(__dirname, "data");
export const questionsPath = (id: string) => join(DATA, `${id}.questions.json`);

export type Lang = "english" | "hindi-a" | "hindi-b";
export type Catalog = { subjectName: string; chapters: Record<string, string[]> };

const LESSON = ["Extract-based Questions", "Short Answer Questions", "Long Answer Questions"];
const lessons = (names: string[]) => Object.fromEntries(names.map((n) => [n, LESSON]));

/** One chapter per lesson, in book order, so a student can open the lesson being studied. */
export const FIRST_FLIGHT = [
  "A Letter to God",
  "Dust of Snow",
  "Fire and Ice",
  "Nelson Mandela: Long Walk to Freedom",
  "A Tiger in the Zoo",
  "Two Stories about Flying",
  "How to Tell Wild Animals",
  "The Ball Poem",
  "From the Diary of Anne Frank",
  "Amanda!",
  "Glimpses of India",
  "The Trees",
  "Mijbil the Otter",
  "Fog",
  "Madam Rides the Bus",
  "The Tale of Custard the Dragon",
  "The Sermon at Benares",
  "For Anne Gregory",
  "The Proposal",
];
export const FOOTPRINTS = [
  "A Triumph of Surgery",
  "The Thief's Story",
  "The Midnight Visitor",
  "A Question of Trust",
  "Footprints without Feet",
  "The Making of a Scientist",
  "The Necklace",
  "Bholi",
  "The Book That Saved the Earth",
];
/** Lessons the 2022 papers still ask and the rationalised book dropped. */
export const ENGLISH_OUTDATED = ["The Hundred Dresses [Outdated]", "Animals [Outdated]", "The Hack Driver [Outdated]"];

export const CATALOG: Record<Lang, Catalog> = {
  english: {
    subjectName: "English",
    chapters: {
      "Reading Comprehension": ["Descriptive and Factual Passages", "Case-based Passages with Data"],
      Grammar: [
        "Tenses and Verb Forms",
        "Subject-Verb Agreement",
        "Modals",
        "Reported Speech",
        "Determiners",
        "Prepositions, Pronouns and Connectors",
        "Word Choice and Word Forms",
      ],
      "Writing Skills": ["Formal Letters", "Analytical Paragraphs"],
      ...lessons([...FIRST_FLIGHT, ...FOOTPRINTS, ...ENGLISH_OUTDATED]),
    },
  },
  "hindi-a": { subjectName: "Hindi Course A", chapters: {} },
  "hindi-b": { subjectName: "Hindi Course B", chapters: {} },
};

const PREFIX: Record<string, Lang> = { "2": "english", "3": "hindi-a", "4": "hindi-b" };
const CBSE_CODE: Record<Lang, string> = { english: "184", "hindi-a": "002", "hindi-b": "085" };

export type PaperId = { id: string; year: number; code: string; lang: Lang; set: number; leader: string; sourceFile: string; note: string };

export function parseId(id: string): PaperId {
  const m = /^(20\d\d)-(\d+)-(\d)-(\d)$/.exec(id);
  const lang = m ? PREFIX[m[2]] : undefined;
  if (!m || !lang) throw new Error(`"${id}" is not a CBSE 10 language paper (<year>-2|3|4-<series>-<set>)`);
  const year = Number(m[1]);
  const code = `${m[2]}/${m[3]}/${m[4]}`;
  const subject = CATALOG[lang].subjectName;
  return {
    id,
    year,
    code,
    lang,
    set: Number(m[4]),
    leader: `${year}-${m[2]}-${m[3]}-1`,
    sourceFile: `CBSE_10_${subject.replace(/ /g, "_")}_${year}_${m[2]}-${m[3]}-${m[4]}.pdf`,
    note: `CBSE ${code} (${CBSE_CODE[lang]})`,
  };
}

/**
 * How a paper prints its choices. `fromRows`: the marks are printed on each
 * part, so each row carries its own.
 */
export type SpecBlock = { ref: string; fromRows?: true; each?: number; attempt?: number; or?: true; orOf?: string };
export type Spec = {
  maxMarks: number;
  minutes: number;
  sections: { key: string; title: string; from: number; to: number }[];
  blocks: SpecBlock[];
};

/** Read off the printed 2022 papers (Term 2): seven questions, 40 marks, two hours. */
const ENGLISH_2022: Spec = {
  maxMarks: 40,
  minutes: 120,
  sections: [
    { key: "A", title: "Section A: Reading", from: 1, to: 2 },
    { key: "B", title: "Section B: Writing and Grammar", from: 3, to: 5 },
    { key: "C", title: "Section C: Literature", from: 6, to: 7 },
  ],
  blocks: [
    { ref: "Q1", each: 1, attempt: 5 },
    { ref: "Q2", each: 1, attempt: 5 },
    { ref: "Q3", each: 5, or: true },
    { ref: "Q4", fromRows: true },
    { ref: "Q5", fromRows: true },
    { ref: "Q6", each: 2, attempt: 6 },
    { ref: "Q7", each: 4, attempt: 2 },
  ],
};

/** 2023-2026: eleven questions, 80 marks, three hours. */
const ENGLISH_80: Spec = {
  maxMarks: 80,
  minutes: 180,
  sections: [
    { key: "A", title: "Section A: Reading Skills", from: 1, to: 2 },
    { key: "B", title: "Section B: Grammar and Creative Writing Skills", from: 3, to: 5 },
    { key: "C", title: "Section C: Literature", from: 6, to: 11 },
  ],
  blocks: [
    { ref: "Q1", fromRows: true },
    { ref: "Q2", fromRows: true },
    { ref: "Q3", each: 1, attempt: 10 },
    { ref: "Q4", each: 5, or: true },
    { ref: "Q5", each: 5, or: true },
    { ref: "Q6(a)", fromRows: true },
    { ref: "Q6(b)", fromRows: true, orOf: "Q6(a)" },
    { ref: "Q7(a)", fromRows: true },
    { ref: "Q7(b)", fromRows: true, orOf: "Q7(a)" },
    { ref: "Q8", each: 3, attempt: 4 },
    { ref: "Q9", each: 3, attempt: 2 },
    { ref: "Q10", each: 6, or: true },
    { ref: "Q11", each: 6, or: true },
  ],
};

const SPECS: Partial<Record<Lang, Record<number, Spec>>> = {
  english: { 2022: ENGLISH_2022, 2023: ENGLISH_80, 2024: ENGLISH_80, 2025: ENGLISH_80, 2026: ENGLISH_80 },
};

export function specFor(lang: Lang, year: number): Spec {
  const s = SPECS[lang]?.[year];
  if (!s) throw new Error(`${lang} ${year}: the paper's pattern was not read off its print yet`);
  return s;
}
