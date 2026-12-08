// Pure core for the Karnataka SSLC lane (tests/kseab-sslc-lib.test.ts), a copy
// of the MP Board Class 10 lane (scripts/mpbse-10) in KSEAB's paper shape.
//
// A paper is one JSON file, data/<id>.questions.json, English only, written
// SOLVED: every row carries its solution and every MCQ its answer (no KSEAB key
// for these sets; the answers are ours). derived/<id>.blind.json keeps the
// blind pass (`answers`) and a reader's pen marks off the scan (`ticks`, a
// second reading, never a key); a stored answer that differs from either needs
// an entry in data/<id>.settled.json, or tickDisputes names it and commit
// refuses.
//
// The paper numbers its questions 1-38 straight through, under printed Roman
// sections (I, II, ...) that group them by marks; Science also prints Part A
// (Physics), B (Chemistry) and C (Biology), each restarting at I, so a Science
// row's section is its part. A question is one row: ref "Q9", printed "9"; an
// OR alternative is its own row ("Q25OR", "25 (OR)", alternativeTo "Q25").
//
// An MCQ with two right printed options keeps the answer the board most likely
// keyed and carries `grace` (src/lib/mocks/flawed.json), with a Note in its
// solution; an MCQ with none carries noCorrectOption + grace.
import { contentHash, subjectiveContentHash } from "../../src/lib/upload/hash";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import type { OptionLabel, ParsedRowPayload } from "../../src/lib/upload/validate";
import { findLatexImbalance, findTableWithoutSeparator } from "../upsc/lib";
import { solverVoice } from "../ras/lib";
import { upManifest } from "../../src/lib/questionPapers/upManifest";
import type { ManifestResult } from "../../src/lib/questionPapers/manifest";
import { EXAM_NAME_KA_10, PAPER_RULES, SCIENCE_PARTS, SUBJECTS, type KaSubjectKey } from "./config";

export type Label = "A" | "B" | "C" | "D";
const LABELS: Label[] = ["A", "B", "C", "D"];

export type KaQuestion = {
  /** Unique within the paper: "Q9", "Q25OR" (a part, "Q36a", if a paper ever splits one). */
  ref: string;
  /** As printed: "9", "25 (OR)". */
  questionNumber: string;
  /** The printed Roman section ("I" to "X"); in Science the part ("A", "B", "C"). */
  section: string;
  marks: number;
  format: "mcq" | "subjective";
  chapter: string;
  subtopic: string;
  /** The bank's own scale (the `difficulty` enum, migration 0001). */
  difficulty: "EASY" | "MODERATE" | "HARD";
  stem: string;
  context?: string;
  options?: { label: string; text: string }[];
  answer?: Label;
  /** A defective MCQ where no printed option is right. */
  noCorrectOption?: boolean;
  /** Why this MCQ is given to every candidate in mocks (src/lib/mocks/flawed.json). */
  grace?: string;
  solution?: string;
  /** The ref of the question this OR alternative replaces. */
  alternativeTo?: string;
  /** The question's printed figure: 1-based page of the scan, box as page fractions. */
  figure?: {
    page: number;
    region: [number, number, number, number];
    /** Boxes (page fractions) painted white by crop.py: a reader's mark on the scan. */
    mask?: [number, number, number, number][];
    /** A grey level (0-255): the crop turns grey and anything lighter goes white (crop.py), to drop a photographed page's watermark. */
    ink?: number;
    /** Boxes (page fractions) round a stray mark such as the stamped letter: dark blobs wholly inside each are painted white (crop.py). */
    clear?: [number, number, number, number][];
    /** Lines (x1, y1, x2, y2 as page fractions, then a width in pixels) drawn back where the stamp's removal cut the figure's own line (crop.py). */
    line?: [number, number, number, number, number][];
    /** Labels written back (x, y of the top-left as page fractions, size in pixels, "i" italic or "r" roman, the text) where the stamp's removal damaged one (crop.py). */
    text?: [number, number, number, "i" | "r", string][];
    /** Drawn anew by redraw.py (the stamp sat on a vertex or label the scan cannot give back); the region still names where it was printed. */
    redraw?: boolean;
  };
  /** What the transcriber saw and did not "fix". */
  _flag?: string;
};

export type KaPaper = {
  /** "<code>-<set>", e.g. "83E-A". */
  paper: string;
  year: number;
  subject: KaSubjectKey;
  pages?: string;
  questions: KaQuestion[];
};

/** Every row of a paper carries this, so one DELETE removes exactly that paper. */
export function sourceFileFor(p: KaPaper): string {
  return `kseab-sslc-pyq-${p.year}-${p.paper}`;
}

/** The public sitting note; the year is pyq_year. Every paper here is SSLC Exam 1. */
export function pyqNoteFor(p: KaPaper): string {
  return `Exam 1, Set ${p.paper.split("-")[1]}`;
}

