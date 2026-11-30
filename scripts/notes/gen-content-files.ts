/**
 * Write the notes content files: one JSON file per chapter under generated/notes-content/, plus
 * `_manifest.json` (CLOUDFLARE_MOVE_SPEC.md Phase 2; why: src/lib/notes/contentFiles.ts).
 *
 *   npm run notes:content-files              # (re)write them from src/lib/notes/chapters.ts
 *   npm run notes:content-files -- --check   # exit 1 if the files on disk do not match the source
 *
 * Not committed (gitignored): the build writes them fresh each time.
 */
import path from "node:path";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { NOTES_CONTENT_DIR } from "@/lib/notes/contentFiles";
import { buildContentFiles, listContentFiles, readContentFileSync, verifyContentFiles, writeContentFiles } from "@/lib/notes/contentFilesBuild";

const DIR = path.resolve(__dirname, "../..", NOTES_CONTENT_DIR);
const started = Date.now();

if (process.argv.includes("--check")) {
  const { manifest } = buildContentFiles(NOTES_CHAPTERS);
  const problems = verifyContentFiles(manifest, (n) => readContentFileSync(DIR, n), listContentFiles(DIR));
  if (problems.length) {
    console.error(`${NOTES_CONTENT_DIR}: ${problems.length} problem(s); run \`npm run notes:content-files\`.`);
    for (const p of problems.slice(0, 20)) console.error(`  ${p}`);
    process.exit(1);
  }
  console.log(`${NOTES_CONTENT_DIR} matches the source (${manifest.count} chapters, ${Date.now() - started} ms).`);
} else {
  const { manifest, bytes } = writeContentFiles(NOTES_CHAPTERS, DIR);
  console.log(`wrote ${manifest.count} chapter files to ${NOTES_CONTENT_DIR} (${(bytes / 1e6).toFixed(1)} MB, ${Date.now() - started} ms)`);
}
