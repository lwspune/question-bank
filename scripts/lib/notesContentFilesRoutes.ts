/**
 * Which routes read the notes content FILES at request time, and so must ship them
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 2).
 *
 * In production a chapter's content is read from generated/notes-content/ on disk
 * (src/lib/notes/chapterSource.ts), and Vercel copies a file into a route's function only when
 * the build traces it there. Next cannot trace a path built at run time, so next.config.mjs gives
 * the folder to the routes in src/lib/notes/contentFileRoutes.json (`outputFileTracingIncludes`).
 * A route missed there would throw on its first notes read: tests/notes-content-files-routes.test.ts
 * checks every route that reaches chapterSource.ts is covered, and scripts/notes/check-build.ts
 * checks a real build's traces.
 */
import path from "node:path";
import { entriesReaching, type ReadFile } from "./importGraph";
import { DEV_ONLY_FILES } from "./notesContentReach";

export const CHAPTER_SOURCE = "src/lib/notes/chapterSource.ts";
/** The Visuals gallery's reader of generated/gallery-content/ (step 4, 2026-11-30). */
export const GALLERY_SOURCE = "src/lib/gallery/gallerySource.ts";

/** The route files whose value imports reach `source` (development-only files are leaves). */
export function routesReading(entries: readonly string[], read: ReadFile, source: string): string[] {
  const leafRead: ReadFile = (f) => (DEV_ONLY_FILES.has(f) ? (read(f) === null ? null : "") : read(f));
  return entriesReaching(entries, leafRead, (f) => f === source, { valueOnly: true });
}

/** The route files whose value imports reach chapterSource.ts. */
export function routesReadingContentFiles(entries: readonly string[], read: ReadFile): string[] {
  return routesReading(entries, read, CHAPTER_SOURCE);
}

/**
 * The path Next serves a route file at: src/app/notes/[x]/page.tsx -> /notes/[x],
 * src/app/api/a/route.ts -> /api/a, src/app/sitemap.ts -> /sitemap.xml; route groups dropped.
 */
export function routePathOf(entryFile: string): string {
  const m = entryFile.match(/^src\/app(\/.*)?\/([^/]+)$/);
  if (!m) throw new Error(`not a route file under src/app: ${entryFile}`);
  const segs = (m[1] ?? "").split("/").filter((s) => s && !/^\(.*\)$/.test(s));
  const dir = "/" + segs.join("/");
  if (/^sitemap\.(ts|tsx|js)$/.test(m[2])) return (dir === "/" ? "" : dir) + "/sitemap.xml";
  if (/^robots\.(ts|tsx|js)$/.test(m[2])) return "/robots.txt";
  return dir;
}

/** Does a glob cover a route path? Globs are exact paths or end in `/**` (the ones in use). */
export function globCovers(glob: string, routePath: string): boolean {
  if (glob.endsWith("/**")) {
    const base = glob.slice(0, -3);
    return routePath === base || routePath.startsWith(base + "/");
  }
  return glob === routePath;
}

/**
 * Where Next writes a route file's trace: src/app/notes/[x]/page.tsx ->
 * .next/server/app/notes/[x]/page.js.nft.json; src/app/sitemap.ts -> .next/server/app/sitemap.xml/route.js.nft.json.
 */
export function traceFileOf(entryFile: string): string {
  const m = entryFile.match(/^src\/app(\/.*)?\/([^/]+)\.(tsx?|jsx?)$/);
  if (!m) throw new Error(`not a route file under src/app: ${entryFile}`);
  const dir = m[1] ?? "";
  if (m[2] === "sitemap") return `.next/server/app${dir}/sitemap.xml/route.js.nft.json`;
  return `.next/server/app${dir}/${m[2]}.js.nft.json`;
}

/**
 * The trace's files that are the PROJECT's own TypeScript sources (`<repo>/src/**.ts(x)`),
 * resolved from the trace's folder, as repo-relative paths. A package's own `src/` (pdf-lib,
 * KaTeX) is not the project's (tests/project-sources-in-trace.test.ts).
 */
export function projectSourceFilesInTrace(traceDir: string, repo: string, files: readonly string[]): string[] {
  return files
    .map((f) => path.relative(repo, path.resolve(traceDir, f)).replace(/\\/g, "/"))
    .filter((rel) => rel.startsWith("src/") && /\.tsx?$/.test(rel));
}

export function projectSourcesInTrace(traceDir: string, repo: string, files: readonly string[]): number {
  return projectSourceFilesInTrace(traceDir, repo, files).length;
}

/**
 * A normal route lists a few dozen project sources at most (the export routes: 23, measured
 * 2026-11-30); a whole-project trace lists thousands. The first line, 20, stopped two deploys
 * on normal routes.
 */
export const WHOLE_PROJECT_MIN_SOURCES = 200;

export function tracesWholeProject(projectSources: number): boolean {
  return projectSources >= WHOLE_PROJECT_MIN_SOURCES;
}
