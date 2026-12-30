/**
 * Which notes chapters are also written in a second language (2026-12-30). Names only, so a page,
 * the sitemap and V can ask without loading any text. The text: translationSource.ts (the `.ts`
 * source, for development, the build and the publisher) and chapterSource.ts (what a page reads).
 *
 * TO ADD ONE: write `_data/<lang>/index.ts` beside the English chapter, add a line here and a
 * loader in translationSource.ts. tests/notes-translations-real.test.ts checks all three agree.
 */
import type { NotesAltLang, NotesLang } from "./translation";

export type NotesTranslationEntry = {
  subjectRoute: string;
  chapterSlug: string;
  lang: NotesAltLang;
  /** The chapter's name in that language, as its pages show it. */
  name: string;
};

export const NOTES_TRANSLATIONS: readonly NotesTranslationEntry[] = [
  { subjectRoute: "mpsc-group-b-c-history", chapterSlug: "history-of-maharashtra", lang: "mr", name: "महाराष्ट्राचा इतिहास" },
  { subjectRoute: "mpsc-group-b-c-history", chapterSlug: "indian-national-movement", lang: "mr", name: "भारतीय राष्ट्रीय चळवळ" },
  { subjectRoute: "mpsc-group-b-c-history", chapterSlug: "british-rule", lang: "mr", name: "आधुनिक भारत: ब्रिटिश राजवट" },
  { subjectRoute: "mpsc-group-b-c-history", chapterSlug: "socio-religious-reform", lang: "mr", name: "सामाजिक व धार्मिक सुधारणा चळवळी" },
  { subjectRoute: "mpsc-group-b-c-history", chapterSlug: "post-independence-india", lang: "mr", name: "स्वातंत्र्योत्तर भारत" },
  { subjectRoute: "mpsc-group-b-c-geography", chapterSlug: "geography-of-maharashtra", lang: "mr", name: "महाराष्ट्राचा भूगोल" },
  { subjectRoute: "mpsc-group-b-c-geography", chapterSlug: "geography-of-india", lang: "mr", name: "भारताचा भूगोल" },
  { subjectRoute: "mpsc-group-b-c-geography", chapterSlug: "human-geography", lang: "mr", name: "मानवी भूगोल" },
  { subjectRoute: "mpsc-group-b-c-geography", chapterSlug: "physical-geography", lang: "mr", name: "प्राकृतिक भूगोल" },
  { subjectRoute: "mpsc-group-b-c-polity", chapterSlug: "indian-constitution", lang: "mr", name: "भारतीय राज्यघटना" },
  { subjectRoute: "mpsc-group-b-c-polity", chapterSlug: "centre-state-relations", lang: "mr", name: "केंद्र-राज्य संबंध" },
  { subjectRoute: "mpsc-group-b-c-polity", chapterSlug: "maharashtra-administration", lang: "mr", name: "महाराष्ट्राचे प्रशासन" },
  { subjectRoute: "mpsc-group-b-c-polity", chapterSlug: "political-theory", lang: "mr", name: "राजकीय सिद्धांत" },
  { subjectRoute: "mpsc-group-b-c-polity", chapterSlug: "local-self-government", lang: "mr", name: "स्थानिक स्वराज्य संस्था" },
  { subjectRoute: "mpsc-group-b-c-economics", chapterSlug: "economy-of-maharashtra", lang: "mr", name: "महाराष्ट्राची अर्थव्यवस्था" },
  { subjectRoute: "mpsc-group-b-c-economics", chapterSlug: "government-schemes-and-programmes", lang: "mr", name: "शासकीय योजना आणि कार्यक्रम" },
  { subjectRoute: "mpsc-group-b-c-economics", chapterSlug: "indian-economy", lang: "mr", name: "भारतीय अर्थव्यवस्था" },
  { subjectRoute: "mpsc-group-b-c-general-science", chapterSlug: "biology", lang: "mr", name: "जीवशास्त्र" },
  { subjectRoute: "mpsc-group-b-c-general-science", chapterSlug: "chemistry", lang: "mr", name: "रसायनशास्त्र" },
  { subjectRoute: "mpsc-group-b-c-general-science", chapterSlug: "physics", lang: "mr", name: "भौतिकशास्त्र" },
  { subjectRoute: "mpsc-group-b-c-general-science", chapterSlug: "health-and-diseases", lang: "mr", name: "आरोग्य आणि रोग" },
  { subjectRoute: "mpsc-group-b-c-general-science", chapterSlug: "environment", lang: "mr", name: "पर्यावरण" },
  { subjectRoute: "mpsc-group-b-c-reasoning", chapterSlug: "arithmetic", lang: "mr", name: "अंकगणित" },
  { subjectRoute: "mpsc-group-b-c-reasoning", chapterSlug: "logical-reasoning", lang: "mr", name: "तार्किक क्षमता" },
  { subjectRoute: "mpsc-group-b-c-reasoning", chapterSlug: "non-verbal-reasoning", lang: "mr", name: "अशाब्दिक तर्कक्षमता" },
  { subjectRoute: "mpsc-group-b-c-reasoning", chapterSlug: "quantitative-aptitude", lang: "mr", name: "संख्यात्मक अभियोग्यता" },
  { subjectRoute: "mpsc-group-b-c-reasoning", chapterSlug: "verbal-reasoning", lang: "mr", name: "शाब्दिक तर्कक्षमता" },
  { subjectRoute: "mpsc-group-b-c-reasoning", chapterSlug: "data-interpretation", lang: "mr", name: "माहितीचे विश्लेषण" },
];

export function notesTranslation(subjectRoute: string, chapterSlug: string, lang: NotesAltLang): NotesTranslationEntry | null {
  return NOTES_TRANSLATIONS.find((t) => t.subjectRoute === subjectRoute && t.chapterSlug === chapterSlug && t.lang === lang) ?? null;
}

/** The chapter's second language, or null when it is written in English only. */
export function notesAltLangOf(subjectRoute: string, chapterSlug: string): NotesAltLang | null {
  return NOTES_TRANSLATIONS.find((t) => t.subjectRoute === subjectRoute && t.chapterSlug === chapterSlug)?.lang ?? null;
}

/** A notes page's address in a language: the English address, or the same with `/<lang>` after it. */
export function notesLangPath(path: string, lang: NotesLang): string {
  return lang === "en" ? path : `${path}/${lang}`;
}

/** Each language's address for hreflang; the English one is the default. */
export function notesHreflang(path: string, alt: NotesAltLang): Record<string, string> {
  return { en: path, [alt]: notesLangPath(path, alt), "x-default": path };
}

/** What V tells a student who asks for notes in Marathi (lib/chat/facts.ts NAV_FACTS). */
export const NOTES_LANG_V_FACT = `Every chapter of the MPSC Group B & C notes (${notesLangPath("/notes/mpsc-group-b-c-history/history-of-maharashtra", "en")} is one) can also be read in Marathi: use the "English | मराठी" switch at the top of the page, or add "/mr" to its address, as in ${notesLangPath("/notes/mpsc-group-b-c-history/history-of-maharashtra", "mr")}. Their PDF is in English. No other exam's notes have this switch. Marathi grammar notes for every MPSC exam (sandhi, samas, prayog, mhani and more) are at /notes/mpsc-marathi, in Marathi only.`;
