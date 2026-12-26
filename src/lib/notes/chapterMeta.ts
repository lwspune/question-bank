/**
 * A notes chapter's SUMMARY: its names and structure, without its teaching text (migration 0379,
 * ARCHITECTURE_SPEC.md 1.6).
 *
 * WHY: lists that need every chapter's names (V's concept search, V's chapter overview) were
 * generated files built from the registry, so renaming one concept rewrote a 2 MB file of code and
 * the push that carried it had to build. `npm run notes:publish` now stores this summary beside each
 * chapter in `notes_chapters.meta`, and those lists are rebuilt from it (src/lib/notes/chapterMetaSource.ts).
 *
 * Pure. `slugs` is a registry field (each chapter's `_data` exports it), not part of the content
 * file, which is why the summary carries it. tests/notes-chapter-meta.test.ts proves that the lists
 * rebuilt from summaries equal the generators' output for every chapter.
 */
import type { NotesConceptEntry } from "@/lib/chat/conceptSearch";
import type { NotesChapterRef } from "@/lib/chat/chapterOverview";

export type ChapterMetaSubtopic = readonly [subtopic: string, title: string, concepts: readonly (readonly [slug: string, name: string])[]];

export type ChapterMeta = {
  chapterName: string;
  /** Subtopic slugs in teaching order (the registry's `slugs`). */
  slugs: readonly string[];
  /** Each subtopic in the content's own order, with its title and its concept cards' slugs and names. */
  subtopics: readonly ChapterMetaSubtopic[];
};

/** The registry facts a list adds to a summary, in registry order (NOTES_NAV_INDEX holds them). */
export type ChapterOrderEntry = { examName: string; alsoExams?: readonly string[]; subjectRoute: string; chapterSlug: string };

export function buildChapterMeta(c: {
  slugs: readonly string[];
  chapter: { chapterName: string };
  notes: Record<string, { title: string; concepts: readonly { slug: string; name: string }[] }>;
}): ChapterMeta {
  return {
    chapterName: c.chapter.chapterName,
    slugs: [...c.slugs],
    subtopics: Object.entries(c.notes).map(([slug, n]) => [slug, n.title, n.concepts.map((k) => [k.slug, k.name] as const)] as const),
  };
}

/** JSON.stringify's own output, so the row is stored byte for byte and compared by hash. */
export function serializeChapterMeta(meta: ChapterMeta): string {
  return JSON.stringify({ chapterName: meta.chapterName, slugs: meta.slugs, subtopics: meta.subtopics });
}

const isStr = (v: unknown): v is string => typeof v === "string";

/** Parses one chapter's summary. Throws, naming the chapter, on anything that is not one. */
export function parseChapterMeta(text: string, key: string): ChapterMeta {
  let v: unknown;
  try {
    v = JSON.parse(text);
  } catch {
    throw new Error(`notes summary ${key}: not valid JSON`);
  }
  const m = v as Partial<ChapterMeta> | null;
  const ok =
    !!m &&
    isStr(m.chapterName) &&
    Array.isArray(m.slugs) &&
    m.slugs.every(isStr) &&
    Array.isArray(m.subtopics) &&
    m.subtopics.every(
      (s) => Array.isArray(s) && isStr(s[0]) && isStr(s[1]) && Array.isArray(s[2]) && s[2].every((k) => Array.isArray(k) && isStr(k[0]) && isStr(k[1]))
    );
  if (!ok) throw new Error(`notes summary ${key}: not a chapter summary (expected { chapterName, slugs, subtopics })`);
  return m as ChapterMeta;
}

/** Walks the chapters in registry order, first registration of a key only, skipping any with no summary yet. */
function* inOrder(order: readonly ChapterOrderEntry[], metas: ReadonlyMap<string, ChapterMeta>) {
  const seen = new Set<string>();
  for (const o of order) {
    const key = `${o.subjectRoute}/${o.chapterSlug}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const meta = metas.get(key);
    if (meta) yield { o, key, meta };
  }
}

/** V's concept list (explain_concept): what notesConceptIndex builds from the registry. */
export function conceptEntriesFromMeta(order: readonly ChapterOrderEntry[], metas: ReadonlyMap<string, ChapterMeta>): NotesConceptEntry[] {
  const out: NotesConceptEntry[] = [];
  for (const { o, key, meta } of inOrder(order, metas)) {
    for (const [subtopic, subtopicTitle, cards] of meta.subtopics) {
      for (const [concept, name] of cards) out.push({ key, subtopic, concept, name, subtopicTitle, examName: o.examName });
    }
  }
  return out;
}

/** V's chapter list (chapter_overview): what notesChapterIndex builds from the registry. */
export function chapterRefsFromMeta(order: readonly ChapterOrderEntry[], metas: ReadonlyMap<string, ChapterMeta>): NotesChapterRef[] {
  const out: NotesChapterRef[] = [];
  for (const { o, key, meta } of inOrder(order, metas)) {
    const also = o.alsoExams?.length ? { alsoExams: [...o.alsoExams] } : {};
    out.push({ key, examName: o.examName, ...also, chapterName: meta.chapterName, slugs: [...meta.slugs] });
  }
  return out;
}
