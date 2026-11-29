/**
 * Turn one CTET booklet (merged transcription + settled answers) into the rows
 * commitStaged writes, the Hindi translations and the grace list. Pure; tested
 * in tests/ctet-commit.test.ts. commit.ts does the IO.
 *
 * LANGUAGE, per section (owner, 2026-11-28):
 *  - CDP, Maths, EVS, Maths & Science, Social Studies are printed in both
 *    languages: English is the row, Hindi its translation (0118 + 0171).
 *  - English Language I/II are English only; Hindi Language I/II are Hindi
 *    only, and their row IS the Hindi (the MPSC Mains pattern), with a Hindi
 *    notice where the solution carries one.
 *
 * NUMBERING. A booklet prints two sections under the same numbers (Language I
 * in English and in Hindi are both 91-120; on Paper II Maths & Science and
 * Social Studies are both 31-90), so `question_number` is the printed number
 * and `source_row` is the row's place in the booklet, unique within it. Every
 * later step (translation, figure, grace) finds its row by `source_row`.
 */
import type { RawRow } from "../../src/lib/upload/validate";

export type CtetSection = "cdp" | "maths" | "evs" | "math-sci" | "social" | "english-l1" | "hindi-l1" | "english-l2" | "hindi-l2";

export type CtetQuestion = {
  section: CtetSection;
  number: number;
  stem?: string;
  options?: string[];
  context?: string;
  hi?: { stem: string; options: string[]; context?: string };
  subject: string;
  chapter: string;
  subtopic?: string;
  difficulty?: string;
  flags?: string[];
  figure?: { page: number; region: number[]; note?: string };
  printNote?: string;
};

export type CtetAnswer = { id: string; answer: string; reasoning: string; notice?: string; grace?: boolean };

/** A Hindi section's notices in Hindi, keyed by question id, with the English each one translates. */
export type HindiNotices = Record<string, { en: string; hi: string }>;

export type Translation = { sourceRow: number; stem: string; context?: string; options: string[]; solution: string | null };

const ORDER: Record<1 | 2, CtetSection[]> = {
  1: ["cdp", "maths", "evs", "english-l1", "hindi-l1", "english-l2", "hindi-l2"],
  2: ["cdp", "math-sci", "social", "english-l1", "hindi-l1", "english-l2", "hindi-l2"],
};

const LETTERS = ["A", "B", "C", "D"] as const;

const isHindiSection = (s: CtetSection) => s.startsWith("hindi");
const isLanguageSection = (s: CtetSection) => s.startsWith("english") || s.startsWith("hindi");

export function printNoteText(note: string): { en: string; hi: string } {
  return {
    en: `**Note on the printed paper:** the Hindi and English versions of this question differ. ${note}`,
    hi: `**मुद्रित प्रश्न-पत्र पर टिप्पणी:** इस प्रश्न के हिन्दी और अंग्रेज़ी संस्करण अलग हैं। ${note}`,
  };
}

export function buildCtetRows(paper: 1 | 2, questions: CtetQuestion[], answers: CtetAnswer[], hindiNotices: HindiNotices) {
  const errors: string[] = [];
  const byId = new Map(answers.map((x) => [x.id, x]));
  const order = ORDER[paper];
  const sorted = [...questions].sort(
    (x, y) => order.indexOf(x.section) - order.indexOf(y.section) || x.number - y.number
  );

  const rows: RawRow[] = [];
  const keys: string[] = [];
  const translations: Translation[] = [];
  const grace: { sourceRow: number; key: string; notice: string }[] = [];
  const figures: { sourceRow: number; key: string; file: string }[] = [];

  // A set = a run of questions in one section sharing one passage.
  const setsIn = new Map<string, number>();
  let setNo = 0;
  let prev: { section: string; context?: string } | null = null;

  sorted.forEach((q, i) => {
    const key = `${q.section}:${q.number}`;
    const sourceRow = i + 1;
    if (!order.includes(q.section)) errors.push(`${key}: section not on Paper ${paper}`);
    const hindi = isHindiSection(q.section);
    const body = hindi ? q.hi : { stem: q.stem, options: q.options, context: q.context };
    if (!body?.stem || !body.options || body.options.length !== 4) {
      errors.push(`${key}: stem or four options missing`);
      return;
    }
    if (body.context?.startsWith("@") || q.hi?.context?.startsWith("@")) {
      errors.push(`${key}: passage placeholder left in context`);
    }
    if (q.printNote && isLanguageSection(q.section)) errors.push(`${key}: print note on a single-language section`);

    const ans = byId.get(key);
    if (!ans) {
      errors.push(`${key}: no answer`);
      return;
    }

    let notice = ans.notice;
    if (notice && hindi) {
      const h = hindiNotices[key];
      if (!h) errors.push(`${key}: notice has no Hindi version in data/<booklet>.notices-hi.json`);
      else if (h.en !== notice) errors.push(`${key}: Hindi notice was written for a different English notice`);
      notice = h?.hi ?? notice;
    }
    const pn = q.printNote ? printNoteText(q.printNote) : null;
    const solution = [
      pn?.en,
      notice ? `${hindi ? "**टिप्पणी:**" : "**Note:**"} ${notice}` : undefined,
      ans.reasoning.trim(),
    ]
      .filter(Boolean)
      .join("\n\n");

    const context = body.context;
    if (!context) prev = null;
    else if (!prev || prev.section !== q.section || prev.context !== context) {
      setNo = (setsIn.get(q.section) ?? 0) + 1;
      setsIn.set(q.section, setNo);
      prev = { section: q.section, context };
    }

    rows.push({
      sourceRow,
      questionNumber: String(q.number),
      ...(context ? { setLabel: `${q.section}-${setNo}`, context } : {}),
      subject: q.subject,
      chapter: q.chapter,
      ...(q.subtopic ? { subtopic: q.subtopic } : {}),
      question: body.stem,
      optionA: body.options[0],
      optionB: body.options[1],
      optionC: body.options[2],
      optionD: body.options[3],
      answer: ans.answer.toUpperCase(),
      difficulty: q.difficulty ?? "MODERATE",
      solution,
    });
    keys.push(key);

    if (!isLanguageSection(q.section)) {
      if (!q.hi || q.hi.options.length !== 4) errors.push(`${key}: no Hindi version`);
      else
        translations.push({
          sourceRow,
          stem: q.hi.stem,
          ...(q.hi.context ? { context: q.hi.context } : {}),
          options: q.hi.options,
          solution: pn?.hi ?? null,
        });
    }
    if (ans.grace) grace.push({ sourceRow, key, notice: ans.notice ?? "" });
    if (q.figure) figures.push({ sourceRow, key, file: `${q.section}-${q.number}.png` });
    if (!LETTERS.includes(ans.answer.toUpperCase() as (typeof LETTERS)[number])) errors.push(`${key}: answer "${ans.answer}" is not A-D`);
  });

  return { rows, keys, translations, grace, figures, errors };
}
