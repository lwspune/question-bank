// Pure core for the Bihar Board Class 10 lane (tests/bseb-matric-lib.test.ts).
//
// A paper is one JSON file, data/<id>.questions.json, English only (owner,
// 2026-12-04). It moves through two stages, and paperIssues checks each:
//
//   transcribed  read from the English half of the print: question, chapter,
//                subtopic, difficulty. NO answer and NO solution.
//   solved       every MCQ keyed and every row carrying a solution in our own
//                words.
//
// BSEB's key is not open, so the answers are ours: derived/<id>.blind.json (MCQ
// letters worked out from the question) + derived/<id>.ticks.json (a reader's
// pen ticks on the scan, a second READING, never a key) + derived/<id>.solutions.json
// + data/<id>.settled.json (every blind/tick disagreement, settled by hand)
// -> applySolutions.
//
// Numbering restarts in Section B, so a row's ref carries its section:
// "A1".."A80" (objective), "B1".."B30" (written; Maths A1-A100, B1-B38).
import { contentHash, subjectiveContentHash } from "../../src/lib/upload/hash";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import type { OptionLabel, ParsedRowPayload } from "../../src/lib/upload/validate";
import { findLatexImbalance, findTableWithoutSeparator } from "../upsc/lib";
import { solverVoice } from "../ras/lib";
import { upManifest } from "../../src/lib/questionPapers/upManifest";
import type { ManifestResult } from "../../src/lib/questionPapers/manifest";
import { EXAM_NAME_BR_10, PAPER_RULES, SUBJECTS, type BiSubject, type BiSubjectKey } from "./config";

export type Label = "A" | "B" | "C" | "D";
const LABELS: Label[] = ["A", "B", "C", "D"];

export type BiQuestion = {
  /** Unique within the paper: "A<n>" for Section A, "B<n>" for Section B. */
  ref: string;
  /** As printed: "16". */
  questionNumber: string;
  /** The printed SECTION: "A" (objective) or "B" (non-objective). */
  section: string;
  marks: number;
  format: "mcq" | "subjective";
  chapter: string;
  subtopic: string;
  /** The bank's own scale (the `difficulty` enum, migration 0001). */
  difficulty: "EASY" | "MODERATE" | "HARD";
  stem: string;
  /** Text several rows share. */
  context?: string;
  options?: { label: string; text: string }[];
  answer?: Label;
  /** A defective MCQ where no printed option is right (settled by hand). */
  noCorrectOption?: boolean;
  /** Why this MCQ is given to every candidate in mocks (src/lib/mocks/flawed.json). */
  grace?: string;
  solution?: string;
  /** The question's printed figure: 1-based page of the scan, box as page fractions. */
  figure?: { page: number; region?: [number, number, number, number]; note?: string };
  /** What the transcriber saw and did not "fix": a misprint, an unclear digit. */
  _flag?: string;
};

export type BiPaper = {
  /** "<code>-<set>", e.g. "117-A". */
  paper: string;
  year: number;
  subject: BiSubjectKey;
  /** The transcriber's page map. */
  pages?: string;
  questions: BiQuestion[];
};

/** Every row of a paper carries this, so one DELETE removes exactly that paper. */
export function sourceFileFor(p: BiPaper): string {
  return `bseb-matric-pyq-${p.year}-${p.paper}`;
}

/** The public sitting note; the year is pyq_year. */
export function pyqNoteFor(p: BiPaper): string {
  return `Set ${p.paper.split("-")[1]}`;
}

/** The printed "answer any N" rules as ref blocks, for /question-papers. */
export function paperBlocks(subject: BiSubjectKey): { refs: string[]; attempt: number }[] {
  return PAPER_RULES[subject].blocks.map((b) => ({
    refs: Array.from({ length: b.last - b.first + 1 }, (_, i) => `${b.section}${b.first + i}`),
    attempt: b.attempt,
  }));
}

