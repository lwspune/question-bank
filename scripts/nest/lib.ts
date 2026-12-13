/**
 * The pure core of the NEST lane. Spec: tests/nest-lib.test.ts.
 *
 * A NEST paper is transcribed once, in PRINTED order, with NEST's key as the page marks it (tick,
 * bold, or "option A") and our own solve beside it. This file turns that into what the bank
 * stores, through the UCEED core (planPaper, NEST as the key's authority):
 *   - storedQuestion: the option order a row is stored in. Printed order where the key is real;
 *     a fixed seeded order on a "first" paper (2025, 2026), where printed A is always the answer,
 *     and in the subjects a paper lists in shuffleSubjects (2018 General and Biology).
 *     The key, our solve and the Hindi options move with the options.
 *   - planNestPaper: NEST's own rules (sections, catalog chapters, Hindi, our solve against the
 *     key) on top of planPaper. Each solution is written WITHOUT an answer line or option letters;
 *     the closing "**Answer: (X)**" is added here in stored letters, so a shuffle cannot break it.
 */
import { storedOrder } from "../iat/lib";
import { planPaper, type KeyEntry, type Plan, type UceedKey, type UceedQuestion } from "../uceed/lib";
import { AUTHORITY, PAPERS, type NestSection, type NestSubject } from "./config";
import { NEST_TAXONOMY } from "./taxonomy";

type Letter = "A" | "B" | "C" | "D";
const LETTERS: Letter[] = ["A", "B", "C", "D"];
const DASH = /—| – | -- /;

export type NestCrop = { page: number; box: [number, number, number, number]; blank?: [number, number, number, number][] };

export type NestQuestion = {
  /** 1..N straight through the paper (sectionOf). */
  n: number;
  subject: NestSubject;
  /** The number printed on the page, within its section. */
  printed: number;
  type: "MCQ" | "MSQ";
  text: string;
  context?: string;
  /** A-D in PRINTED order. */
  options: { label: string; text: string }[];
  /**
   * NEST's key in printed letters, a set for an MSQ; "DROPPED" where NEST gave everyone the marks;
   * null where the paper prints no key (2024 Chemistry and Mathematics): our solve is the answer,
   * and commit stamps the row derived_model.
   */
  key: string | string[] | null;
  /** Our own answer, printed letters, worked out before the key was compared. */
  solved: string | string[];
  /** Our key where NEST's is plainly wrong (printed letters); needs a defect naming NEST's. */
  keyOverride?: string | string[];
  /** Defective as printed: shown above the solution, grace in mocks. */
  defect?: string;
  figure?: boolean;
  /** The options are pictures: figures/<paper>/Q<nn>-<printed letter>.png. */
  optionFigures?: boolean;
  watermark?: "none";
  /** `blank`: boxes on the same page (fractions) that figures.py paints white. */
  crop?: NestCrop | NestCrop[];
  optionCrops?: { page: number; box: [number, number, number, number] }[];
  chapter: string;
  subtopic: string;
  difficulty: string;
  /** No answer line, no option letters: lib adds the closing "**Answer: (X)**". */
  solution: string;
  /** The Hindi print; an option is null where it is printed once (a number, a formula). */
  hi?: { text: string; context?: string; options: (string | null)[] };
  hiMissing?: string;
};
export type NestTranscription = { paper: string; questions: NestQuestion[] };

export type NestPaperMeta = {
  id: string;
  year: number;
  session: number | null;
  label: string;
  sourceFile: string;
  mockSlug: string;
  total: number;
  sections: readonly NestSection[];
};

export function nestPaper(id: string): NestPaperMeta {
  const c = PAPERS[id];
  if (!c) throw new Error(`unknown NEST paper "${id}" (config.ts PAPERS lists ${Object.keys(PAPERS).join(", ")})`);
  const label = `NEST ${c.year}${c.session ? ` Session ${c.session}` : ""}`;
  return {
    id,
    year: c.year,
    session: c.session,
    label,
    sourceFile: label,
    mockSlug: label.toLowerCase().replace(/\s+/g, "-"),
    total: c.sections.reduce((t, s) => t + s.count, 0),
    sections: c.sections,
  };
}

/** The section and printed number of question n (numbered straight through the paper). */
export function sectionOf(id: string, n: number): NestSection & { printed: number } {
  let from = 1;
  for (const s of nestPaper(id).sections) {
    if (n >= from && n < from + s.count) return { ...s, printed: n - from + 1 };
    from += s.count;
  }
  throw new Error(`question ${n} is outside NEST paper ${id}`);
}