/** "81E" -> "81-E", as the cover prints it. */
const printedCode = (code: string) => code.replace(/^(\d+)([A-Z])$/, "$1-$2");

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

const prose = (s: string) => s.replace(/\\\([\s\S]*?\\\)/g, " ");
const INDIC = /[ऀ-ॿಀ-೿]/;
const REF = /^Q(\d+)([a-z]*|OR\d?)$/;

/** The printed number a ref stands for: Q1i -> "1(i)", Q6 -> "6", Q6OR -> "6 (OR)". */
function printedFor(ref: string): string | null {
  const m = REF.exec(ref);
  if (!m) return null;
  if (m[2].startsWith("OR")) return `${m[1]} (OR)`;
  return m[2] ? `${m[1]}(${m[2]})` : m[1];
}

/** Every hard error in a SOLVED paper. Empty = ok. */
export function paperIssues(p: KaPaper, catalog: Map<string, string[]>, opts: { expectMcq?: number } = {}): string[] {
  const out: string[] = [];
  if (!SUBJECTS[p.subject]) return [`paper: unknown subject "${p.subject}"`];
  const seen = new Set<string>();
  for (const q of p.questions) {
    const id = q.ref;
    if (seen.has(q.ref)) out.push(`${id}: duplicate ref`);
    const printed = printedFor(q.ref);
    if (!printed) out.push(`${id}: ref must be Q<n>, Q<n><part> or Q<n>OR`);
    else if (printed !== q.questionNumber) out.push(`${id}: ref says ${printed} but questionNumber is "${q.questionNumber}"`);
    if (p.subject === "science") {
      if (!SCIENCE_PARTS[q.section]) out.push(`${id}: section "${q.section}" (Science prints Part A, B or C)`);
    } else if (!ROMAN.includes(q.section)) out.push(`${id}: section "${q.section}" (want the printed Roman numeral, I to X)`);
    if (q.figure) {
      const [l, t, r, b] = q.figure.region ?? [];
      if (!(Number.isInteger(q.figure.page) && q.figure.page >= 1)) out.push(`${id}: figure page ${q.figure.page}`);
      if (![l, t, r, b].every((v) => typeof v === "number" && v >= 0 && v <= 1) || !(l < r && t < b))
        out.push(`${id}: figure region must be [left, top, right, bottom] fractions, left < right, top < bottom`);
    }
    const isOr = /OR\d?$/.test(q.ref);
    if (isOr) {
      const base = `Q${REF.exec(q.ref)?.[1]}`;
      if (q.alternativeTo !== base) out.push(`${id}: an OR row must name ${base}`);
      else if (!seen.has(base)) out.push(`${id}: OR names ${base}, which is not before it`);
    } else if (q.alternativeTo) out.push(`${id}: only an OR row names alternativeTo`);
    seen.add(q.ref);

    const subs = catalog.get(q.chapter);
    if (!subs) out.push(`${id}: chapter "${q.chapter}" is not in the catalog`);
    else if (!subs.includes(q.subtopic)) out.push(`${id}: subtopic "${q.subtopic}" is not under ${q.chapter}`);
    if (!["EASY", "MODERATE", "HARD"].includes(q.difficulty)) out.push(`${id}: difficulty "${q.difficulty}" (want EASY, MODERATE or HARD)`);
    if (!(q.marks > 0)) out.push(`${id}: marks ${q.marks}`);

    if (q.format === "mcq") {
      const labels = (q.options ?? []).map((o) => o.label);
      if (labels.join("") !== "ABCD") out.push(`${id}: mcq needs options A-D, has ${labels.join(" ") || "none"}`);
      (q.options ?? []).forEach((o) => {
        if (!o.text?.trim()) out.push(`${id}: option ${o.label} is blank`);
      });
      if (!q.answer && !q.noCorrectOption) out.push(`${id}: mcq has no answer`);
      if (q.noCorrectOption && q.answer) out.push(`${id}: noCorrectOption but answer ${q.answer}`);
      if (q.noCorrectOption && !q.grace) out.push(`${id}: noCorrectOption without a grace reason`);
      if (q.answer && !LABELS.includes(q.answer)) out.push(`${id}: answer "${q.answer}" is not A-D`);
    } else if (q.format === "subjective") {
      if (q.options?.length) out.push(`${id}: a written row carries options`);
      if (q.answer) out.push(`${id}: a written row carries an answer letter`);
    } else {
      out.push(`${id}: format "${q.format as string}"`);
    }

    const fields: [string, string | undefined][] = [
      ["stem", q.stem],
      ["context", q.context],
      ["solution", q.solution],
      ...(q.options ?? []).map((o): [string, string] => [`option ${o.label}`, o.text]),
    ];
    if (!q.stem?.trim()) out.push(`${id}: stem is blank`);
    for (const [name, text] of fields) {
      if (!text) continue;
      if (INDIC.test(text)) out.push(`${id}: ${name} carries Kannada or Hindi (English only)`);
      const latex = findLatexImbalance(text);
      if (latex) out.push(`${id}: ${name}: ${latex}`);
      const table = findTableWithoutSeparator(text);
      if (table) out.push(`${id}: ${name}: ${table}`);
      if (normalizeNewlines(text) !== text) out.push(`${id}: ${name} has a literal \\n`);
    }

    if (!q.solution?.trim()) out.push(`${id}: no solution`);
    else {
      if (hasMethodNote(q.solution)) out.push(`${id}: solution carries a method note (owner rule 2026-11-22)`);
      let own = prose(q.solution).replace(/\b[\w]+(?:-[\w]+)+\b/g, " ");
      for (const mm of `${q.stem} ${q.context ?? ""}`.matchAll(/\S+\s+[Mm][ey]\s+\S+/g)) own = own.split(mm[0]).join(" ");
      const voice = solverVoice(own);
      if (voice.length) out.push(`${id}: solution reads as solver notes (${voice.join(", ")})`);
    }
  }

  if (opts.expectMcq !== undefined) {
    const n = p.questions.filter((q) => q.format === "mcq").length;
    if (n !== opts.expectMcq) out.push(`paper: ${n} MCQ(s), expected ${opts.expectMcq}`);
  }
  return [...new Set(out)];
}

