/**
 * The shared /notes routes: ONE route set serves every subject (ARCHITECTURE_SPEC.md 1.7).
 *
 * WHY. On 2026-11-05 the 522 chapter page files and 522 subtopic page files were
 * byte-identical apart from the chapter slug (TECH_DEBT_SPEC.md 2.1-2.2), so they became one
 * route pair per subject. By 2026-12-25 that was 201 subjects x 3 files, again identical apart
 * from the subject name, so the subject comes from the URL too: /notes/[slug] (an exam hub or a
 * subject page), /notes/[slug]/[chapterSlug], /notes/[slug]/[chapterSlug]/[subtopicSlug].
 * A new subject needs no route files; registering its chapters publishes it.
 *
 * Params come from the generated chapter index and a page loads only its own chapter's
 * `_data` (loadNotesChapter): importing lib/notes/chapters.ts here would pull every chapter
 * into every notes route. Guard: tests/notes-routes-lean-graph.test.ts.
 *
 * generateStaticParams follows the formula route's pattern: Next calls a child once per parent
 * value; without one it returns every page whole, so a change in how Next calls it still
 * pre-builds rather than building nothing.
 *
 * Route segment config (`revalidate`, `dynamicParams`) stays a literal in each page file: Next
 * reads it statically, so it cannot be re-exported from here.
 */
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { loadNotesChapter, notesChapterMetasForSubject, notesSubjectRoutes } from "@/lib/notes/chapterIndex";
import type { NotesAltLang } from "@/lib/notes/translation";
import { NOTES_TRANSLATIONS } from "@/lib/notes/translationIndex";
import { notesPrerenderParams } from "@/lib/notes/prerender";
import NotesChapterLanding, { buildChapterMetadata } from "./NotesChapterLanding";
import NotesSubtopicPage, { buildSubtopicMetadata } from "./NotesSubtopicPage";

type ChapterParams = { slug: string; chapterSlug: string };
type SubtopicParams = ChapterParams & { subtopicSlug: string };

/** Every subject's chapters, or one subject's when Next passes its parent value. */
function chapterParams(slug: string | undefined): ChapterParams[] {
  const subjects = slug ? [slug] : notesSubjectRoutes();
  return subjects.flatMap((s) => notesChapterMetasForSubject(s).map((c) => ({ slug: s, chapterSlug: c.chapterSlug })));
}

export const notesChapterRoute = {
  generateStaticParams({ params }: { params: { slug?: string } }): Partial<ChapterParams>[] {
    const slug = params?.slug;
    return chapterParams(slug).map((p) => (slug ? { chapterSlug: p.chapterSlug } : p));
  },
  async generateMetadata({ params: paramsPromise }: { params: Promise<ChapterParams> }): Promise<Metadata> {
    const params = await paramsPromise;
    const chapter = await loadNotesChapter(params.slug, params.chapterSlug);
    return chapter ? buildChapterMetadata(chapter) : {};
  },
  async Page({ params: paramsPromise }: { params: Promise<ChapterParams> }) {
    const params = await paramsPromise;
    const chapter = await loadNotesChapter(params.slug, params.chapterSlug);
    if (!chapter) notFound();
    return <NotesChapterLanding chapter={chapter} />;
  },
};

export const notesSubtopicRoute = {
  /** One subtopic per chapter locally; on a hosted build that one plus the pages people read (lib/notes/prerender.ts). */
  generateStaticParams({ params }: { params: { slug?: string; chapterSlug?: string } }): Partial<SubtopicParams>[] {
    const slug = params?.slug;
    const chapterSlug = params?.chapterSlug;
    const chapters = chapterParams(slug).filter((c) => !chapterSlug || c.chapterSlug === chapterSlug);
    return chapters.flatMap((c) => {
      const slugs = notesChapterMetasForSubject(c.slug).find((m) => m.chapterSlug === c.chapterSlug)?.slugs ?? [];
      return notesPrerenderParams(`${c.slug}/${c.chapterSlug}`, slugs).map((p) =>
        chapterSlug ? { ...p } : slug ? { chapterSlug: c.chapterSlug, ...p } : { ...c, ...p }
      );
    });
  },
  async generateMetadata({ params: paramsPromise }: { params: Promise<SubtopicParams> }): Promise<Metadata> {
    const params = await paramsPromise;
    const chapter = await loadNotesChapter(params.slug, params.chapterSlug);
    return chapter ? buildSubtopicMetadata(chapter, params.subtopicSlug) : {};
  },
  async Page({ params: paramsPromise }: { params: Promise<SubtopicParams> }) {
    const params = await paramsPromise;
    const chapter = await loadNotesChapter(params.slug, params.chapterSlug);
    if (!chapter) notFound();
    return <NotesSubtopicPage chapter={chapter} subtopicSlug={params.subtopicSlug} />;
  },
};

/**
 * The same two pages in a second language, at `<address>/<lang>` (2026-12-30). Only the chapters
 * in translationIndex.ts have them. Next hands a child route its parent values; every value is
 * returned whole when it does not, as above.
 */
export function notesTranslatedChapterRoute(lang: NotesAltLang) {
  return {
    generateStaticParams({ params }: { params: { slug?: string; chapterSlug?: string } }): ChapterParams[] {
      return NOTES_TRANSLATIONS.filter(
        (t) =>
          t.lang === lang &&
          (!params?.slug || t.subjectRoute === params.slug) &&
          (!params?.chapterSlug || t.chapterSlug === params.chapterSlug)
      ).map((t) => ({ slug: t.subjectRoute, chapterSlug: t.chapterSlug }));
    },
    async generateMetadata({ params: paramsPromise }: { params: Promise<ChapterParams> }): Promise<Metadata> {
      const params = await paramsPromise;
      const chapter = await loadNotesChapter(params.slug, params.chapterSlug, lang);
      return chapter ? buildChapterMetadata(chapter, lang) : {};
    },
    async Page({ params: paramsPromise }: { params: Promise<ChapterParams> }) {
      const params = await paramsPromise;
      const chapter = await loadNotesChapter(params.slug, params.chapterSlug, lang);
      if (!chapter) notFound();
      return <NotesChapterLanding chapter={chapter} lang={lang} />;
    },
  };
}

export function notesTranslatedSubtopicRoute(lang: NotesAltLang) {
  return {
    generateStaticParams({ params }: { params: { slug?: string; chapterSlug?: string; subtopicSlug?: string } }): SubtopicParams[] {
      return notesTranslatedChapterRoute(lang)
        .generateStaticParams({ params })
        .flatMap((c) => {
          const slugs = notesChapterMetasForSubject(c.slug).find((m) => m.chapterSlug === c.chapterSlug)?.slugs ?? [];
          return notesPrerenderParams(`${c.slug}/${c.chapterSlug}`, slugs).map((p) => ({ ...c, ...p }));
        })
        .filter((p) => !params?.subtopicSlug || p.subtopicSlug === params.subtopicSlug);
    },
    async generateMetadata({ params: paramsPromise }: { params: Promise<SubtopicParams> }): Promise<Metadata> {
      const params = await paramsPromise;
      const chapter = await loadNotesChapter(params.slug, params.chapterSlug, lang);
      return chapter ? buildSubtopicMetadata(chapter, params.subtopicSlug, lang) : {};
    },
    async Page({ params: paramsPromise }: { params: Promise<SubtopicParams> }) {
      const params = await paramsPromise;
      const chapter = await loadNotesChapter(params.slug, params.chapterSlug, lang);
      if (!chapter) notFound();
      return <NotesSubtopicPage chapter={chapter} subtopicSlug={params.subtopicSlug} lang={lang} />;
    },
  };
}
