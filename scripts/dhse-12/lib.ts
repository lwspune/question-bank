// Pure core for the Kerala Plus Two (DHSE) lane (tests/dhse-12-lib.test.ts).
//
// A paper is one JSON file, data/<id>.questions.json, written SOLVED: every row
// carries its English solution and every MCQ its answer. English is the
// canonical row; `ml` is the Malayalam the booklet prints on the page after it,
// stored as the row's translation (migration 0328).
//
// Every DHSE paper prints runs of whole questions: "Answer any 5 questions from
// 1 to 7. Each carries 1 score." Each run is a BLOCK, declared on the paper
// (`blocks`), and a row's `section` is its block's key. A question with parts
// (a), (b), (c) is ONE row, the parts in its stem with their printed scores,
// because the choice is over whole questions. Biology is Part A Botany (refs
// B1...) then Part B Zoology (Z1...), each numbered from 1.
//
// One-score items print three or four options, or a choice in brackets; both
// are MCQs here (options A-C or A-D). Fill-ins and true/false items are written.
//
// derived/<id>.blind.json keeps the blind pass (`answers`), derived/<id>.key.json
// the DHSE key as read; a stored answer that differs from either needs an entry
// in data/<id>.settled.json, or keyDisputes names it and commit refuses.
import { contentHash, subjectiveContentHash } from "../../src/lib/upload/hash";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import type { OptionLabel, ParsedRowPayload } from "../../src/lib/upload/validate";
import { findLatexImbalance, findTableWithoutSeparator } from "../upsc/lib";
import { solverVoice } from "../ras/lib";
import { upManifest } from "../../src/lib/questionPapers/upManifest";
import type { ManifestResult } from "../../src/lib/questionPapers/manifest";
import { EXAM_NAME_KL_12, MAX_SCORE, MINUTES, SUBJECTS, type KlSubjectKey } from "./config";

export type Label = "A" | "B" | "C" | "D";
const LABELS: Label[] = ["A", "B", "C", "D"];

export type KlQuestion = {
  /** Unique within the paper: "Q16", "Q22a" + "Q22b" for an OR pair; Biology "B1", "Z12". */
  ref: string;
  /** As printed: "16", "22 (a)". */
  questionNumber: string;
  /** The key of the printed block this question belongs to. */
  section: string;
  /** The question's whole score (its parts summed). */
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
  /** The Malayalam print of this question: stem, context, options in the English order. */
  ml?: { stem: string; context?: string; options?: string[] };
  /** Why a paper that prints Malayalam has none for this row (the scan lost it). */
  mlMissing?: string;
  /** The question's printed figure: 1-based page of the scan, box as page fractions. */
  figure?: {
    page: number;
    region: [number, number, number, number];
    file?: number;
    /** Boxes (page fractions) painted white before cropping: a stamped logo inside the figure's box. */
    blank?: [number, number, number, number][];
  };
  /** What the transcriber saw and did not "fix". */
  _flag?: string;
};

export type KlBlock = {
  /** The section key rows name: "1", "2" ...; Biology "B1" ... "Z3". */
  key: string;
  /** Biology only: the part the block's questions are numbered in. */
  part?: "B" | "Z";
  /** The printed range, "from <first> to <last>". */
  first: number;
  last: number;
  /** "Answer any <attempt>". */
  attempt: number;
};

export type KlPaper = {
  /** The printed paper code without "SY-", e.g. "524". */
  code: string;
  year: number;
  subject: KlSubjectKey;
  /** Pages in the scan, so a figure cannot name a page past the end. */
  pages?: number;
  /** Whether the scan carries the Malayalam pages (2026 Chemistry, Maths, Biology do not). */
  mlPrinted: boolean;
  blocks: KlBlock[];
  questions: KlQuestion[];
};

/** Every row of a paper carries this, so one DELETE removes exactly that paper. */
export function sourceFileFor(p: KlPaper): string {
  return `dhse-12-pyq-${p.year}-${p.code}`;
}

/** The public sitting note (the printed paper code); the year is pyq_year. */
export function pyqNoteFor(p: KlPaper): string {
  return `SY-${p.code}`;
}

const prose = (s: string) => s.replace(/\\\([\s\S]*?\\\)/g, " ");
const MALAYALAM = /[ഀ-ൿ]/;
const NOT_ENGLISH = /[ഀ-ൿ஀-௿ऀ-ॿ]/; // Malayalam, Tamil, Devanagari
const REF = /^([QBZ])(\d+)([ab]?)$/;

