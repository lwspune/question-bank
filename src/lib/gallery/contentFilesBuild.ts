/**
 * Writes the Visuals gallery's data files and checks them (CLOUDFLARE_MOVE_SPEC.md Phase 2,
 * step 4): one JSON file per subject under generated/gallery-content/, holding the subject's
 * VISUALS and THUMBS exactly as its generated module exports them, plus `_manifest.json`.
 * Build and test side only (scripts/notes/gen-content-files.ts, scripts/notes/check-build.ts,
 * the tests); the site reads the files through src/lib/gallery/gallerySource.ts. The generated
 * loader map (GALLERY_LOADERS) is passed IN by the caller: the one file in src that imports it is
 * gallerySource.ts, inside its development-only branch (tests/gallery-source.test.ts).
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { GALLERY_SUBJECTS } from "./galleryIndex.generated";
import { manifestOf, MANIFEST_NAME, type ContentManifest } from "@/lib/notes/contentFilesBuild";

/** Where the build writes the files, relative to the project folder. Not committed. */
export const GALLERY_CONTENT_DIR = "generated/gallery-content";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** `<subjectRoute>.json`. Throws on anything but a plain slug, so a name can never leave the folder. */
export function galleryContentFileName(subjectRoute: string): string {
  if (!SLUG.test(subjectRoute)) throw new Error(`"${subjectRoute}" is not a gallery subject slug`);
  return `${subjectRoute}.json`;
}

/** The generated loader map, one loader per subject. */
export type GalleryLoaders = Record<string, () => Promise<{ VISUALS: unknown; THUMBS: unknown }>>;

/** Every subject's file text (or just `routes`), by file name, and the manifest. */
export async function buildGalleryContentFiles(loaders: GalleryLoaders, routes?: readonly string[]): Promise<{ files: Map<string, string>; manifest: ContentManifest }> {
  const files = new Map<string, string>();
  for (const s of GALLERY_SUBJECTS) {
    if (routes && !routes.includes(s.subjectRoute)) continue;
    const { VISUALS, THUMBS } = await loaders[s.subjectRoute]();
    files.set(galleryContentFileName(s.subjectRoute), JSON.stringify({ VISUALS, THUMBS }));
  }
  return { files, manifest: manifestOf(files, "Written by `npm run notes:content-files` from src/lib/gallery/subjects/. Do not edit. Why: src/lib/gallery/gallerySource.ts.") };
}

/** Replaces `dir` with a fresh set of files and their manifest. */
export async function writeGalleryContentFiles(dir: string, loaders: GalleryLoaders, routes?: readonly string[]): Promise<{ manifest: ContentManifest; bytes: number }> {
  const { files, manifest } = await buildGalleryContentFiles(loaders, routes);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  let bytes = 0;
  for (const [name, text] of files) {
    writeFileSync(path.join(dir, name), text);
    bytes += Buffer.byteLength(text);
  }
  writeFileSync(path.join(dir, MANIFEST_NAME), JSON.stringify(manifest, null, 2) + "\n");
  return { manifest, bytes };
}
