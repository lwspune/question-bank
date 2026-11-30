/**
 * One place where the site reads its content data files (CLOUDFLARE_MOVE_SPEC.md Phase 2,
 * step 5): src/lib/notes/contentRead.ts.
 *
 * On Vercel, in `next start` and in tests the files are on disk (generated/<set>-content/). On
 * Cloudflare a Worker has no disk: the same files ship as the Worker's static assets under
 * /_content/<set>/, read through the ASSETS binding, which OpenNext's Worker puts on
 * globalThis[Symbol.for("__cloudflare-context__")] for each request. `HOST_PLATFORM=cloudflare`
 * (a Worker setting in wrangler.jsonc) picks the Cloudflare way, as readCountry already does.
 */
import { describe, it, expect, afterEach } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { readContentFile, readFromAssets, type AssetsBinding } from "@/lib/notes/contentRead";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { writeContentFiles } from "@/lib/notes/contentFilesBuild";
import { loadChapterContent, resetChapterSourceForTests } from "@/lib/notes/chapterSource";
import { GALLERY_SUBJECTS } from "@/lib/gallery/galleryIndex.generated";
import { GALLERY_LOADERS } from "@/lib/gallery/galleryLoaders.generated";
import { writeGalleryContentFiles } from "@/lib/gallery/contentFilesBuild";
import { loadGallerySubject, resetGallerySourceForTests } from "@/lib/gallery/gallerySource";

const env = process.env as Record<string, string | undefined>;
const KEYS = ["NODE_ENV", "HOST_PLATFORM", "NOTES_CONTENT_DIR", "GALLERY_CONTENT_DIR", "NOTES_SOURCE"] as const;
const saved = Object.fromEntries(KEYS.map((k) => [k, env[k]]));
const CONTEXT = Symbol.for("__cloudflare-context__");
const g = globalThis as Record<symbol, unknown>;

afterEach(() => {
  for (const k of KEYS) {
    if (saved[k] === undefined) delete env[k];
    else env[k] = saved[k];
  }
  delete g[CONTEXT];
  resetChapterSourceForTests();
  resetGallerySourceForTests();
});

/** A stand-in for the ASSETS binding, serving files from a folder by their /_content/ path. */
function fakeAssets(files: Record<string, string>, calls: string[] = []): AssetsBinding {
  return {
    async fetch(input: Request | string) {
      const url = new URL(typeof input === "string" ? input : input.url);
      calls.push(url.pathname);
      if (url.pathname === "/boom") return new Response("no", { status: 500 });
      const body = files[url.pathname];
      return body === undefined ? new Response("Not found", { status: 404 }) : new Response(body, { status: 200 });
    },
  };
}

describe("readFromAssets", () => {
  it("reads /_content/<set>/<file> through the binding", async () => {
    const calls: string[] = [];
    const assets = fakeAssets({ "/_content/notes/nda-maths/statistics.json": "{\"a\":1}" }, calls);
    expect(await readFromAssets(assets, "notes", "nda-maths/statistics.json")).toBe("{\"a\":1}");
    expect(calls).toEqual(["/_content/notes/nda-maths/statistics.json"]);
  });

  it("returns null for a 404, so the reader reports the file as missing", async () => {
    expect(await readFromAssets(fakeAssets({}), "gallery", "nda-maths.json")).toBeNull();
  });

  it("throws on any other failure, naming the file", async () => {
    const assets: AssetsBinding = { fetch: async () => new Response("down", { status: 503 }) };
    await expect(readFromAssets(assets, "notes", "nda-maths/statistics.json")).rejects.toThrow(/nda-maths\/statistics\.json.*503/);
  });
});

describe("readContentFile", () => {
  it("refuses a name that is not a plain content file", async () => {
    for (const bad of ["../x.json", "a/../b.json", "/etc/passwd", "a/b/c.json", "NDA/x.json", "x.txt", "a b.json"]) {
      await expect(readContentFile("notes", bad), bad).rejects.toThrow(/not a content file name/);
    }
  });

  it("reads from disk off Cloudflare (the folder can be pointed elsewhere)", async () => {
    const dir = mkdtempSync(path.join(tmpdir(), "content-read-"));
    try {
      writeContentFiles(NOTES_CHAPTERS.slice(0, 1), dir);
      env.NOTES_CONTENT_DIR = dir;
      const c = NOTES_CHAPTERS[0];
      const text = await readContentFile("notes", `${c.subjectRoute}/${c.chapterSlug}.json`);
      expect(text && JSON.parse(text).chapter.chapterName).toBe(c.chapter.chapterName);
      expect(await readContentFile("notes", "nda-maths/no-such-chapter.json")).toBeNull();
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("on Cloudflare reads through the ASSETS binding of the current request", async () => {
    env.HOST_PLATFORM = "cloudflare";
    g[CONTEXT] = { env: { ASSETS: fakeAssets({ "/_content/gallery/nda-maths.json": "{}" }) } };
    expect(await readContentFile("gallery", "nda-maths.json")).toBe("{}");
    expect(await readContentFile("gallery", "cds-maths.json")).toBeNull();
  });

  it("on Cloudflare without a request context, says so instead of reading the disk", async () => {
    env.HOST_PLATFORM = "cloudflare";
    await expect(readContentFile("notes", "nda-maths/statistics.json")).rejects.toThrow(/ASSETS/);
  });
});

describe("the readers on Cloudflare, end to end", () => {
  it("a production notes chapter and a gallery subject come back exactly, from the binding", async () => {
    const notesDir = mkdtempSync(path.join(tmpdir(), "content-read-notes-"));
    const galleryDir = mkdtempSync(path.join(tmpdir(), "content-read-gallery-"));
    try {
      const c = NOTES_CHAPTERS[0];
      const notes = writeContentFiles([c], notesDir);
      const route = GALLERY_SUBJECTS[0].subjectRoute;
      await writeGalleryContentFiles(galleryDir, GALLERY_LOADERS, [route]);
      const { readFileSync } = await import("node:fs");
      const files: Record<string, string> = {};
      for (const name of Object.keys(notes.manifest.files)) files[`/_content/notes/${name}`] = readFileSync(path.join(notesDir, name), "utf8");
      files[`/_content/gallery/${route}.json`] = readFileSync(path.join(galleryDir, `${route}.json`), "utf8");

      env.NODE_ENV = "production";
      env.HOST_PLATFORM = "cloudflare";
      // Point the disk folders somewhere empty: a read that went to disk would come back missing.
      env.NOTES_CONTENT_DIR = path.join(notesDir, "nothing-here");
      env.GALLERY_CONTENT_DIR = path.join(galleryDir, "nothing-here");
      g[CONTEXT] = { env: { ASSETS: fakeAssets(files) } };

      const got = await loadChapterContent(c.subjectRoute, c.chapterSlug);
      expect(isDeepStrictEqual(got, { chapter: c.chapter, notes: c.notes })).toBe(true);
      const mod = await GALLERY_LOADERS[route]();
      expect(isDeepStrictEqual(await loadGallerySubject(route), { VISUALS: mod.VISUALS, THUMBS: mod.THUMBS })).toBe(true);
    } finally {
      rmSync(notesDir, { recursive: true, force: true });
      rmSync(galleryDir, { recursive: true, force: true });
    }
  });
});
