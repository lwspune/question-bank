/**
 * Where a notes chapter's content comes from.
 *
 * - A live production render: the chapter's row in `notes_chapters` (migration 0376,
 *   ARCHITECTURE_SPEC.md 1.4), written by `npm run notes:publish`, so a notes edit goes live
 *   without a deploy. Read fresh every time (the page cache is the cache): a copy kept in a warm
 *   server could be rendered into a page after a publish and kept there for a day. When the read
 *   fails or the chapter has no row, the page falls back to the deploy's own data file and the
 *   error is logged: those files ship with every deploy until step 1.8, so a database problem
 *   costs freshness, never a page.
 * - The build (`next build`): the data files only, so a build adds no load on the database.
 * - `NOTES_SOURCE=files`: the data files only. The switch back, on the server's settings.
 * - Everywhere else (`next dev`, tests, scripts): the `.ts` source itself, so an edit to a notes
 *   chapter shows at once without regenerating anything. `NOTES_SOURCE=files` or `=db` reads that
 *   source instead, to check the production paths locally.
 *
 * The data files are written by the build script from the `.ts` source (contentFiles.ts says why).
 * The `.ts` loaders are imported ONLY inside `if (process.env.NODE_ENV !== "production")`. Both of
 * Next's bundlers replace `process.env.NODE_ENV` with "production" in a production build and drop
 * the dead branch with its import(), so the production server carries no `.ts` notes content
 * (React's own entry file relies on the same thing). Keep that shape:
 * tests/notes-chapter-source.test.ts checks it, and scripts/notes/check-build.ts checks a build.
 *
 * A chapter in a second language (`lang`, 2026-12-30) follows the same order: its own table
 * (`notes_chapter_translations`, 0397), its own file (`<chapter>.mr.json`), its own `.ts` source.
 *
 * No `import "server-only"`: that marker resolves only inside Next's build, and the notes
 * generators (tsx scripts) reach this file through chapterIndex.ts. That browser code never
 * reaches it is checked instead by tests/notes-chapter-source.test.ts.
 */
import { isBuildPhase } from "@/lib/cache/buildPhase";
import { contentFileName, createChapterContentReader, NotesContentMissingError, parseChapterContent, type ChapterContent, type ReadText } from "./contentFiles";
import { readNotesTextFromDb } from "./contentDb";
import { readContentFile } from "./contentRead";
import type { NotesLang } from "./translation";

let fileReader = createChapterContentReader((name) => readContentFile("notes", name));
let dbReadText: ReadText = readNotesTextFromDb;
/** Reads in progress, so a page that asks for one chapter twice at once reads it once. Nothing is kept after. */
const dbInFlight = new Map<string, Promise<ChapterContent | null>>();

/** The chapter from the database, or null (logged) when it cannot be served from there. */
function fromDb(subjectRoute: string, chapterSlug: string, lang: NotesLang): Promise<ChapterContent | null> {
  const name = contentFileName(subjectRoute, chapterSlug, lang);
  const running = dbInFlight.get(name);
  if (running) return running;
  const p = (async () => {
    try {
      const text = await dbReadText(name);
      if (text === null) {
        console.error(`notes database ${name}: no row; serving the deploy's file (run notes:publish)`);
        return null;
      }
      return parseChapterContent(text, name);
    } catch (e) {
      console.error(`notes database ${name}: ${e instanceof Error ? e.message : String(e)}; serving the deploy's file`);
      return null;
    }
  })().finally(() => dbInFlight.delete(name));
  dbInFlight.set(name, p);
  return p;
}

/** One chapter's content. Throws NotesContentMissingError for a chapter with no content. */
export async function loadChapterContent(subjectRoute: string, chapterSlug: string, lang: NotesLang = "en"): Promise<ChapterContent> {
  const source = process.env.NOTES_SOURCE;
  if (process.env.NODE_ENV !== "production") {
    if (source !== "files" && source !== "db") {
      const { NOTES_CHAPTER_LOADERS } = await import("./chapterLoaders.generated");
      const load = NOTES_CHAPTER_LOADERS[`${subjectRoute}/${chapterSlug}`];
      if (!load) throw new NotesContentMissingError(contentFileName(subjectRoute, chapterSlug));
      if (lang === "en") return load();
      const { loadTranslatedChapter } = await import("./translationSource");
      const translated = await loadTranslatedChapter(subjectRoute, chapterSlug, lang, await load());
      if (!translated) throw new NotesContentMissingError(contentFileName(subjectRoute, chapterSlug, lang));
      return translated;
    }
  }
  if (source !== "files" && !isBuildPhase()) {
    const fromDatabase = await fromDb(subjectRoute, chapterSlug, lang);
    if (fromDatabase) return fromDatabase;
  }
  return fileReader.load(subjectRoute, chapterSlug, lang);
}

/** Tests only: forget the chapters read so far (they change the files and the folder). */
export function resetChapterSourceForTests(): void {
  fileReader = createChapterContentReader((name) => readContentFile("notes", name));
  dbInFlight.clear();
}

/** Tests only: read "the database" through `read` (null restores the real one). */
export function setNotesDbReadTextForTests(read: ReadText | null): void {
  dbReadText = read ?? readNotesTextFromDb;
}
