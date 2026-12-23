/**
 * Pure core of hint drafting (migration 0370). export.ts writes the slices,
 * agents draft from them (HINT_BRIEF.md), and apply.ts judges each draft
 * against the row RE-READ at write time, so a key changed since the export is
 * what the hint is checked against. Spec: tests/hints-judge.test.ts.
 */
import { hintProblems, type HintQuestion } from "../../src/lib/questions/hintCheck";
import { solutionProblems } from "../lib/solutionText";

export type HintDraft = { hint?: string; skip?: string; imageSeen?: boolean };

const DEVANAGARI = /[\u0900-\u097F]/;

export type HintVerdict = { kind: "write"; hint: string } | { kind: "skip"; reason: string } | { kind: "reject"; problems: string[] };

export function judgeHint(draft: HintDraft, q: HintQuestion, opts: { hasImage: boolean }): HintVerdict {
  if (typeof draft.skip === "string" && draft.skip.trim()) return { kind: "skip", reason: draft.skip.trim() };
  if (typeof draft.hint !== "string" || !draft.hint.trim()) return { kind: "reject", problems: ["neither a hint nor a skip"] };
  const hint = draft.hint.trim();
  const problems = [...hintProblems(hint, q), ...solutionProblems(hint)];
  if (opts.hasImage && draft.imageSeen !== true) problems.push("figure not opened (imageSeen missing)");
  // A drafter once wrote 66 hints in Marathi on English rows (2026-12-23); the
  // leak checks read letters and options, never the language.
  if (DEVANAGARI.test(hint) && !DEVANAGARI.test(`${q.context ?? ""} ${q.text}`))
    problems.push("not in the question's language (Devanagari on an English stem)");
  return problems.length ? { kind: "reject", problems: [...new Set(problems)] } : { kind: "write", hint };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * The UPDATE statements for a batch of hints. Dollar-quoted with a per-run
 * tag, so quotes and LaTeX backslashes need no escaping; `hint IS NULL` keeps
 * a re-run from overwriting a hint someone has since corrected.
 */
export function hintSql(rows: { id: string; hint: string }[], tag: string): string {
  if (!/^[a-z0-9]+$/i.test(tag)) throw new Error(`bad quote tag: ${tag}`);
  return rows
    .map(({ id, hint }) => {
      if (!UUID.test(id)) throw new Error(`not a uuid: ${id}`);
      if (hint.includes(`$${tag}$`)) throw new Error(`hint for ${id} holds the quote tag`);
      return `UPDATE public.questions SET hint = $${tag}$${hint}$${tag}$ WHERE id = '${id}' AND hint IS NULL;`;
    })
    .join("\n");
}

/** The export's --subject filter: no filter takes every row; else only rows whose subject is named exactly. */
export function subjectWanted(subject: string | null, wanted: readonly string[]): boolean {
  if (!wanted.length) return true;
  return subject !== null && wanted.includes(subject);
}

/**
 * No hint on a vocabulary question (owner run 2026-12-23, wave 2): on a synonym,
 * antonym, idiom, one-word or spelling item a hint restates the answer in other
 * words ("roots for hatred and human being" for Misanthrope), which the leak
 * check cannot see. Language papers only; the whole chapter counts, because the
 * instruction often sits in the shared context, not the stem. Returns the skip
 * reason, or null to judge the draft as usual.
 */
const VOCAB_STEM =
  /synonym|antonym|opposite\s+(in\s+)?meaning|one[- ]word|idiom|(closest|similar|nearest|same)\s+(in\s+)?meaning|correctly\s+spelt|misspelt|incorrectly\s+spelt|spelling|meaning\s+of\s+the\s+(given\s+|underlined\s+)?word/i;
const VOCAB_SUBJECTS = new Set(["English", "English (First Language)", "Marathi"]);
const VOCAB_CHAPTERS = new Set([
  "Vocabulary",
  "Idioms and Phrases",
  "One-Word Substitution",
  "Spelling",
  "Synonyms and Antonyms",
  "Vocabulary and Word Usage",
  "वाक्प्रचार व म्हणी (Idioms and Proverbs)",
  "शब्दसमूहाबद्दल एक शब्द (One-Word Substitution)",
  "समानार्थी व विरुद्धार्थी शब्द (Synonyms and Antonyms)",
]);

export function vocabularySkip(q: { subject: string | null; chapter: string | null; text: string; context: string | null }): string | null {
  if (!q.subject || !VOCAB_SUBJECTS.has(q.subject)) return null;
  if ((q.chapter && VOCAB_CHAPTERS.has(q.chapter)) || VOCAB_STEM.test(q.text)) return "vocabulary: a hint would name the answer";
  return null;
}

/**
 * A hint in the question's second print language (migration 0372): the English
 * row's hint, translated for a reader who picked Hindi or Marathi. Judged twice,
 * against the TRANSLATED stem and options (a Hindi hint can give away the Hindi
 * option text) and the English ones (a formula reads the same in both), with
 * Devanagari digits read as numbers. On top: the hint must be in Devanagari, and
 * must not name an option or announce the answer in Hindi or Marathi words,
 * which the English check cannot read. Spec: tests/hints-translated-judge.test.ts.
 */
export type HintTranslation = { text: string; context: string | null; options: Record<string, string> };
export const HINT_TR_LANGS = ["hi", "mr"] as const;
export type HintTrLang = (typeof HINT_TR_LANGS)[number];

const DEV_DIGITS = "०१२३४५६७८९";
function asciiDigits(s: string): string {
  return s.replace(/[०-९]/g, (d) => String(DEV_DIGITS.indexOf(d)));
}

const DEV_OPTION = /(विकल्प|पर्याय|ऑप्शन)\s*(?:क्रमांक|संख्या|नंबर)?\s*\(?\s*([A-Ea-e]|[1-5१-५])(?![A-Za-z0-9])|\((अ|ब|क|ड|स)\)/;
const DEV_ANNOUNCE = /(सही|ठीक|बरोबर|योग्य|अचूक)\s+(उत्तर|विकल्प|पर्याय)|उत्तर\s+(है|होगा|आहे|येईल|असेल)(?![\u0900-\u097F])/;

export function judgeTranslatedHint(draft: HintDraft, q: HintQuestion, tr: HintTranslation): HintVerdict {
  if (typeof draft.skip === "string" && draft.skip.trim()) return { kind: "skip", reason: draft.skip.trim() };
  if (typeof draft.hint !== "string" || !draft.hint.trim()) return { kind: "reject", problems: ["neither a hint nor a skip"] };
  const hint = draft.hint.trim();
  const asTr: HintQuestion = {
    ...q,
    text: asciiDigits(tr.text),
    context: tr.context === null ? null : asciiDigits(tr.context),
    options: q.options.map((o) => ({ ...o, text: asciiDigits(tr.options[o.label] ?? o.text) })),
  };
  const digits = asciiDigits(hint);
  const problems = [...hintProblems(digits, asTr), ...hintProblems(digits, q), ...solutionProblems(hint)];
  const prose = hint.replace(/\\\([\s\S]*?\\\)/g, "");
  const dev = prose.match(/[\u0900-\u097F]/g)?.length ?? 0;
  const lat = prose.match(/[A-Za-z]/g)?.length ?? 0;
  if (dev <= lat) problems.push("not in the translation's language (Devanagari)");
  if (q.format === "mcq" && DEV_OPTION.test(hint)) problems.push("names an option letter");
  if (DEV_ANNOUNCE.test(hint)) problems.push("announces the answer");
  return problems.length ? { kind: "reject", problems: [...new Set(problems)] } : { kind: "write", hint };
}

/** UPDATE statements for translated hints: only an empty hint of that language is filled, so a re-run never overwrites. */
export function translatedHintSql(rows: { id: string; lang: HintTrLang; hint: string }[], tag: string): string {
  if (!/^[a-z0-9]+$/i.test(tag)) throw new Error(`bad quote tag: ${tag}`);
  return rows
    .map(({ id, lang, hint }) => {
      if (!UUID.test(id)) throw new Error(`not a uuid: ${id}`);
      if (!(HINT_TR_LANGS as readonly string[]).includes(lang)) throw new Error(`not a hint language: ${lang}`);
      if (hint.includes(`$${tag}$`)) throw new Error(`hint for ${id} holds the quote tag`);
      return `UPDATE public.question_translations SET hint = $${tag}$${hint}$${tag}$, updated_at = now() WHERE question_id = '${id}' AND lang = '${lang}' AND hint IS NULL;`;
    })
    .join("\n");
}
