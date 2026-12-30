/**
 * Notes content as data files, read one chapter at a time (CLOUDFLARE_MOVE_SPEC.md Phase 2).
 *
 * WHY: the notes are 784 chapters, about 37 MB of text written as code. Imported, they sit in the
 * server program of every route that can show them. On Cloudflare the whole site is one Worker, so
 * they were 47 MB of its 117.6 MB, and a copy of the Worker may use 128 MB in all. Read from one
 * JSON file per chapter at request time instead, a page carries only the chapter it shows.
 *
 * The `.ts` files stay the source: authoring, notes:lint, scripts and local development read them,
 * and the build writes the files from them (src/lib/notes/contentFilesBuild.ts). They can never
 * differ: tests/notes-content-json.test.ts and tests/notes-content-files.test.ts check every one.
 *
 * This module is pure and has no file access, so the same reader can sit on the deploy's own
 * files under Node (src/lib/notes/contentFilesNode.ts) or on Cloudflare storage later.
 */
import type { ChapterNote, SubtopicNote } from "@/app/notes/_types";
import type { NotesLang } from "./translation";

/** Where the build writes the files, relative to the project folder. Not committed. */
export const NOTES_CONTENT_DIR = "generated/notes-content";

export type ChapterContent = { chapter: ChapterNote; notes: Record<string, SubtopicNote> };

/** Reads one file by its name under the content folder; null when it does not exist. */
export type ReadText = (fileName: string) => Promise<string | null>;

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** `<subjectRoute>/<chapterSlug>.json`, or `<chapterSlug>.mr.json` for the chapter in Marathi. */
const FILE = /^([a-z0-9]+(?:-[a-z0-9]+)*)\/([a-z0-9]+(?:-[a-z0-9]+)*)(?:\.(mr))?\.json$/;

/** A content file's chapter and language, or null when the name is not one. */
export function parseContentFileName(name: string): { subjectRoute: string; chapterSlug: string; lang: NotesLang } | null {
  const m = FILE.exec(name);
  return m ? { subjectRoute: m[1], chapterSlug: m[2], lang: (m[3] as NotesLang | undefined) ?? "en" } : null;
}

/** The chapter's file name. Throws on anything but a plain slug, so a key can never leave the folder. */
export function contentFileName(subjectRoute: string, chapterSlug: string, lang: NotesLang = "en"): string {
  for (const s of [subjectRoute, chapterSlug]) {
    if (!SLUG.test(s)) throw new Error(`"${s}" is not a notes slug (lower-case letters, digits and single hyphens)`);
  }
  return `${subjectRoute}/${chapterSlug}${lang === "en" ? "" : `.${lang}`}.json`;
}

export function serializeChapterContent(content: ChapterContent): string {
  return JSON.stringify({ chapter: content.chapter, notes: content.notes });
}

const isPlainObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** Parses one chapter's file. Throws, naming the file, on anything that is not a chapter. */
export function parseChapterContent(text: string, fileName: string): ChapterContent {
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch (e) {
    throw new Error(`notes content ${fileName}: not valid JSON (${e instanceof Error ? e.message : String(e)})`);
  }
  if (!isPlainObject(value) || !isPlainObject(value.chapter) || typeof value.chapter.chapterName !== "string" || !isPlainObject(value.notes)) {
    throw new Error(`notes content ${fileName}: not a chapter (expected { chapter: { chapterName, ... }, notes: { ... } })`);
  }
  return value as ChapterContent;
}

/** A registered chapter whose file is not there: a broken build, never a page that does not exist. */
export class NotesContentMissingError extends Error {
  constructor(fileName: string) {
    super(`notes content ${fileName}: the file is missing (the build writes one per chapter; run \`npm run notes:content-files\`)`);
    this.name = "NotesContentMissingError";
  }
}

/**
 * Loads chapters through `readText`, keeping the last `maxCached` in memory (a chapter is about
 * 40 KB of JSON). Two requests for the same chapter at once read it once. A missing file or a
 * failed read is not remembered, so the next request tries again.
 */
export function createChapterContentReader(readText: ReadText, opts: { maxCached?: number } = {}) {
  const maxCached = Math.max(1, opts.maxCached ?? 24);
  const cache = new Map<string, Promise<ChapterContent>>();

  function remember(name: string, p: Promise<ChapterContent>) {
    cache.delete(name);
    cache.set(name, p);
    while (cache.size > maxCached) cache.delete(cache.keys().next().value as string);
  }

  async function read(name: string): Promise<ChapterContent> {
    const text = await readText(name);
    if (text === null) throw new NotesContentMissingError(name);
    return parseChapterContent(text, name);
  }

  return {
    load(subjectRoute: string, chapterSlug: string, lang: NotesLang = "en"): Promise<ChapterContent> {
      const name = contentFileName(subjectRoute, chapterSlug, lang);
      const hit = cache.get(name);
      if (hit) {
        remember(name, hit); // now the most recently used
        return hit;
      }
      const p = read(name);
      remember(name, p);
      p.catch(() => {
        if (cache.get(name) === p) cache.delete(name);
      });
      return p;
    },
  };
}
