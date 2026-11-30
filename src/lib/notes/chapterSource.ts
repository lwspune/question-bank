/**
 * Where a notes chapter's content comes from (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 2).
 *
 * - Production (`next build`, `next start`, Vercel, later Cloudflare): the chapter's data file,
 *   written by the build script from the `.ts` source (src/lib/notes/contentFiles.ts says why).
 * - Everywhere else (`next dev`, tests, scripts): the `.ts` source itself, so an edit to a notes
 *   chapter shows at once without regenerating anything. `NOTES_SOURCE=files` reads the data
 *   files instead, to check the production path locally.
 *
 * The `.ts` loaders are imported ONLY inside `if (process.env.NODE_ENV !== "production")`. Both of
 * Next's bundlers replace `process.env.NODE_ENV` with "production" in a production build and drop
 * the dead branch with its import(), so the production server carries no `.ts` notes content
 * (React's own entry file relies on the same thing). Keep that shape:
 * tests/notes-chapter-source.test.ts checks it, and scripts/notes/check-build.ts checks a build.
 *
 * No `import "server-only"`: that marker resolves only inside Next's build, and the notes
 * generators (tsx scripts) reach this file through chapterIndex.ts. That browser code never
 * reaches it is checked instead by tests/notes-chapter-source.test.ts.
 */
import { contentFileName, createChapterContentReader, NotesContentMissingError, type ChapterContent } from "./contentFiles";
import { readContentFile } from "./contentRead";

let fileReader = createChapterContentReader((name) => readContentFile("notes", name));

/** One chapter's content. Throws NotesContentMissingError for a chapter with no content. */
export async function loadChapterContent(subjectRoute: string, chapterSlug: string): Promise<ChapterContent> {
  if (process.env.NODE_ENV !== "production") {
    if (process.env.NOTES_SOURCE !== "files") {
      const { NOTES_CHAPTER_LOADERS } = await import("./chapterLoaders.generated");
      const load = NOTES_CHAPTER_LOADERS[`${subjectRoute}/${chapterSlug}`];
      if (!load) throw new NotesContentMissingError(contentFileName(subjectRoute, chapterSlug));
      return load();
    }
  }
  return fileReader.load(subjectRoute, chapterSlug);
}

/** Tests only: forget the chapters read so far (they change the files and the folder). */
export function resetChapterSourceForTests(): void {
  fileReader = createChapterContentReader((name) => readContentFile("notes", name));
}
