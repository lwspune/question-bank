/**
 * After `next build`: do the content files ship with every route that reads them?
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2, steps 2 and 4; why: scripts/lib/notesContentFilesRoutes.ts.)
 *
 *   npx tsx scripts/notes/check-build.ts     # exit 1 on any problem
 *
 * Checks, against the build in .next, for the notes (generated/notes-content/) and the Visuals
 * gallery (generated/gallery-content/):
 *   1. the files on disk match their source (as `notes:content-files -- --check`);
 *   2. every route that reads them has a trace (.nft.json) that lists them all, which is what
 *      Vercel copies into the route's function. A route without them would throw on its first
 *      read in production.
 *   3. no route's trace lists the project's own sources by the dozen: the build traced the whole
 *      project into it (2026-11-30: a 575.72 MB function, the deploy failed at Vercel's 250 MB).
 * Runs in .github/workflows/deploy.yml before anything is uploaded. Reads only.
 */
import fs from "node:fs";
import path from "node:path";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { NOTES_CONTENT_DIR } from "@/lib/notes/contentFiles";
import { buildContentFiles, listContentFiles, readContentFileSync, verifyContentFiles, type ContentManifest } from "@/lib/notes/contentFilesBuild";
import { loadAllTranslations } from "@/lib/notes/translationSource";
import { buildGalleryContentFiles, GALLERY_CONTENT_DIR } from "@/lib/gallery/contentFilesBuild";
import { GALLERY_LOADERS } from "@/lib/gallery/galleryLoaders.generated";
import { isRouteEntryName } from "../lib/notesContentReach";
import { CHAPTER_SOURCE, GALLERY_SOURCE, projectSourceFilesInTrace, routesReading, traceFileOf, tracesWholeProject } from "../lib/notesContentFilesRoutes";

const REPO = path.resolve(__dirname, "../..");

const entries: string[] = [];
(function walk(rel: string) {
  for (const n of fs.readdirSync(path.join(REPO, rel))) {
    const r = `${rel}/${n}`;
    if (fs.statSync(path.join(REPO, r)).isDirectory()) walk(r);
    else if (isRouteEntryName(n)) entries.push(r);
  }
})("src/app");
const read = (rel: string) => {
  try {
    const p = path.join(REPO, rel);
    return fs.statSync(p).isFile() ? fs.readFileSync(p, "utf8") : null;
  } catch {
    return null;
  }
};

/** Problems for one set of files: do they match the source, and does every reading route ship them? */
function checkSet(label: string, folder: string, manifest: ContentManifest, present: string[], source: string): { problems: string[]; traced: number } {
  const problems: string[] = [];
  const dir = path.join(REPO, folder);
  for (const p of verifyContentFiles(manifest, (n) => readContentFileSync(dir, n), present)) problems.push(`${label} file ${p}`);
  let traced = 0;
  for (const entry of routesReading(entries, read, source)) {
    const trace = path.join(REPO, traceFileOf(entry));
    if (!fs.existsSync(trace)) {
      problems.push(`${entry}: no trace at ${traceFileOf(entry)} (was this a full \`next build\`?)`);
      continue;
    }
    const files = (JSON.parse(fs.readFileSync(trace, "utf8")).files ?? []) as string[];
    const listed = files.filter((f) => f.replace(/\\/g, "/").includes(`${folder}/`)).length;
    if (listed < manifest.count) problems.push(`${entry}: its trace lists ${listed} of ${manifest.count} ${label} files`);
    else traced++;
  }
  return { problems, traced };
}

/**
 * Routes whose trace lists the project's own TypeScript sources: the sign that the build traced
 * the WHOLE PROJECT into them. A dynamic `process.cwd()` path did that on 2026-11-30 and the
 * production deploy failed on a 575.72 MB function (Vercel allows 250). A normal route names a
 * few dozen at most (the export routes 23); whole-project tracing names thousands. Fails at
 * WHOLE_PROJECT_MIN_SOURCES and prints, as a notice, the files of any route past 20.
 */
function wholeProjectTraces(): string[] {
  const found: string[] = [];
  const root = path.join(REPO, ".next/server/app");
  if (!fs.existsSync(root)) return [`no .next/server/app (was this a full \`next build\`?)`];
  (function walk(dir: string) {
    for (const n of fs.readdirSync(dir)) {
      const p = path.join(dir, n);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (n.endsWith(".nft.json")) {
        const files = (JSON.parse(fs.readFileSync(p, "utf8")).files ?? []) as string[];
        const sources = projectSourceFilesInTrace(path.dirname(p), REPO, files);
        const name = path.relative(REPO, p).replace(/\\/g, "/");
        if (tracesWholeProject(sources.length)) found.push(`${name}: lists ${sources.length} project source files (whole-project tracing)`);
        else if (sources.length > 20) console.log(`::notice::${name} lists ${sources.length} project source files: ${sources.slice(0, 40).join(", ")}`);
      }
    }
  })(root);
  return found;
}

async function main() {
  const notesManifest = buildContentFiles([...NOTES_CHAPTERS, ...(await loadAllTranslations(NOTES_CHAPTERS))]).manifest;
  const notes = checkSet("notes content", NOTES_CONTENT_DIR, notesManifest, listContentFiles(path.join(REPO, NOTES_CONTENT_DIR)), CHAPTER_SOURCE);
  const galleryDir = path.join(REPO, GALLERY_CONTENT_DIR);
  const galleryManifest = (await buildGalleryContentFiles(GALLERY_LOADERS)).manifest;
  const galleryPresent = fs.existsSync(galleryDir) ? fs.readdirSync(galleryDir).filter((f) => f.endsWith(".json") && !f.startsWith("_")) : [];
  const gallery = checkSet("gallery content", GALLERY_CONTENT_DIR, galleryManifest, galleryPresent, GALLERY_SOURCE);

  const wholeProject = wholeProjectTraces();
  const problems = [...notes.problems, ...gallery.problems, ...wholeProject];
  if (problems.length) {
    console.error(`content files: ${problems.length} problem(s)`);
    for (const p of problems.slice(0, 40)) console.error(`  ${p}`);
    if (problems.length > 40) console.error(`  ... and ${problems.length - 40} more`);
    process.exit(1);
  }
  console.log(`notes content: ${notesManifest.count} files match the source; all ${notes.traced} routes that read them ship them.`);
  console.log(`gallery content: ${galleryManifest.count} files match the source; all ${gallery.traced} routes that read them ship them.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