const prose = (s: string) => s.replace(/\\\([\s\S]*?\\\)/g, " ");
const DEVANAGARI = /[ऀ-ॿ]/;

export type Stage = "transcribed" | "solved";

/** Every hard error in a paper at the given stage. Empty = ok. */
export function paperIssues(p: BiPaper, catalog: Map<string, string[]>, stage: Stage, opts: { expectMcq?: number } = {}): string[] {
  const out: string[] = [];
  if (!SUBJECTS[p.subject]) return [`paper: unknown subject "${p.subject}"`];
  const refs = new Set<string>();
  for (const q of p.questions) {
    if (refs.has(q.ref)) out.push(`${q.ref}: duplicate ref`);
    refs.add(q.ref);
  }

  for (const q of p.questions) {
    const id = q.ref;
    if (!q.questionNumber?.trim()) out.push(`${id}: no questionNumber`);
    if (!/^[AB]$/.test(q.section)) out.push(`${id}: section "${q.section}" (want the printed SECTION, A or B)`);
    const m = /^([AB])(\d+)$/.exec(q.ref);
    if (!m) out.push(`${id}: ref must be A<n> or B<n>`);
    else {
      if (/^[AB]$/.test(q.section) && m[1] !== q.section) out.push(`${id}: ref says section ${m[1]} but the row is section ${q.section}`);
      if (m[2] !== q.questionNumber) out.push(`${id}: ref says number ${m[2]} but questionNumber is "${q.questionNumber}"`);
    }
    if (q.section === "A" && q.format !== "mcq") out.push(`${id}: Section A is objective; a written row cannot sit in it`);
    if (q.section === "B" && q.format === "mcq") out.push(`${id}: Section B is written; an MCQ cannot sit in it`);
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
    } else if (q.format === "subjective") {
      if (q.options?.length) out.push(`${id}: a written row carries options`);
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
      if (DEVANAGARI.test(text)) out.push(`${id}: ${name} carries Hindi (English only)`);
      const latex = findLatexImbalance(text);
      if (latex) out.push(`${id}: ${name}: ${latex}`);
      const table = findTableWithoutSeparator(text);
      if (table) out.push(`${id}: ${name}: ${table}`);
      if (normalizeNewlines(text) !== text) out.push(`${id}: ${name} has a literal \\n`);
    }

    if (stage === "transcribed") {
      if (q.answer || q.solution) out.push(`${id}: carries an answer at the transcribed stage`);
    } else {
      if (q.format === "mcq" && !q.answer && !q.noCorrectOption) out.push(`${id}: mcq has no answer`);
      if (q.noCorrectOption && q.answer) out.push(`${id}: noCorrectOption but answer ${q.answer}`);
      if (q.noCorrectOption && !q.grace) out.push(`${id}: noCorrectOption without a grace reason`);
      if (q.answer && !LABELS.includes(q.answer)) out.push(`${id}: answer "${q.answer}" is not A-D`);
      if (!q.solution?.trim()) out.push(`${id}: no solution`);
      else {
        if (hasMethodNote(q.solution)) out.push(`${id}: solution carries a method note (owner rule 2026-11-22)`);
        let own = prose(q.solution).replace(/\b[\w]+(?:-[\w]+)+\b/g, " ");
        for (const mm of `${q.stem} ${q.context ?? ""}`.matchAll(/\S+\s+[Mm][ey]\s+\S+/g)) own = own.split(mm[0]).join(" ");
        const voice = solverVoice(own);
        if (voice.length) out.push(`${id}: solution reads as solver notes (${voice.join(", ")})`);
      }
    }
  }

  if (opts.expectMcq !== undefined) {
    const n = p.questions.filter((q) => q.format === "mcq").length;
    if (n !== opts.expectMcq) out.push(`paper: ${n} MCQ(s), expected ${opts.expectMcq}`);
  }
  return [...new Set(out)];
}

