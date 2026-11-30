/**
 * The notes content files on disk, for Node (Vercel, `next start`, the build and tests). Why the
 * files exist: src/lib/notes/contentFiles.ts. On Vercel they reach the functions through
 * `outputFileTracingIncludes` in next.config.mjs, the same way the PDF fonts do. Server code
 * only, but without `import "server-only"` (scripts reach it too: see chapterSource.ts).
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { NOTES_CONTENT_DIR, type ReadText } from "./contentFiles";

/** Reads files from `dir`; a file that does not exist reads as null, any other failure throws. */
export function readNotesContentFrom(dir: string): ReadText {
  return async (fileName) => {
    try {
      return await readFile(path.join(dir, fileName), "utf8");
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw e;
    }
  };
}

/**
 * The deploy's own files, under the project folder. `NOTES_CONTENT_DIR` points elsewhere (tests
 * write a few chapters to a temporary folder); it is read on each call, so a test can set it.
 */
export const readNotesContent: ReadText = (fileName) =>
  readNotesContentFrom(process.env.NOTES_CONTENT_DIR || path.join(process.cwd(), NOTES_CONTENT_DIR))(fileName);
