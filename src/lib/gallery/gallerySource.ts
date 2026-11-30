/**
 * Where a Visuals gallery subject's data comes from (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 4):
 * the subject's data file in production (generated/gallery-content/<subject>.json, written by the
 * build), its generated `.ts` module (src/lib/gallery/subjects/) everywhere else, so a regenerated
 * gallery shows at once in development. `NOTES_SOURCE=files` reads the data files locally.
 *
 * The same pattern as the notes (src/lib/notes/chapterSource.ts): the loaders are imported ONLY
 * inside `if (process.env.NODE_ENV !== "production")`, which a production build drops (proved on
 * a build in step 3), so the production server carries none of the 5.8 MB of gallery modules.
 * tests/gallery-source.test.ts pins that shape and that no browser component reaches this file.
 */
import path from "node:path";
import type { GalleryVisual } from "./gallery";
import { GALLERY_SUBJECTS } from "./galleryIndex.generated";
import { NotesContentMissingError } from "@/lib/notes/contentFiles";
import { readNotesContentFrom } from "@/lib/notes/contentFilesNode";

export type GallerySubjectData = { VISUALS: readonly GalleryVisual[]; THUMBS: Readonly<Record<string, string>> };

const KNOWN = new Set(GALLERY_SUBJECTS.map((s) => s.subjectRoute));
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
let cache = new Map<string, Promise<GallerySubjectData>>();

async function readFile(subjectRoute: string): Promise<GallerySubjectData> {
  const dir = process.env.GALLERY_CONTENT_DIR || path.join(process.cwd(), "generated/gallery-content");
  const name = `${subjectRoute}.json`;
  const text = await readNotesContentFrom(dir)(name);
  if (text === null) throw new NotesContentMissingError(`gallery/${name}`);
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch (e) {
    throw new Error(`gallery content ${name}: not valid JSON (${e instanceof Error ? e.message : String(e)})`);
  }
  const v = value as Partial<GallerySubjectData> | null;
  if (!v || !Array.isArray(v.VISUALS) || typeof v.THUMBS !== "object" || v.THUMBS === null) {
    throw new Error(`gallery content ${name}: not a gallery subject (expected { VISUALS: [...], THUMBS: {...} })`);
  }
  return v as GallerySubjectData;
}

/** A subject's visuals and tile pictures, or null when the gallery has no such subject. */
export async function loadGallerySubject(subjectRoute: string): Promise<GallerySubjectData | null> {
  if (!KNOWN.has(subjectRoute) || !SLUG.test(subjectRoute)) return null;
  if (process.env.NODE_ENV !== "production") {
    if (process.env.NOTES_SOURCE !== "files") {
      const { GALLERY_LOADERS } = await import("./galleryLoaders.generated");
      return GALLERY_LOADERS[subjectRoute]();
    }
  }
  const hit = cache.get(subjectRoute);
  if (hit) return hit;
  const p = readFile(subjectRoute);
  cache.set(subjectRoute, p);
  p.catch(() => {
    if (cache.get(subjectRoute) === p) cache.delete(subjectRoute);
  });
  return p;
}

/** Tests only: forget what has been read (they change the files and the folder). */
export function resetGallerySourceForTests(): void {
  cache = new Map();
}
