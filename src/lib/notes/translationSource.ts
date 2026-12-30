/**
 * The `.ts` text of every translated chapter, already laid over its English chapter.
 *
 * For development, tests, the build's content files and the publisher. A production page never
 * imports this: it reads `notes_chapter_translations` or the deploy's file (chapterSource.ts).
 */
import type { ChapterContent } from "./contentFiles";
import { applyTranslation, type ChapterTranslation, type NotesAltLang } from "./translation";
import { NOTES_TRANSLATIONS } from "./translationIndex";

const LOADERS: Record<string, () => Promise<ChapterTranslation>> = {
  "mpsc-group-b-c-history/history-of-maharashtra/mr": () =>
    import("@/app/notes/mpsc-group-b-c-history/history-of-maharashtra/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-history/indian-national-movement/mr": () =>
    import("@/app/notes/mpsc-group-b-c-history/indian-national-movement/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-history/british-rule/mr": () =>
    import("@/app/notes/mpsc-group-b-c-history/british-rule/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-history/socio-religious-reform/mr": () =>
    import("@/app/notes/mpsc-group-b-c-history/socio-religious-reform/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-history/post-independence-india/mr": () =>
    import("@/app/notes/mpsc-group-b-c-history/post-independence-india/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-geography/geography-of-maharashtra/mr": () =>
    import("@/app/notes/mpsc-group-b-c-geography/geography-of-maharashtra/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-geography/geography-of-india/mr": () =>
    import("@/app/notes/mpsc-group-b-c-geography/geography-of-india/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-geography/human-geography/mr": () =>
    import("@/app/notes/mpsc-group-b-c-geography/human-geography/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-geography/physical-geography/mr": () =>
    import("@/app/notes/mpsc-group-b-c-geography/physical-geography/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-polity/indian-constitution/mr": () =>
    import("@/app/notes/mpsc-group-b-c-polity/indian-constitution/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-polity/centre-state-relations/mr": () =>
    import("@/app/notes/mpsc-group-b-c-polity/centre-state-relations/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-polity/maharashtra-administration/mr": () =>
    import("@/app/notes/mpsc-group-b-c-polity/maharashtra-administration/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-polity/political-theory/mr": () =>
    import("@/app/notes/mpsc-group-b-c-polity/political-theory/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-polity/local-self-government/mr": () =>
    import("@/app/notes/mpsc-group-b-c-polity/local-self-government/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-economics/economy-of-maharashtra/mr": () =>
    import("@/app/notes/mpsc-group-b-c-economics/economy-of-maharashtra/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-economics/government-schemes-and-programmes/mr": () =>
    import("@/app/notes/mpsc-group-b-c-economics/government-schemes-and-programmes/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-economics/indian-economy/mr": () =>
    import("@/app/notes/mpsc-group-b-c-economics/indian-economy/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-general-science/biology/mr": () =>
    import("@/app/notes/mpsc-group-b-c-general-science/biology/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-general-science/chemistry/mr": () =>
    import("@/app/notes/mpsc-group-b-c-general-science/chemistry/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-general-science/physics/mr": () =>
    import("@/app/notes/mpsc-group-b-c-general-science/physics/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-general-science/health-and-diseases/mr": () =>
    import("@/app/notes/mpsc-group-b-c-general-science/health-and-diseases/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-general-science/environment/mr": () =>
    import("@/app/notes/mpsc-group-b-c-general-science/environment/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-reasoning/arithmetic/mr": () =>
    import("@/app/notes/mpsc-group-b-c-reasoning/arithmetic/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-reasoning/logical-reasoning/mr": () =>
    import("@/app/notes/mpsc-group-b-c-reasoning/logical-reasoning/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-reasoning/non-verbal-reasoning/mr": () =>
    import("@/app/notes/mpsc-group-b-c-reasoning/non-verbal-reasoning/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-reasoning/quantitative-aptitude/mr": () =>
    import("@/app/notes/mpsc-group-b-c-reasoning/quantitative-aptitude/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-reasoning/verbal-reasoning/mr": () =>
    import("@/app/notes/mpsc-group-b-c-reasoning/verbal-reasoning/_data/mr").then((m) => m.default),
  "mpsc-group-b-c-reasoning/data-interpretation/mr": () =>
    import("@/app/notes/mpsc-group-b-c-reasoning/data-interpretation/_data/mr").then((m) => m.default),
};

export const TRANSLATION_LOADER_KEYS = Object.keys(LOADERS);

/** One chapter in `lang`, or null when it has no translation. Throws when it does not match the English. */
export async function loadTranslatedChapter(
  subjectRoute: string,
  chapterSlug: string,
  lang: NotesAltLang,
  english: ChapterContent,
): Promise<ChapterContent | null> {
  const key = `${subjectRoute}/${chapterSlug}/${lang}`;
  const load = LOADERS[key];
  return load ? applyTranslation(english, await load(), key) : null;
}

export type TranslatedChapter = ChapterContent & { subjectRoute: string; chapterSlug: string; lang: NotesAltLang };

/** Every translated chapter among `chapters` (the English registry), for the content files and the publisher. */
export async function loadAllTranslations(
  chapters: readonly (ChapterContent & { subjectRoute: string; chapterSlug: string })[],
): Promise<TranslatedChapter[]> {
  const out: TranslatedChapter[] = [];
  for (const t of NOTES_TRANSLATIONS) {
    const en = chapters.find((c) => c.subjectRoute === t.subjectRoute && c.chapterSlug === t.chapterSlug);
    if (!en) continue;
    const content = await loadTranslatedChapter(t.subjectRoute, t.chapterSlug, t.lang, { chapter: en.chapter, notes: en.notes });
    if (!content) throw new Error(`${t.subjectRoute}/${t.chapterSlug}: listed in translationIndex.ts with no loader in translationSource.ts`);
    out.push({ subjectRoute: t.subjectRoute, chapterSlug: t.chapterSlug, lang: t.lang, ...content });
  }
  return out;
}
