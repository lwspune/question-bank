/**
 * Write the content files the production site reads at request time (CLOUDFLARE_MOVE_SPEC.md
 * Phase 2), each set with its `_manifest.json`:
 *   generated/notes-content/    one JSON file per notes chapter (why: src/lib/notes/contentFiles.ts)
 *   generated/gallery-content/  one JSON file per Visuals gallery subject (src/lib/gallery/gallerySource.ts)
 *
 *   npm run notes:content-files              # (re)write both from the source
 *   npm run notes:content-files -- --check   # exit 1 if the files on disk do not match the source
 *
 * `npm run build` runs this before `next build`. Not committed (gitignored).
 */
import path from "node:path";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { NOTES_CONTENT_DIR } from "@/lib/notes/contentFiles";
import { loadAllTranslations } from "@/lib/notes/translationSource";
import { buildContentFiles, listContentFiles, readContentFileSync, verifyContentFiles, writeContentFiles } from "@/lib/notes/contentFilesBuild";
import { buildGalleryContentFiles, GALLERY_CONTENT_DIR, writeGalleryContentFiles } from "@/lib/gallery/contentFilesBuild";
import { GALLERY_LOADERS } from "@/lib/gallery/galleryLoaders.generated";
import { existsSync, readdirSync } from "node:fs";

const ROOT = path.resolve(__dirname, "../..");
const NOTES_DIR = path.join(ROOT, NOTES_CONTENT_DIR);
const GALLERY_DIR = path.join(ROOT, GALLERY_CONTENT_DIR);

async function main() {
  const started = Date.now();
  // Each chapter, then each chapter written in a second language (src/lib/notes/translationIndex.ts).
  const chapters = [...NOTES_CHAPTERS, ...(await loadAllTranslations(NOTES_CHAPTERS))];
  if (process.argv.includes("--check")) {
    const notes = buildContentFiles(chapters).manifest;
    const notesProblems = verifyContentFiles(notes, (n) => readContentFileSync(NOTES_DIR, n), listContentFiles(NOTES_DIR));
    const gallery = (await buildGalleryContentFiles(GALLERY_LOADERS)).manifest;
    const present = existsSync(GALLERY_DIR) ? readdirSync(GALLERY_DIR).filter((f) => f.endsWith(".json") && !f.startsWith("_")) : [];
    const galleryProblems = verifyContentFiles(gallery, (n) => readContentFileSync(GALLERY_DIR, n), present);
    const problems = [...notesProblems.map((p) => `notes ${p}`), ...galleryProblems.map((p) => `gallery ${p}`)];
    if (problems.length) {
      console.error(`content files: ${problems.length} problem(s); run \`npm run notes:content-files\`.`);
      for (const p of problems.slice(0, 20)) console.error(`  ${p}`);
      process.exit(1);
    }
    console.log(`content files match the source (${notes.count} notes chapters, ${gallery.count} gallery subjects, ${Date.now() - started} ms).`);
    return;
  }
  const notes = writeContentFiles(chapters, NOTES_DIR);
  console.log(`wrote ${notes.manifest.count} chapter files to ${NOTES_CONTENT_DIR} (${(notes.bytes / 1e6).toFixed(1)} MB)`);
  const gallery = await writeGalleryContentFiles(GALLERY_DIR, GALLERY_LOADERS);
  console.log(`wrote ${gallery.manifest.count} gallery subject files to ${GALLERY_CONTENT_DIR} (${(gallery.bytes / 1e6).toFixed(1)} MB, ${Date.now() - started} ms in all)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
