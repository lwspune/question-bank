// Pure core for the Telangana Board Class 12 lane (tests/ts-12-lib.test.ts).
//
// A paper is one JSON file, data/<id>.questions.json, English only, written
// SOLVED: every row carries its model answer. Every Telangana second-year paper
// is written: Section A (very short, 2 marks, all compulsory), Section B (short,
// "answer any N") and Section C (long, "answer any N"). A row's ref is "Q<n>",
// its printed number.
import { subjectiveContentHash } from "../../src/lib/upload/hash";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import type { ParsedRowPayload } from "../../src/lib/upload/validate";
import { findLatexImbalance, findTableWithoutSeparator } from "../upsc/lib";
import { solverVoice } from "../ras/lib";
import { upManifest } from "../../src/lib/questionPapers/upManifest";
import type { ManifestResult } from "../../src/lib/questionPapers/manifest";
import { EXAM_NAME_TS_12, KINDS, PAPER_RULES, SECTIONS, type TsPaperKind } from "./config";

export type TsQuestion = {
  /** "Q<n>", the printed number. */
  ref: string;
  /** As printed: "16". */
  questionNumber: string;
  /** The printed section: A, B or C. */
  section: string;
  marks: number;
  format: "subjective";
  chapter: string;
  subtopic: string;
  /** The bank's own scale (the `difficulty` enum, migration 0001). */
  difficulty: "EASY" | "MODERATE" | "HARD";
  stem: string;
  context?: string;
  solution?: string;
  /** What the transcriber saw and did not "fix". */
  _flag?: string;
};

export type TsPaper = {
  /** The printed paper code, e.g. "0219". */
  paper: string;
  year: number;
  kind: TsPaperKind;
  /** Pages in the scan. */
  pages?: number;
  questions: TsQuestion[];
};

/** Every row of a paper carries this, so one DELETE removes exactly that paper. */
export function sourceFileFor(p: TsPaper): string {
  return `ts-12-pyq-${p.year}-${p.paper}`;
}

/** The public sitting note (the printed paper code); the year is pyq_year. */
export function pyqNoteFor(p: TsPaper): string {
  return p.paper;
}

const prose = (s: string) => s.replace(/\\\([\s\S]*?\\\)/g, " ");
const NOT_ENGLISH = /[\u{0C00}-\u{0C7F}\u{0600}-\u{06FF}\u{0900}-\u{097F}]/u; // Telugu, Urdu, Devanagari
const REF = /^Q(\d+)$/;

/** The mark each section prints for one question. */
function sectionMark(kind: TsPaperKind, section: string): number | undefined {
  const maths = kind === "maths2a" || kind === "maths2b";
  return ({ A: 2, B: 4, C: maths ? 7 : 8 } as Record<string, number>)[section];
}