export type Dispute = { ref: string; blind: Label | null; tick: Label | null };

/**
 * The blind pass against the reader's pen ticks: agreed (both), unticked (our
 * answer alone), disputed (they differ, or we have no answer).
 */
export function tickSummary(
  questions: BiQuestion[],
  blind: Record<string, Label>,
  ticks: Record<string, Label>
): { agreed: Record<string, Label>; unticked: Record<string, Label>; disputed: Dispute[] } {
  const agreed: Record<string, Label> = {};
  const unticked: Record<string, Label> = {};
  const disputed: Dispute[] = [];
  for (const q of questions) {
    if (q.format !== "mcq") continue;
    const b = blind[q.ref] ?? null;
    const t = ticks[q.ref] ?? null;
    if (b && t === b) agreed[q.ref] = b;
    else if (b && !t) unticked[q.ref] = b;
    else disputed.push({ ref: q.ref, blind: b, tick: t });
  }
  return { agreed, unticked, disputed };
}

/** A row settled by hand: the right letter (null = no printed option is right) and the solution that shows it. */
export type Settled = Record<string, { answer?: Label | null; grace?: string; solution: string; note?: string }>;

/**
 * Write answers and solutions into a transcribed paper. An MCQ is keyed from
 * the blind pass unless a tick disagrees; every disagreement must be settled,
 * else this throws, so an unexamined clash never reaches the file.
 */
export function applySolutions(
  p: BiPaper,
  blind: Record<string, Label>,
  ticks: Record<string, Label>,
  solutions: Record<string, string>,
  settled: Settled
): BiPaper {
  const { agreed, unticked, disputed } = tickSummary(p.questions, blind, ticks);
  const open = disputed.filter((d) => !settled[d.ref]);
  if (open.length) throw new Error(`unsettled: ${open.map((d) => `${d.ref} (blind ${d.blind ?? "-"}, tick ${d.tick ?? "-"})`).join(", ")}`);
  const questions = p.questions.map((q) => {
    const s = settled[q.ref];
    const solution = (s?.solution ?? solutions[q.ref])?.trim();
    if (!solution) throw new Error(`${q.ref}: no solution`);
    const keyless = q.format === "mcq" && s?.answer === null;
    const answer = q.format === "mcq" && !keyless ? (s?.answer ?? agreed[q.ref] ?? unticked[q.ref]) : undefined;
    const out: BiQuestion = { ...q, solution };
    if (answer) out.answer = answer;
    if (keyless) out.noCorrectOption = true;
    if (s?.grace) out.grace = s.grace;
    return out;
  });
  return { ...p, questions };
}

/** A solved paper -> the rows commitStaged takes. Throws on an unsolved MCQ. */
export function buildRows(p: BiPaper, subject: BiSubject): ParsedRowPayload[] {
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
 * build.ts). Its choice is over whole questions, so PAPER_RULES' blocks are
 * the manifest's `blocks`; a paper whose best score misses the printed maximum
 * is refused there. Fingerprints are this lane's own buildRows hashes, the ones
 * its commit wrote.
 */
export function biManifest(p: BiPaper): ManifestResult {
  const subject = SUBJECTS[p.subject];
  const rules = PAPER_RULES[p.subject];
  const [code, set] = p.paper.split("-");
  const slug = `${p.year}-${code}-${set.toLowerCase()}`;
  return upManifest(
    { slug, groupSlug: slug, title: `${EXAM_NAME_BR_10} ${subject.subjectName} ${p.year} (${code} Set ${set})`, year: p.year, paperCode: `${code} (Set ${set})` },
    p.questions.map((q) => ({ ref: q.ref, questionNumber: q.questionNumber, section: q.section, marks: q.marks, alternativeTo: null })),
    buildRows(p, subject).map((r) => r.contentHash),
    { maxMarks: rules.maxMarks, minutes: rules.minutes, blocks: paperBlocks(p.subject) }
  );
}
