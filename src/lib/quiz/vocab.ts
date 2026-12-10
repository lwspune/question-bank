/**
 * The daily easy vocab quiz (migration 0342): NDA's own easy Synonym and Antonym
 * past questions, turned into 5-question quizzes for the daily Instagram loop
 * (lib/quiz/today.ts). Pure; spec in tests/quiz-vocab.test.ts. The CLI that
 * reads the bank and writes the quizzes is scripts/quiz/vocab.ts.
 *
 * PLAIN TEXT ON PURPOSE. A bank stem marks the tested word with
 * `\(\underline{\text{word}}\)` and puts "opposite in meaning" in the set's
 * directions, not the stem. A quiz question has no directions line, and the
 * same stem is drawn on the Story card, so the stem here names the word and
 * the direction itself and carries no LaTeX at all.
 */

export type VocabKind = "synonym" | "antonym";
type Letter = "A" | "B" | "C" | "D";
const LETTERS: Letter[] = ["A", "B", "C", "D"];

/** One bank question, as the CLI reads it. */
export type VocabSource = {
  id: string;
  kind: VocabKind;
  text: string;
  context: string | null;
  options: { label: string; text: string; isCorrect: boolean }[];
  cancelled?: boolean;
};

export type VocabAtom = {
  atomKey: string;
  questionId: string;
  kind: VocabKind;
  word: string;
  stem: string;
  options: Record<Letter, string>;
  answer: Letter;
  correct: string;
};

// The tested word is marked one of three ways in the bank:
//   \(\underline{\text{word}}\)   (a full stop may sit inside: \(\underline{\text{word}}.\))
//   word [underlined]
//   word [underlined: word]
const MATH_UNDERLINE = /\\\(\s*\\underline\{\\text\{([^{}]+)\}\}\s*([.,;:!?]?)\s*\\\)/g;
const BARE_MARK = /(\S+)\s*\[underlined\]/g;
const NAMED_MARK = /\s*\[underlined:\s*([^\]]+)\]/g;
const ANY_MATH = /\\\(|\\\[|\$|\\[a-zA-Z]/;

/** The one underlined word or phrase in a stem, or null when there is not exactly one. */
export function underlinedWord(text: string): string | null {
  const words = [
    ...[...text.matchAll(MATH_UNDERLINE)].map((m) => m[1]),
    ...[...text.matchAll(BARE_MARK)].map((m) => m[1]),
    ...[...text.matchAll(NAMED_MARK)].map((m) => m[1]),
  ].map((w) => w.trim());
  return words.length === 1 && words[0] ? words[0] : null;
}

/** The stem with its marker replaced by the bare word; null if any other maths is left. */
export function plainSentence(text: string): string | null {
  const plain = text
    .replace(MATH_UNDERLINE, (_, w: string, punct: string) => w.trim() + punct)
    .replace(BARE_MARK, "$1")
    .replace(NAMED_MARK, "")
    .replace(/\s+/g, " ")
    .trim();
  return ANY_MATH.test(plain) ? null : plain;
}

export function vocabStem(kind: VocabKind, word: string, sentence: string): string {
  const direction = kind === "synonym" ? "closest in meaning to" : "opposite in meaning to";
  return `Choose the word ${direction} "${word}": ${sentence}`;
}

/** What the set's printed directions ask for, when they say. */
function directionOf(context: string | null): VocabKind | null {
  if (!context) return null;
  const opposite = /opposite/i.test(context);
  const similar = /nearest|closest|same|similar/i.test(context);
  if (opposite === similar) return null;
  return opposite ? "antonym" : "synonym";
}

/** A clean quiz atom, or null for anything that is not a plain four-option, one-key word question. */
export function toVocabAtom(src: VocabSource): VocabAtom | null {
  if (src.cancelled) return null;
  const said = directionOf(src.context);
  if (said !== null && said !== src.kind) return null;
  const word = underlinedWord(src.text);
  const sentence = plainSentence(src.text);
  if (!word || !sentence) return null;

  if (src.options.length !== 4) return null;
  const options = {} as Record<Letter, string>;
  let answer: Letter | null = null;
  for (const o of src.options) {
    const label = o.label.toUpperCase() as Letter;
    const text = o.text.replace(/\s+/g, " ").trim();
    if (!LETTERS.includes(label) || label in options || !text || ANY_MATH.test(text)) return null;
    options[label] = text;
    if (o.isCorrect) {
      if (answer) return null;
      answer = label;
    }
  }
  if (!answer) return null;

  return {
    atomKey: `pyq:${src.id}`,
    questionId: src.id,
    kind: src.kind,
    word,
    stem: vocabStem(src.kind, word, sentence),
    options,
    answer,
    correct: options[answer],
  };
}

/**
 * Full quizzes of `size`, synonyms and antonyms taken in turn so every quiz has
 * both; a part-filled last quiz waits for more questions. Order is by question
 * id (a uuid, so it spreads the years), never by the order rows came back in.
 */
export function planVocabQuizzes(atoms: VocabAtom[], size = 5): VocabAtom[][] {
  const byId = (a: VocabAtom, b: VocabAtom) => a.questionId.localeCompare(b.questionId);
  const syn = atoms.filter((a) => a.kind === "synonym").sort(byId);
  const ant = atoms.filter((a) => a.kind === "antonym").sort(byId);
  const mixed: VocabAtom[] = [];
  while (syn.length || ant.length) {
    const first = mixed.length % 2 === 0 ? syn : ant;
    const second = first === syn ? ant : syn;
    mixed.push((first.length ? first : second).shift()!);
  }
  const quizzes: VocabAtom[][] = [];
  for (let i = 0; i + size <= mixed.length; i += size) quizzes.push(mixed.slice(i, i + size));
  return quizzes;
}

// ---- the "learn this" link ----

/** Where vocab questions send a student: the CDS English Vocabulary notes (NDA English has none). */
export const VOCAB_NOTES_ROUTE = "cds-english";
export const VOCAB_NOTES_CHAPTER = "vocabulary";

type NoteShape = { concepts: { slug: string; table?: { rows: { cells: string[] }[] } }[] };
export type NotesWordIndex = Map<string, { subtopicSlug: string; conceptSlug: string }>;

/** word (lower case) -> the notes concept whose table lists it. First listing wins. */
export function buildNotesWordIndex(notes: Record<string, NoteShape>): NotesWordIndex {
  const index: NotesWordIndex = new Map();
  for (const [subtopicSlug, note] of Object.entries(notes)) {
    for (const concept of note.concepts) {
      for (const row of concept.table?.rows ?? []) {
        const word = row.cells[0]?.trim().toLowerCase();
        if (word && !index.has(word)) index.set(word, { subtopicSlug, conceptSlug: concept.slug });
      }
    }
  }
  return index;
}

/** The atom's /notes target: the word's own entry, else '' subtopic = the chapter page (lib/quiz/submit.ts). */
export function notesTargetFor(word: string, index: NotesWordIndex) {
  const hit = index.get(word.trim().toLowerCase());
  return {
    subjectRoute: VOCAB_NOTES_ROUTE,
    chapterSlug: VOCAB_NOTES_CHAPTER,
    subtopicSlug: hit?.subtopicSlug ?? "",
    conceptSlug: hit?.conceptSlug ?? "",
  };
}

// ---- naming ----

export const VOCAB_QUIZ_SLUG_PREFIX = "nda-english-vocabulary-easy-";

export function vocabQuizSlug(n: number): string {
  return `${VOCAB_QUIZ_SLUG_PREFIX}${n}`;
}

export function vocabQuizTitle(n: number): string {
  return `NDA Easy Vocab Quiz ${n}`;
}
