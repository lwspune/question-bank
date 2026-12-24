/**
 * The pages a notes publish must refresh (ARCHITECTURE_SPEC.md 1.4). Each renders a chapter's
 * content and is cached twice: in Next's page cache (refreshed by revalidatePath, through
 * /api/notes/revalidate) and in CloudFront for up to a day (refreshed by an invalidation).
 *
 * Pages that render a chapter: /notes/<subject>/<chapter> and its subtopic pages (one layout
 * revalidation covers both), /notes/print/<subject>/<chapter>, and the chapter's formula page.
 * The question pages also read a chapter (their trap lines) but keep their own daily
 * revalidation; V reads it per request. /api/notes/subtopic (the "Teach me" panel on a question
 * card) reads it per request too, but CloudFront keeps its answer for a day, so CloudFront is
 * told to drop it as well.
 */
import { formulaChapterHref, formulaPageForNotesChapter } from "@/lib/formula/chapterPages";
import type { ChapterKey } from "./publishPlan";

/** Past this many chapters, CloudFront gets whole sections instead (each path is billed past 1,000 a month). */
export const CLOUDFRONT_CHAPTER_LIMIT = 100;

/**
 * The "Teach me" panel's notes, /api/notes/subtopic?route=&chapter=&subtopic=. The chapter is in the
 * query, which an invalidation path cannot pick out, so one wildcard drops every chapter's answers.
 */
export const TEACH_PANEL_PATH = "/api/notes/subtopic*";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function checked(k: ChapterKey): ChapterKey {
  for (const s of [k.subjectRoute, k.chapterSlug]) if (!SLUG.test(s)) throw new Error(`"${s}" is not a notes slug`);
  return k;
}

function formulaHref(k: ChapterKey): string | null {
  const page = formulaPageForNotesChapter(k.subjectRoute, k.chapterSlug);
  return page ? formulaChapterHref(page) : null;
}

export type RevalidateTarget = { path: string; type: "layout" | "page" };

export function notesRevalidateTargets(chapters: readonly ChapterKey[]): RevalidateTarget[] {
  const out = new Map<string, RevalidateTarget>();
  for (const k of chapters.map(checked)) {
    const add = (t: RevalidateTarget) => out.set(t.path, t);
    add({ path: `/notes/${k.subjectRoute}/${k.chapterSlug}`, type: "layout" });
    add({ path: `/notes/print/${k.subjectRoute}/${k.chapterSlug}`, type: "page" });
    const f = formulaHref(k);
    if (f) add({ path: f, type: "page" });
  }
  return [...out.values()];
}

export function notesCloudFrontPaths(chapters: readonly ChapterKey[]): string[] {
  if (chapters.length === 0) return [];
  if (chapters.length > CLOUDFRONT_CHAPTER_LIMIT) return ["/notes/*", "/formula/*", TEACH_PANEL_PATH];
  const out = new Set<string>();
  for (const k of chapters.map(checked)) {
    out.add(`/notes/${k.subjectRoute}/${k.chapterSlug}`);
    out.add(`/notes/${k.subjectRoute}/${k.chapterSlug}/*`);
    out.add(`/notes/print/${k.subjectRoute}/${k.chapterSlug}`);
    const f = formulaHref(k);
    if (f) out.add(f);
  }
  out.add(TEACH_PANEL_PATH);
  return [...out];
}
