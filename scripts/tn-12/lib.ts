// Pure core for the Tamil Nadu Board Class 12 lane (tests/tn-12-lib.test.ts).
//
// A paper is one JSON file, data/<id>.questions.json, English only, written
// SOLVED: every row carries its solution and every MCQ its answer (the DGE
// publishes no key; the answers are ours). derived/<id>.blind.json keeps the
// blind pass (`answers`) and a reader's pen ticks off the scan (`ticks`, a
// second reading, never a key); a stored answer that differs from either needs
// an entry in data/<id>.settled.json, or tickDisputes names it and commit
// refuses.
//
// Physics, Chemistry and Maths print Parts I-IV: Part I the MCQs, Parts II and
// III blocks of whole questions ("Answer any six. Question No. 24 is
// compulsory"), Part IV every question as (a) OR (b). A row's ref is "Q16";
// an (a)/(b) pair is "Q34a" + "Q34b", the (b) naming the (a) it replaces. The
// combined Biology paper is Bio-Botany (refs B1...) then Bio-Zoology (Z1...),
// each numbered from 1 with Sections 1-4 (keys B1-B4, Z1-Z4).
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
import { BIOLOGY_SECTION_TITLES, EXAM_NAME_TN_12, PAPER_RULES, SECTIONS, SUBJECTS, type TnSubjectKey } from "./config";

export type Label = "A" | "B" | "C" | "D";
const LABELS: Label[] = ["A", "B", "C", "D"];

export type TnQuestion = {
  /** Unique within the paper: "Q16", "Q34a", "Q34b"; Biology "B1", "Z20b". */
  ref: string;
  /** As printed: "16", "34 (a)", "34 (b)". */
  questionNumber: string;
  /** The printed part, I-IV; Biology B1-B4 then Z1-Z4. */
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
  /** On a (b) row: the ref of the (a) it replaces. */
  alternativeTo?: string;
  /** The question's printed figure: 1-based page of the scan, box as page fractions. */
  figure?: { page: number; region: [number, number, number, number] };
  /** What the transcriber saw and did not "fix". */
  _flag?: string;
};

export type TnPaper = {
  /** The printed paper code, e.g. "9017". */
  paper: string;
  year: number;
  subject: TnSubjectKey;
  /** Pages in the scan, so a figure cannot name a page past the end. */
  pages?: number;
  questions: TnQuestion[];
};

/** Every row of a paper carries this, so one DELETE removes exactly that paper. */
export function sourceFileFor(p: TnPaper): string {
  return `tn-12-pyq-${p.year}-${p.paper}`;
}

/** The public sitting note (the printed paper code); the year is pyq_year. */
export function pyqNoteFor(p: TnPaper): string {
  return p.paper;
}

const prose = (s: string) => s.replace(/\\\([\s\S]*?\\\)/g, " ");
const NOT_ENGLISH = /[\u0B80-\u0BFF\u0900-\u097F]/; // Tamil, Devanagari
const REF = /^([QBZ])(\d+)([ab]?)$/;

/** The printed number a ref stands for: Q16 -> "16", Q34a -> "34 (a)", Z20b -> "20 (b)". */
function printedFor(ref: string): string | null {
  const m = REF.exec(ref);
  if (!m) return null;
  return m[3] ? `${m[2]} (${m[3]})` : m[2];
}

/** Every hard error in a SOLVED paper. Empty = ok. */
export function paperIssues(p: TnPaper, catalog: Map<string, string[]>, opts: { expectMcq?: number } = {}): string[] {
  const out: string[] = [];
  if (!SUBJECTS[p.subject]) return [`paper: unknown subject "${p.subject}"`];
  const seen = new Set<string>();
  let lastSection = -1;
  for (const q of p.questions) {
    const id = q.ref;
    if (seen.has(q.ref)) out.push(`${id}: duplicate ref`);
    const printed = printedFor(q.ref);
    if (!printed) out.push(`${id}: ref must be Q<n>, B<n> or Z<n>, optionally with a or b`);
    else if (printed !== q.questionNumber) out.push(`${id}: ref says ${printed} but questionNumber is "${q.questionNumber}"`);
    const bio = p.subject === "biology";
    const m = REF.exec(q.ref);
    if (m && bio && m[1] === "Q") out.push(`${id}: a Biology ref starts B or Z`);
    if (m && !bio && m[1] !== "Q") out.push(`${id}: only Biology refs start B or Z`);
    const order = SECTIONS[p.subject] ?? [];
    const at = order.indexOf(q.section);
    if (at < 0) out.push(`${id}: section "${q.section}" (want the printed part: ${order.join(", ")})`);
    else {
      if (at < lastSection) out.push(`${id}: section ${q.section} after section ${order[lastSection]}`);
      lastSection = Math.max(lastSection, at);
      if (bio && m && m[1] !== "Q" && !q.section.startsWith(m[1])) out.push(`${id}: a ${m[1]} row in section ${q.section}`);
      if (q.format === "mcq" && !/^(I|B1|Z1)$/.test(q.section)) out.push(`${id}: an MCQ outside ${bio ? "Section 1" : "Part I"}`);
    }
    if (q.figure) {
      const [l, t, r, b] = q.figure.region ?? [];
      if (!(Number.isInteger(q.figure.page) && q.figure.page >= 1)) out.push(`${id}: figure page ${q.figure.page}`);
      else if (p.pages && q.figure.page > p.pages) out.push(`${id}: figure page ${q.figure.page} (the scan has ${p.pages})`);
      if (![l, t, r, b].every((v) => typeof v === "number" && v >= 0 && v <= 1) || !(l < r && t < b))
        out.push(`${id}: figure region must be [left, top, right, bottom] fractions, left < right, top < bottom`);
    }
    if (m && m[3] === "b") {
      const base = `${m[1]}${m[2]}a`;
      if (q.alternativeTo !== base) out.push(`${id}: a (b) row must name ${base}`);
      else if (!seen.has(base)) out.push(`${id}: (b) names ${base}, which is not before it`);
    } else if (q.alternativeTo) out.push(`${id}: only a (b) row names alternativeTo`);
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
      if (NOT_ENGLISH.test(text)) out.push(`${id}: ${name} carries Tamil or Hindi (English only)`);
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
export function tickDisputes(p: TnPaper, blind: BlindFile, settled: Settled): string[] {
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
export function buildRows(p: TnPaper): ParsedRowPayload[] {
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
 * build.ts): Part I whole, the blocks of Parts II-III at `attempt` x their
 * mark, one side of each (a)/(b). A paper whose sum misses the printed maximum
 * is refused there.
 */
export function tnManifest(p: TnPaper): ManifestResult {
  const subject = SUBJECTS[p.subject];
  const rules = PAPER_RULES[p.subject];
  const slug = `${p.year}-${p.paper}`;
  return upManifest(
    { slug, groupSlug: slug, title: `${EXAM_NAME_TN_12} ${subject.subjectName} ${p.year} (${p.paper})`, year: p.year, paperCode: p.paper },
    p.questions.map((q) => ({ ref: q.ref, questionNumber: q.questionNumber, section: q.section, marks: q.marks, alternativeTo: q.alternativeTo ?? null })),
    buildRows(p).map((r) => r.contentHash),
    {
      maxMarks: rules.maxMarks,
      minutes: rules.minutes,
      blocks: rules.blocks,
      sectionWord: "Part",
      ...(p.subject === "biology" ? { sectionTitles: BIOLOGY_SECTION_TITLES } : {}),
    }
  );
}