export type BlindFile = { answers: Record<string, Label | null>; ticks?: Record<string, Label> };
export type Settled = Record<string, { answer: Label | null; note: string }>;

/**
 * Every MCQ whose stored answer differs from the blind pass or from a pen tick
 * and has no hand-settled entry. Empty = every disagreement was examined.
 */
export function tickDisputes(p: KaPaper, blind: BlindFile, settled: Settled): string[] {
  const out: string[] = [];
  for (const q of p.questions) {
    if (q.format !== "mcq" || settled[q.ref]) continue;
    const stored = q.answer ?? null;
    const b = blind.answers[q.ref] ?? null;
    const t = blind.ticks?.[q.ref] ?? null;
    if (b !== stored || (t && t !== stored)) out.push(`${q.ref} (stored ${stored ?? "-"}, blind ${b ?? "-"}, tick ${t ?? "-"})`);
  }
  return out;
}

/** A solved paper -> the rows commitStaged takes. Throws on an unanswered MCQ. */
export function buildRows(p: KaPaper): ParsedRowPayload[] {
  const subject = SUBJECTS[p.subject];
  return p.questions.map((q, i) => {
    const base = {
      sourceRow: i + 1,
      questionNumber: q.questionNumber,
      subjectName: subject.subjectName,
      chapterName: q.chapter,
      subtopicName: q.subtopic,
      text: q.stem,
      difficulty: q.difficulty as ParsedRowPayload["difficulty"],
      ...(q.context ? { context: q.context } : {}),
      ...(q.solution ? { solution: q.solution } : {}),
    };
    if (q.format === "subjective") {
      return { ...base, questionFormat: "subjective" as const, options: [], contentHash: subjectiveContentHash(q.stem, q.context ?? null) };
    }
    if (!q.answer && !q.noCorrectOption) throw new Error(`${q.ref}: mcq has no answer`);
    const opts = q.options ?? [];
    return {
      ...base,
      questionFormat: "mcq" as const,
      options: opts.map((o) => ({ label: o.label as OptionLabel, text: o.text, isCorrect: o.label === q.answer })),
      contentHash: contentHash(q.stem, opts.map((o) => o.text), q.answer ?? ""),
    };
  });
}

/**
 * A committed paper as /question-papers prints it (scripts/question-papers/
 * build.ts). Every question is compulsory, one side of each OR: the manifest
 * counts each non-OR row once, so a paper whose sum misses the printed maximum
 * is refused there.
 */
export function kaManifest(p: KaPaper): ManifestResult {
  const subject = SUBJECTS[p.subject];
  const rules = PAPER_RULES[p.subject];
  const [code, set] = p.paper.split("-");
  const slug = `${p.year}-${code.toLowerCase()}-${set.toLowerCase()}`;
  const paperCode = `${printedCode(code)} (Set ${set})`;
  return upManifest(
    { slug, groupSlug: slug, title: `${EXAM_NAME_KA_10} ${subject.subjectName} ${p.year} (${printedCode(code)} Set ${set})`, year: p.year, paperCode },
    p.questions.map((q) => ({ ref: q.ref, questionNumber: q.questionNumber, section: q.section, marks: q.marks, alternativeTo: q.alternativeTo ?? null })),
    buildRows(p).map((r) => r.contentHash),
    { maxMarks: rules.maxMarks, minutes: rules.minutes, ...(p.subject === "science" ? { sectionTitles: SCIENCE_PARTS } : {}) }
  );
}