/** The printed number a ref stands for: Q16 -> "16", Q22a -> "22 (a)", Z12 -> "12". */
function printedFor(ref: string): string | null {
  const m = REF.exec(ref);
  if (!m) return null;
  return m[3] ? `${m[2]} (${m[3]})` : m[2];
}

function textIssues(id: string, name: string, text: string): string[] {
  const out: string[] = [];
  const latex = findLatexImbalance(text);
  if (latex) out.push(`${id}: ${name}: ${latex}`);
  const table = findTableWithoutSeparator(text);
  if (table) out.push(`${id}: ${name}: ${table}`);
  if (normalizeNewlines(text) !== text) out.push(`${id}: ${name} has a literal \\n`);
  return out;
}

/** The refs a block offers: its rows that are not an OR alternative. */
export function blockRefs(p: KlPaper, key: string): string[] {
  return p.questions.filter((q) => q.section === key && !q.alternativeTo).map((q) => q.ref);
}

/** Every hard error in a SOLVED paper. Empty = ok. */
export function paperIssues(p: KlPaper, catalog: Map<string, string[]>): string[] {
  const out: string[] = [];
  if (!SUBJECTS[p.subject]) return [`paper: unknown subject "${p.subject}"`];
  const bio = p.subject === "biology";
  const blocks = new Map(p.blocks.map((b) => [b.key, b]));
  if (blocks.size !== p.blocks.length) out.push("paper: two blocks share a key");
  for (const b of p.blocks) {
    if (bio !== !!b.part) out.push(`block ${b.key}: ${bio ? "a Biology block names its part, B or Z" : "only a Biology block names a part"}`);
    if (!(b.first <= b.last && b.attempt >= 1 && b.attempt <= b.last - b.first + 1)) out.push(`block ${b.key}: any ${b.attempt} of ${b.first} to ${b.last}`);
  }
  const seen = new Set<string>();
  let lastBlock = -1;
  for (const q of p.questions) {
    const id = q.ref;
    if (seen.has(q.ref)) out.push(`${id}: duplicate ref`);
    const printed = printedFor(q.ref);
    if (!printed) out.push(`${id}: ref must be Q<n>, B<n> or Z<n>, optionally with a or b`);
    else if (printed !== q.questionNumber) out.push(`${id}: ref says ${printed} but questionNumber is "${q.questionNumber}"`);
    const m = REF.exec(q.ref);
    if (m && bio && m[1] === "Q") out.push(`${id}: a Biology ref starts B or Z`);
    if (m && !bio && m[1] !== "Q") out.push(`${id}: only Biology refs start B or Z`);

    const block = blocks.get(q.section);
    if (!block) out.push(`${id}: section "${q.section}" is not a block (${p.blocks.map((b) => b.key).join(", ")})`);
    else {
      const at = p.blocks.indexOf(block);
      if (at < lastBlock) out.push(`${id}: block ${q.section} after block ${p.blocks[lastBlock].key}`);
      lastBlock = Math.max(lastBlock, at);
      if (m) {
        const n = Number(m[2]);
        if (bio && block.part && m[1] !== block.part) out.push(`${id}: a ${m[1]} row in block ${block.key}`);
        if (n < block.first || n > block.last) out.push(`${id}: question ${n} is outside block ${block.key} (${block.first} to ${block.last})`);
      }
    }

    if (q.figure) {
      const [l, t, r, b] = q.figure.region ?? [];
      if (!(Number.isInteger(q.figure.page) && q.figure.page >= 1)) out.push(`${id}: figure page ${q.figure.page}`);
      else if (p.pages && !q.figure.file && q.figure.page > p.pages) out.push(`${id}: figure page ${q.figure.page} (the scan has ${p.pages})`);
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
      const joined = labels.join("");
      if (joined !== "ABC" && joined !== "ABCD") out.push(`${id}: mcq needs options A-C or A-D, has ${labels.join(" ") || "none"}`);
      (q.options ?? []).forEach((o) => {
        if (!o.text?.trim()) out.push(`${id}: option ${o.label} is blank`);
      });
      if (!q.answer && !q.noCorrectOption) out.push(`${id}: mcq has no answer`);
      if (q.noCorrectOption && q.answer) out.push(`${id}: noCorrectOption but answer ${q.answer}`);
      if (q.noCorrectOption && !q.grace) out.push(`${id}: noCorrectOption without a grace reason`);
      if (q.answer && (!LABELS.includes(q.answer) || !labels.includes(q.answer)))
        out.push(`${id}: answer "${q.answer}" is not one of ${labels.join(", ")}`);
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
      if (NOT_ENGLISH.test(text)) out.push(`${id}: ${name} carries Malayalam, Tamil or Hindi (English only)`);
      out.push(...textIssues(id, name, text));
    }

    // The Malayalam print.
    if (!p.mlPrinted) {
      if (q.ml) out.push(`${id}: Malayalam on an English-only paper`);
    } else if (!q.ml) {
      if (q.mlMissing === undefined) out.push(`${id}: no Malayalam (the paper prints it; say why in mlMissing if the scan lost it)`);
    } else {
      if (q.mlMissing !== undefined) out.push(`${id}: both Malayalam and mlMissing`);
      if (!q.ml.stem?.trim()) out.push(`${id}: the Malayalam stem is blank`);
      else if (!MALAYALAM.test(q.ml.stem)) out.push(`${id}: the Malayalam stem has no Malayalam`);
      if (q.context && !q.ml.context) out.push(`${id}: the English has a context, the Malayalam none`);
      if (!q.context && q.ml.context) out.push(`${id}: the Malayalam has a context, the English none`);
      if (q.format === "mcq") {
        const n = q.ml.options?.length ?? 0;
        if (n !== (q.options ?? []).length) out.push(`${id}: ${n} Malayalam option(s) for ${(q.options ?? []).length} English`);
        (q.ml.options ?? []).forEach((t, k) => {
          if (!t?.trim()) out.push(`${id}: Malayalam option ${k + 1} is blank`);
        });
      } else if (q.ml.options?.length) out.push(`${id}: Malayalam options on a written row`);
      const mlFields: [string, string | undefined][] = [
        ["Malayalam stem", q.ml.stem],
        ["Malayalam context", q.ml.context],
        ...(q.ml.options ?? []).map((t, k): [string, string] => [`Malayalam option ${k + 1}`, t]),
      ];
      for (const [name, text] of mlFields) if (text) out.push(...textIssues(id, name, text));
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
  for (const b of p.blocks) if (!blockRefs(p, b.key).length) out.push(`block ${b.key}: no questions`);
  return [...new Set(out)];
}

export type AnswerFile = { answers: Record<string, Label | null> };
export type Settled = Record<string, { answer: Label | null; note: string }>;

/**
 * Every MCQ whose stored answer differs from the blind pass or from the DHSE
 * key (null = the key is not read yet) and has no hand-settled entry.
 */
export function keyDisputes(p: KlPaper, blind: AnswerFile, key: AnswerFile | null, settled: Settled): string[] {
  const out: string[] = [];
  for (const q of p.questions) {
    if (q.format !== "mcq" || settled[q.ref]) continue;
    const stored = q.answer ?? null;
    const b = blind.answers[q.ref] ?? null;
    const k = key ? (key.answers[q.ref] ?? null) : null;
    if (b !== stored || (key && k !== stored)) out.push(`${q.ref} (stored ${stored ?? "-"}, blind ${b ?? "-"}, key ${k ?? "-"})`);
  }
  return out;
}

/** A solved paper -> the rows commitStaged takes. Throws on an unanswered MCQ. */
export function buildRows(p: KlPaper): ParsedRowPayload[] {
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

const scoresWord = (n: number) => `${n} ${n === 1 ? "score" : "scores"}`;
const PART_NAME = { B: "Botany", Z: "Zoology" } as const;

/**
 * A committed paper as /question-papers prints it (scripts/question-papers/
 * build.ts): each block at `attempt` x its one score, one side of each OR. A
 * paper whose sum misses the printed 60 is refused there.
 */
export function klManifest(p: KlPaper): ManifestResult {
  const subject = SUBJECTS[p.subject];
  const slug = `${p.year}-${p.code}`;
  const sectionTitles: Record<string, string> = {};
  for (const b of p.blocks) {
    const first = p.questions.find((q) => q.section === b.key && !q.alternativeTo);
    const each = first ? scoresWord(first.marks) + " each" : "Questions";
    sectionTitles[b.key] = b.part ? `${PART_NAME[b.part]}: ${each}` : each;
  }
  return upManifest(
    { slug, groupSlug: slug, title: `${EXAM_NAME_KL_12} ${subject.subjectName} ${p.year} (SY-${p.code})`, year: p.year, paperCode: `SY-${p.code}` },
    p.questions.map((q) => ({ ref: q.ref, questionNumber: q.questionNumber, section: q.section, marks: q.marks, alternativeTo: q.alternativeTo ?? null })),
    buildRows(p).map((r) => r.contentHash),
    {
      maxMarks: MAX_SCORE,
      minutes: MINUTES,
      blocks: p.blocks.map((b) => ({ refs: blockRefs(p, b.key), attempt: b.attempt })),
      sectionTitles,
    }
  );
}
