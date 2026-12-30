/**
 * The one place the site reads its content data files at request time (CLOUDFLARE_MOVE_SPEC.md
 * Phase 2, step 5). Both readers use it: notes chapters (src/lib/notes/chapterSource.ts) and
 * Visuals gallery subjects (src/lib/gallery/gallerySource.ts).
 *
 * - Vercel, `next start`, builds and tests: the files are on disk under generated/<set>-content/,
 *   written by `npm run notes:content-files` (`NOTES_CONTENT_DIR` / `GALLERY_CONTENT_DIR` point
 *   elsewhere for tests).
 * - Cloudflare (`HOST_PLATFORM=cloudflare`, a Worker setting in wrangler.jsonc; readCountry uses
 *   the same switch): a Worker has no disk, so the same files ship as the Worker's static assets
 *   under /_content/<set>/ and are read through the ASSETS binding. OpenNext's Worker puts each
 *   request's bindings on globalThis[Symbol.for("__cloudflare-context__")] (what its own
 *   getCloudflareContext reads), so the site does not import the adapter for this. The static
 *   assets belong to the same deploy as the code, so the two can never disagree. /_content/* is
 *   routed to the Worker first (wrangler.jsonc `run_worker_first`), so the public cannot fetch it.
 */
import path from "node:path";
import { readNotesContentFrom } from "./contentFilesNode";

export type ContentSet = "notes" | "gallery";

const OVERRIDE: Record<ContentSet, string> = { notes: "NOTES_CONTENT_DIR", gallery: "GALLERY_CONTENT_DIR" };

/** "<slug>.json" or "<slug>/<slug>.json" (a chapter in Marathi: "<slug>.mr.json"), nothing that could leave the folder. */
const CONTENT_FILE = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?(?:\.mr)?\.json$/;

/** What the Workers static-assets binding offers (`env.ASSETS`). */
export type AssetsBinding = { fetch(input: Request | string): Promise<Response> };

/** Reads /_content/<set>/<file> through the binding: the text, null for a 404, a thrown error otherwise. */
export async function readFromAssets(assets: AssetsBinding, set: ContentSet, fileName: string): Promise<string | null> {
  const res = await assets.fetch(new Request(`https://assets.local/_content/${set}/${fileName}`));
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`content ${set}/${fileName}: the static assets answered ${res.status}`);
  return res.text();
}

/** The current request's ASSETS binding on Cloudflare, or null outside a Worker request. */
function cloudflareAssets(): AssetsBinding | null {
  const context = (globalThis as Record<symbol, unknown>)[Symbol.for("__cloudflare-context__")] as { env?: { ASSETS?: AssetsBinding } } | undefined;
  return context?.env?.ASSETS ?? null;
}

/** One content file's text, or null when it does not exist. Throws on a name that is not a content file. */
export async function readContentFile(set: ContentSet, fileName: string): Promise<string | null> {
  if (!CONTENT_FILE.test(fileName)) throw new Error(`"${fileName}" is not a content file name`);
  if (process.env.HOST_PLATFORM === "cloudflare") {
    const assets = cloudflareAssets();
    if (!assets) throw new Error(`content ${set}/${fileName}: no ASSETS binding (not inside a Cloudflare Worker request)`);
    return readFromAssets(assets, set, fileName);
  }
  return readNotesContentFrom(diskFolder(set))(fileName);
}

/**
 * The folder on disk. Each path is written out in full, with Turbopack's opt-out comment: a path
 * the build cannot follow (`path.join(process.cwd(), FOLDER[set])`, until 2026-11-30) makes it
 * trace the WHOLE PROJECT into every route that reads content, and the production deploy failed
 * on a 575.72 MB function (limit 250). The files ship through next.config.mjs
 * `outputFileTracingIncludes` instead; scripts/notes/check-build.ts checks both on a real build,
 * tests/no-whole-project-trace.test.ts checks the source.
 */
function diskFolder(set: ContentSet): string {
  const override = process.env[OVERRIDE[set]];
  if (override) return override;
  return set === "notes"
    ? path.join(/*turbopackIgnore: true*/ process.cwd(), "generated", "notes-content")
    : path.join(/*turbopackIgnore: true*/ process.cwd(), "generated", "gallery-content");
}