/** Every hard error in a SOLVED paper. Empty = ok. */
export function paperIssues(p: TsPaper, catalog: Map<string, string[]>): string[] {
  const out: string[] = [];
  if (!KINDS[p.kind]) return [`paper: unknown kind "${p.kind}"`];
  const seen = new Set<string>();
  let lastSection = -1;
  p.questions.forEach((q, i) => {
    const id = q.ref;
    if (seen.has(q.ref)) out.push(`${id}: duplicate ref`);
    seen.add(q.ref);
    const m = REF.exec(q.ref);
    if (!m) out.push(`${id}: ref must be Q<n>`);
    else {
      if (m[1] !== q.questionNumber) out.push(`${id}: ref says ${m[1]} but questionNumber is "${q.questionNumber}"`);
      if (Number(m[1]) !== i + 1) out.push(`${id}: row ${i + 1} (want the printed order Q1, Q2, ...)`);
    }
    const at = SECTIONS.indexOf(q.section);
    if (at < 0) out.push(`${id}: section "${q.section}" (want ${SECTIONS.join(", ")})`);
    else {
      if (at < lastSection) out.push(`${id}: section ${q.section} after section ${SECTIONS[lastSection]}`);
      lastSection = Math.max(lastSection, at);
      const want = sectionMark(p.kind, q.section);
      if (want !== q.marks) out.push(`${id}: marks ${q.marks} (Section ${q.section} prints ${want})`);
    }
    if (q.format !== "subjective") out.push(`${id}: format "${q.format as string}" (every Telangana question is written)`);

    const subs = catalog.get(q.chapter);
    if (!subs) out.push(`${id}: chapter "${q.chapter}" is not in the catalog`);
    else if (!subs.includes(q.subtopic)) out.push(`${id}: subtopic "${q.subtopic}" is not under ${q.chapter}`);
    if (!["EASY", "MODERATE", "HARD"].includes(q.difficulty)) out.push(`${id}: difficulty "${q.difficulty}" (want EASY, MODERATE or HARD)`);

    const fields: [string, string | undefined][] = [
      ["stem", q.stem],
      ["context", q.context],
      ["solution", q.solution],
    ];
    if (!q.stem?.trim()) out.push(`${id}: stem is blank`);
    for (const [name, text] of fields) {
      if (!text) continue;
      if (NOT_ENGLISH.test(text)) out.push(`${id}: ${name} carries Telugu, Urdu or Hindi (English only)`);
      const latex = findLatexImbalance(text);
      if (latex) out.push(`${id}: ${name}: ${latex}`);
      const table = findTableWithoutSeparator(text);
      if (table) out.push(`${id}: ${name}: ${table}`);
      if (normalizeNewlines(text) !== text) out.push(`${id}: ${name} has a literal \\n`);
      // A backslash command eaten by a newline conversion leaves its tail at a line start.
      if (/(^|\n)(eg|otin|abla|eq)\b/.test(text)) out.push(`${id}: ${name}: a line starts with the tail of a LaTeX command (\\neg, \\notin, ...)`);
    }

    if (!q.solution?.trim()) out.push(`${id}: no solution`);
    else {
      if (hasMethodNote(q.solution)) out.push(`${id}: solution carries a method note (owner rule 2026-11-22)`);
      let own = prose(q.solution).replace(/\b[\w]+(?:-[\w]+)+\b/g, " ");
      for (const mm of `${q.stem} ${q.context ?? ""}`.matchAll(/\S+\s+[Mm][ey]\s+\S+/g)) own = own.split(mm[0]).join(" ");
      const voice = solverVoice(own);
      if (voice.length) out.push(`${id}: solution reads as solver notes (${voice.join(", ")})`);
    }
  });

  const rules = PAPER_RULES[p.kind];
  if (p.questions.length !== rules.rows) out.push(`paper: ${p.questions.length} rows, the ${KINDS[p.kind].paperName} prints ${rules.rows}`);
  return [...new Set(out)];
}

/** A solved paper -> the rows commitStaged takes. */
export function buildRows(p: TsPaper): ParsedRowPayload[] {
  const kind = KINDS[p.kind];
  return p.questions.map((q, i) => ({
    sourceRow: i + 1,
    questionNumber: q.questionNumber,
    subjectName: kind.subjectName,
    chapterName: q.chapter,
    subtopicName: q.subtopic,
    text: q.stem,
    difficulty: q.difficulty as ParsedRowPayload["difficulty"],
    ...(q.context ? { context: q.context } : {}),
    ...(q.solution ? { solution: q.solution } : {}),
    questionFormat: "subjective" as const,
    options: [],
    contentHash: subjectiveContentHash(q.stem, q.context ?? null),
  }));
}

/**
 * A committed paper as /question-papers prints it (scripts/question-papers/
 * build.ts): Section A whole, Sections B and C at `attempt` x their mark. A
 * paper whose sum misses the printed maximum is refused there.
 */
export function tsManifest(p: TsPaper): ManifestResult {
  const kind = KINDS[p.kind];
  const rules = PAPER_RULES[p.kind];
  const slug = `${p.year}-${p.paper}`;
  return upManifest(
    { slug, groupSlug: slug, title: `${EXAM_NAME_TS_12} ${kind.paperName} ${p.year} (${p.paper})`, year: p.year, paperCode: p.paper },
    p.questions.map((q) => ({ ref: q.ref, questionNumber: q.questionNumber, section: q.section, marks: q.marks, alternativeTo: null })),
    buildRows(p).map((r) => r.contentHash),
    { maxMarks: rules.maxMarks, minutes: rules.minutes, blocks: rules.blocks, sectionWord: "Section" }
  );
}
