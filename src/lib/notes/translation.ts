/**
 * A notes chapter in a second language (2026-12-30, owner: MPSC notes in Marathi).
 *
 * A translation holds WORDS only. Slugs, bank names, question ids, table links and order come from
 * the English chapter, so both languages teach from the same questions, share one progress record
 * per topic, and a page added to the English without its translation fails here (at build and in
 * tests/notes-translations-real.test.ts), never as a half-translated page.
 *
 * The result has the English chapter's own shape, so every notes component renders it. `related`
 * links are dropped: their labels are English and the page already leads on to the next topic.
 *
 * Pure. Which chapters have one: translationIndex.ts. Where the text comes from: chapterSource.ts.
 */
import type { AuthoredExample, ConceptUnit, FormulaSpec, PracticeProblem, SubtopicNote } from "@/app/notes/_types";
import type { ChapterContent } from "./contentFiles";

/** A language notes are written in. English is every chapter's own. */
export type NotesLang = "en" | "mr";
export type NotesAltLang = Exclude<NotesLang, "en">;

type TitledBody = { title: string; body: string };

export type ConceptTranslation = {
  name: string;
  intuition: string;
  definition: string;
  /** Reference concepts: the same rows and columns, cell for cell. `notes` = a row's amber note, by row number. */
  table?: { columns: string[]; rows: string[][]; caption?: string; notes?: Record<number, string> };
  /** Formula concepts. `latex` only where the formula itself holds English words. */
  formula?: { label: string; latex?: string; symbols?: string[] };
  authoredExample?: AuthoredExample;
  selfCheckExample?: AuthoredExample;
  practiceSet?: PracticeProblem[];
  tricks?: TitledBody[];
  traps?: TitledBody[];
};

export type NoteTranslation = {
  title: string;
  oneLineDefinition: string;
  whyItMatters: string;
  /** By concept slug. */
  concepts: Record<string, ConceptTranslation>;
};

export type ChapterTranslation = {
  /** The chapter's name on the page ("महाराष्ट्राचा इतिहास"). */
  name: string;
  /** The subject as the page names it ("MPSC गट ब व गट क इतिहास"). */
  subject: string;
  title: string;
  intro: string;
  cardBlurb: string;
  /** By topic slug. */
  notes: Record<string, NoteTranslation>;
};

function sameLength(where: string, what: string, en: readonly unknown[] | undefined, tr: readonly unknown[] | undefined): void {
  const a = en?.length ?? 0;
  const b = tr?.length ?? 0;
  if (a !== b) throw new Error(`${where}: ${what} has ${b} in the translation, ${a} in English`);
}

function samePresence(where: string, what: string, en: unknown, tr: unknown): void {
  if (Boolean(en) !== Boolean(tr)) throw new Error(`${where}: ${what} is only in the ${en ? "English" : "translation"}`);
}

function translateFormula(where: string, en: FormulaSpec, tr: NonNullable<ConceptTranslation["formula"]>): FormulaSpec {
  sameLength(where, "formula symbols", en.symbols, tr.symbols);
  return {
    ...en,
    label: tr.label,
    latex: tr.latex ?? en.latex,
    ...(en.symbols ? { symbols: en.symbols.map((s, i) => ({ ...s, meaning: tr.symbols![i] })) } : {}),
  };
}

function translateConcept(where: string, en: ConceptUnit, tr: ConceptTranslation): ConceptUnit {
  samePresence(where, "selfCheckExample", en.selfCheckExample, tr.selfCheckExample);
  sameLength(where, "practiceSet", en.practiceSet, tr.practiceSet);
  sameLength(where, "tricks", en.tricks, tr.tricks);
  sameLength(where, "traps", en.traps, tr.traps);
  const words = {
    name: tr.name,
    intuition: tr.intuition,
    definition: tr.definition,
    ...(en.selfCheckExample ? { selfCheckExample: tr.selfCheckExample } : {}),
    ...(en.practiceSet ? { practiceSet: tr.practiceSet } : {}),
    ...(en.tricks ? { tricks: tr.tricks } : {}),
    ...(en.traps ? { traps: tr.traps } : {}),
  };
  if (en.kind === "reference") {
    samePresence(where, "table", en.table, tr.table);
    const t = tr.table!;
    sameLength(where, "table columns", en.table.columns, t.columns);
    sameLength(where, "table rows", en.table.rows, t.rows);
    samePresence(where, "table caption", en.table.caption, t.caption);
    const rows = en.table.rows.map((row, i) => {
      sameLength(where, `table row ${i + 1} cells`, row.cells, t.rows[i]);
      samePresence(where, `table row ${i + 1} note`, row.noteAmber, t.notes?.[i]);
      return { ...row, cells: t.rows[i], ...(row.noteAmber ? { noteAmber: t.notes![i] } : {}) };
    });
    return { ...en, ...words, table: { columns: t.columns, rows, ...(t.caption ? { caption: t.caption } : {}) } };
  }
  samePresence(where, "formula", en.formula, tr.formula);
  samePresence(where, "authoredExample", en.authoredExample, tr.authoredExample);
  return {
    ...en,
    ...words,
    ...(en.formula ? { formula: translateFormula(where, en.formula, tr.formula!) } : {}),
    authoredExample: tr.authoredExample!,
  };
}

function translateNote(where: string, en: SubtopicNote, tr: NoteTranslation): SubtopicNote {
  const slugs = new Set(en.concepts.map((c) => c.slug));
  for (const s of Object.keys(tr.concepts)) if (!slugs.has(s)) throw new Error(`${where}: unknown concept ${s}`);
  return {
    subtopicName: en.subtopicName,
    title: tr.title,
    oneLineDefinition: tr.oneLineDefinition,
    whyItMatters: tr.whyItMatters,
    concepts: en.concepts.map((c) => {
      const t = tr.concepts[c.slug];
      if (!t) throw new Error(`${where}: no translation for concept ${c.slug}`);
      return translateConcept(`${where}/${c.slug}`, c, t);
    }),
  };
}

/** The English chapter with its words replaced. Throws, naming the place, when the two do not match. */
export function applyTranslation(en: ChapterContent, tr: ChapterTranslation, where: string): ChapterContent {
  for (const s of Object.keys(tr.notes)) if (!en.notes[s]) throw new Error(`${where}: unknown topic ${s}`);
  const notes = Object.fromEntries(
    Object.entries(en.notes).map(([slug, note]) => {
      const t = tr.notes[slug];
      if (!t) throw new Error(`${where}: no translation for topic ${slug}`);
      return [slug, translateNote(`${where}/${slug}`, note, t)];
    }),
  );
  return {
    chapter: { ...en.chapter, displayName: tr.name, displaySubject: tr.subject, title: tr.title, intro: tr.intro, cardBlurb: tr.cardBlurb },
    notes,
  };
}