const outsideMath = (s: string) => s.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, " ");
/** An option naming another ("Both B and C", "(a) and (d)"): its order is load-bearing. */
function namesAnOption(option: string): boolean {
  const s = outsideMath(option);
  return /\([a-dA-D]\)/.test(s) || /\b(option|choice)s?\s+\(?[a-dA-D1-4]\b/i.test(s) || /\b[A-D]\s*(and|or|&|,)\s*[A-D]\b/.test(s);
}

/** Stored in a seeded order: a first-option paper, or a subject its config lists (2018). */
const isShuffled = (id: string, q: Pick<NestQuestion, "subject">) =>
  PAPERS[id]?.keyMode === "first" || (PAPERS[id]?.shuffleSubjects?.includes(q.subject) ?? false);

/** order[slot] = printed index. */
function orderOf(id: string, q: NestQuestion): number[] {
  const identity = [0, 1, 2, 3];
  if (!isShuffled(id, q)) return identity;
  if (q.options.some((o) => namesAnOption(o.text))) return identity;
  return storedOrder(`nest-${id}-${q.n}`, q.options.map((o) => o.text));
}

const remap = (order: number[], v: string | string[]): string | string[] => {
  const one = (l: string) => (LETTERS.includes(l as Letter) ? LETTERS[order.indexOf(LETTERS.indexOf(l as Letter))] : l);
  return Array.isArray(v) ? v.map(one).sort() : one(v);
};

/** The question as it is stored: options, key, solve, override and Hindi in stored order. */
export function storedQuestion(id: string, q: NestQuestion): NestQuestion & { printedOrder: number[] } {
  const order = orderOf(id, q);
  return {
    ...q,
    options: order.map((p, slot) => ({ label: LETTERS[slot], text: q.options[p]?.text ?? "" })),
    key: q.key === "DROPPED" || q.key === null ? q.key : remap(order, q.key),
    solved: remap(order, q.solved),
    ...(q.keyOverride !== undefined ? { keyOverride: remap(order, q.keyOverride) } : {}),
    ...(q.hi ? { hi: { ...q.hi, options: order.map((p) => q.hi!.options[p] ?? null) } } : {}),
    printedOrder: order,
  };
}

const DROPPED = `${AUTHORITY} dropped this question, so every candidate gets its marks.`;

/** NEST's key (with our overrides) as a UCEED key, in stored letters. */
export function buildKey(id: string, questions: NestQuestion[]): UceedKey {
  const answers: KeyEntry[] = questions.map((raw) => {
    const q = storedQuestion(id, raw);
    if (q.key === "DROPPED") return q.type === "MSQ" ? { n: q.n, type: "MSQ", cancelled: DROPPED } : { n: q.n, type: "MCQ", cancelled: DROPPED };
    const k = q.keyOverride ?? q.key ?? q.solved;
    const printed = q.keyOverride !== undefined ? { printed: `${AUTHORITY} keyed ${[q.key].flat().join(", ")}` } : {};
    if (q.type === "MSQ") return { n: q.n, type: "MSQ", sets: [[k].flat().sort()], ...printed };
    return { n: q.n, type: "MCQ", value: k as string, ...printed };
  });
  return { year: nestPaper(id).year, answers };
}

/** Questions whose answer is our solve alone: commit stamps them derived_model. */
export function derivedQuestions(questions: NestQuestion[]): number[] {
  return questions.filter((q) => q.key === null).map((q) => q.n);
}

const setText = (v: string | string[]) => [v].flat().slice().sort().join(", ");
const answerLine = (k: KeyEntry) => {
  if ("cancelled" in k) return "";
  if (k.type === "MSQ") return `**Answer: ${k.sets[0].map((l) => `(${l})`).join(", ")}**`;
  return `**Answer: (${(k as { value: string }).value})**`;
};

/** NEST's own checks, then planPaper over the stored questions with each answer line added. */
export function planNestPaper(id: string, transcription: NestTranscription): Plan {
  const meta = nestPaper(id);
  const extra: string[] = [];
  for (const q of transcription.questions) {
    const shuffled = isShuffled(id, q);
    const at = `Q${q.n}`;
    let sec;
    try {
      sec = sectionOf(id, q.n);
    } catch {
      extra.push(`${at}: the paper has no question ${q.n}`);
      continue;
    }
    if (q.subject !== sec.subject) extra.push(`${at}: subject is ${q.subject}, the section is ${sec.subject}`);
    else if (q.type !== sec.type) extra.push(`${at}: the section is ${sec.type}, the transcription says ${q.type}`);
    else {
      const ch = NEST_TAXONOMY[q.subject].find((c) => c.name === q.chapter);
      if (!ch) extra.push(`${at}: chapter "${q.chapter}" is not a NEST ${q.subject} chapter`);
      else if (!ch.subtopics.includes(q.subtopic)) extra.push(`${at}: subtopic "${q.subtopic}" is not one of ${q.chapter}'s`);
    }
    if (q.printed !== sec.printed) extra.push(`${at}: printed number ${q.printed}, the section's is ${sec.printed}`);
    if (q.key === null && q.keyOverride !== undefined) extra.push(`${at}: keyOverride, but NEST printed no key`);
    if (q.key !== "DROPPED" && q.key !== null && q.keyOverride === undefined && !q.defect && setText(q.solved) !== setText(q.key)) {
      extra.push(`${at}: our solve ${setText(q.solved)}, NEST's key ${setText(q.key)}; solve again, then a defect or keyOverride`);
    }
    if (q.keyOverride !== undefined && !q.defect) extra.push(`${at}: keyOverride without a defect notice`);
    if (/\*\*Answer:/.test(q.solution ?? "")) extra.push(`${at}: the solution writes its own answer line (lib adds it)`);
    // the stem, options and solution are checked downstream; the passage travels beside them
    if (q.context && DASH.test(q.context)) extra.push(`${at}: the passage holds a dash`);
    // each question of a comprehension set is shown alone, so each carries the passage (2019-s1 Q7-8 had lost it)
    if (q.chapter === "Reading Comprehension" && !q.context?.trim()) extra.push(`${at}: a Reading Comprehension question without its passage`);
    if (shuffled && /\((?:[A-D])\)|\boption\s+[A-D]\b/i.test(outsideMath(q.solution ?? ""))) {
      extra.push(`${at}: the solution names an option letter, but this paper is stored shuffled`);
    }
    if (PAPERS[id].hindi) {
      if (!q.hi?.text?.trim()) {
        if (!q.hiMissing) extra.push(`${at}: no Hindi`);
      } else {
        if (q.hi.options.length !== 4) extra.push(`${at}: Hindi options must be 4 (null where printed once)`);
        if ([q.hi.text, q.hi.context, ...q.hi.options].some((v) => v && DASH.test(v))) extra.push(`${at}: Hindi holds a dash`);
      }
    }
  }
  if (transcription.questions.length !== meta.total) extra.push(`the paper has ${meta.total} questions, the transcription ${transcription.questions.length}`);

  const key = buildKey(id, transcription.questions);
  const byN = new Map(key.answers.map((a) => [a.n, a]));
  const uceed: UceedQuestion[] = transcription.questions.map((raw) => {
    const q = storedQuestion(id, raw);
    const line = answerLine(byN.get(q.n)!);
    return {
      n: q.n,
      type: q.type,
      text: q.text,
      options: q.options,
      figure: !!q.figure,
      ...(q.watermark ? { watermark: q.watermark } : {}),
      ...(q.defect ? { defect: q.defect } : {}),
      subject: q.subject,
      chapter: q.chapter,
      subtopic: q.subtopic,
      difficulty: q.difficulty,
      solution: q.solution?.trim() ? (line ? `${q.solution.trim()}\n\n${line}` : q.solution.trim()) : null,
    };
  });
  const plan = planPaper({ year: meta.year, questions: uceed }, key, AUTHORITY);
  if (!extra.length) return plan;
  const bad = new Set(extra.map((e) => /^Q(\d+)/.exec(e)?.[1]).filter(Boolean).map(Number));
  return { ...plan, rows: plan.rows.filter((r) => !bad.has(r.n)), issues: [...plan.issues, ...extra] };
}

/** A stored question's Hindi as the translation RPC takes it, or null when it has none. */
export function hindiOf(q: NestQuestion): { text: string; context?: string; options: { label: Letter; text: string }[] } | null {
  if (!q.hi?.text?.trim()) return null;
  return {
    text: q.hi.text,
    ...(q.hi.context ? { context: q.hi.context } : {}),
    options: q.hi.options.flatMap((t, i) => (t && t.trim() ? [{ label: LETTERS[i], text: t }] : [])),
  };
}
