/**
 * Content files on disk, for Node (Vercel, `next start`, the build and tests). Why the files
 * exist: src/lib/notes/contentFiles.ts; where the site picks disk or Cloudflare's static assets:
 * src/lib/notes/contentRead.ts. On Vercel they reach the functions through
 * `outputFileTracingIncludes` in next.config.mjs, the same way the PDF fonts do. Server code only,
 * but without `import "server-only"` (scripts reach it too: see chapterSource.ts).
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ReadText } from "./contentFiles";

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
