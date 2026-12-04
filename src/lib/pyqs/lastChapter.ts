/**
 * The PYQs chapter a student was last on, per exam, kept in THIS browser
 * (owner, 2026-12-04: on the device only, no database read). The PYQs tab
 * opens it (tabHref.ts); a chapter page writes it (RememberPyqChapter).
 *
 * Separate from qb_last_visit (lib/visits/lastVisit), which is ONE entry for
 * any page (notes, mocks, chapters) and drives Home's Continue card: the tab
 * needs the chapter of the exam it is opening, even after a notes visit.
 *
 * Read from storage, so anything there is untrusted: an entry survives only
 * if its address is a page of its own exam under /questions.
 *
 * Pure. Spec: tests/pyqs-core.test.ts.
 */

export const LAST_PYQ_CHAPTER_KEY = "qb_last_pyq_chapter";

/** Fired on window after a chapter page saves itself, so the header's PYQs tab follows at once. */
export const LAST_PYQ_CHAPTER_EVENT = "qb:last-pyq-chapter";

/** Exams remembered at most; the oldest goes first. */
export const MAX_REMEMBERED_EXAMS = 12;

export type LastChapter = { href: string; title: string; at: number };
export type LastChapters = Record<string, LastChapter>;

const SLUG = /^[a-z0-9-]{1,60}$/;

/** A same-site path under this exam's chapter pages, and nothing else. */
export function isOwnChapterHref(examSlug: string, href: string): boolean {
  return SLUG.test(examSlug) && href.startsWith(`/questions/${examSlug}/`) && !href.includes("//") && href.length <= 300;
}

export function parseLastChapters(raw: string | null): LastChapters {
  if (!raw) return {};
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return {};
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return {};
  const out: LastChapters = {};
  for (const [slug, v] of Object.entries(data as Record<string, unknown>)) {
    if (!v || typeof v !== "object") continue;
    const { href, title, at } = v as Record<string, unknown>;
    if (typeof href !== "string" || typeof title !== "string" || typeof at !== "number") continue;
    if (!isOwnChapterHref(slug, href)) continue;
    out[slug] = { href, title: title.slice(0, 200), at };
  }
  return out;
}

export function serializeLastChapters(map: LastChapters): string {
  return JSON.stringify(map);
}

/** This exam's chapter replaced; the oldest exam dropped past the limit. An address outside the exam's pages changes nothing. */
export function rememberLastChapter(
  map: LastChapters,
  entry: { examSlug: string; href: string; title: string },
  now: number
): LastChapters {
  if (!isOwnChapterHref(entry.examSlug, entry.href)) return map;
  const next: LastChapters = { ...map, [entry.examSlug]: { href: entry.href, title: entry.title.slice(0, 200), at: now } };
  const slugs = Object.keys(next).sort((a, b) => next[b].at - next[a].at);
  for (const slug of slugs.slice(MAX_REMEMBERED_EXAMS)) delete next[slug];
  return next;
}
