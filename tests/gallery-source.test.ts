/**
 * Where a Visuals gallery subject's data comes from (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 4):
 * the production build reads the subject's data file (generated/gallery-content/, written by the
 * build), development, tests and scripts read the generated `.ts` module. The same pattern and
 * reasons as the notes: src/lib/notes/chapterSource.ts. src/lib/gallery/gallerySource.ts.
 */
import { describe, it, expect, afterEach } from "vitest";
import fs, { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { GALLERY_SUBJECTS } from "@/lib/gallery/galleryIndex.generated";
import { GALLERY_LOADERS } from "@/lib/gallery/galleryLoaders.generated";
import { loadGallerySubject, resetGallerySourceForTests } from "@/lib/gallery/gallerySource";
import { galleryContentFileName, writeGalleryContentFiles } from "@/lib/gallery/contentFilesBuild";
import { NotesContentMissingError } from "@/lib/notes/contentFiles";
import { entriesReaching } from "../scripts/lib/importGraph";

const env = process.env as Record<string, string | undefined>;
const KEYS = ["NODE_ENV", "NOTES_SOURCE", "GALLERY_CONTENT_DIR"] as const;
const saved = Object.fromEntries(KEYS.map((k) => [k, env[k]]));
afterEach(() => {
  for (const k of KEYS) {
    if (saved[k] === undefined) delete env[k];
    else env[k] = saved[k];
  }
  resetGallerySourceForTests();
});

describe("galleryContentFileName", () => {
  it("names one file per subject and refuses anything but a slug", () => {
    expect(galleryContentFileName("nda-maths")).toBe("nda-maths.json");
    for (const bad of ["../x", "a/b", "NDA", "", "a b"]) expect(() => galleryContentFileName(bad), bad).toThrow(/slug/);
  });
});

describe("every gallery subject as a data file", () => {
  it(
    "reads back from JSON exactly as its generated module exports it",
    async () => {
      expect(GALLERY_SUBJECTS.length).toBeGreaterThan(10);
      const differing: string[] = [];
      for (const s of GALLERY_SUBJECTS) {
        const { VISUALS, THUMBS } = await GALLERY_LOADERS[s.subjectRoute]();
        const content = { VISUALS, THUMBS };
        if (!isDeepStrictEqual(JSON.parse(JSON.stringify(content)), content)) differing.push(s.subjectRoute);
      }
      expect(differing).toEqual([]);
    },
    60_000,
  );
});

describe("loadGallerySubject", () => {
  const first = () => GALLERY_SUBJECTS[0].subjectRoute;

  it("outside production returns the generated module's own objects", async () => {
    const route = first();
    const mod = await GALLERY_LOADERS[route]();
    const got = await loadGallerySubject(route);
    expect(got?.VISUALS).toBe(mod.VISUALS);
    expect(got?.THUMBS).toBe(mod.THUMBS);
  });

  it("returns null for a subject the gallery does not have", async () => {
    expect(await loadGallerySubject("no-such-subject")).toBeNull();
    env.NODE_ENV = "production";
    expect(await loadGallerySubject("no-such-subject")).toBeNull();
  });

  it("in production reads the data files, and throws when a subject's file is missing", async () => {
    const dir = mkdtempSync(path.join(tmpdir(), "gallery-source-"));
    try {
      const routes = GALLERY_SUBJECTS.slice(0, 2).map((s) => s.subjectRoute);
      await writeGalleryContentFiles(dir, GALLERY_LOADERS, routes.slice(0, 1));
      env.NODE_ENV = "production";
      env.GALLERY_CONTENT_DIR = dir;
      const mod = await GALLERY_LOADERS[routes[0]]();
      const got = await loadGallerySubject(routes[0]);
      expect(got?.VISUALS).not.toBe(mod.VISUALS);
      expect(isDeepStrictEqual(got, { VISUALS: mod.VISUALS, THUMBS: mod.THUMBS })).toBe(true);
      await expect(loadGallerySubject(routes[1])).rejects.toBeInstanceOf(NotesContentMissingError);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("reads the data files outside production when NOTES_SOURCE=files", async () => {
    const dir = mkdtempSync(path.join(tmpdir(), "gallery-source-"));
    try {
      const route = first();
      await writeGalleryContentFiles(dir, GALLERY_LOADERS, [route]);
      env.NOTES_SOURCE = "files";
      env.GALLERY_CONTENT_DIR = dir;
      const mod = await GALLERY_LOADERS[route]();
      const got = await loadGallerySubject(route);
      expect(got?.VISUALS).not.toBe(mod.VISUALS);
      expect(isDeepStrictEqual(got?.VISUALS, mod.VISUALS)).toBe(true);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

const REPO = path.resolve(__dirname, "..");
const SOURCE = "src/lib/gallery/gallerySource.ts";

describe("the production build cannot reach the generated gallery modules", () => {
  const text = fs.readFileSync(path.join(REPO, SOURCE), "utf8");

  it("imports the loaders only with import(), inside `if (process.env.NODE_ENV !== \"production\")`", () => {
    const imports = [...text.matchAll(/import\(\s*["']\.\/galleryLoaders\.generated["']\s*\)/g)];
    expect(imports.length).toBe(1);
    expect(text).not.toMatch(/^\s*import[^(]*["']\.\/galleryLoaders\.generated["']/m);
    const at = imports[0].index!;
    const guard = text.lastIndexOf('if (process.env.NODE_ENV !== "production") {', at);
    expect(guard).toBeGreaterThan(-1);
    const between = text.slice(guard + 'if (process.env.NODE_ENV !== "production") '.length, at);
    expect([...between].reduce((d, ch) => d + (ch === "{" ? 1 : ch === "}" ? -1 : 0), 0)).toBeGreaterThan(0);
  });

  it("is the only file in src that imports the gallery loaders", () => {
    const importers: string[] = [];
    (function walk(rel: string) {
      for (const n of fs.readdirSync(path.join(REPO, rel))) {
        const r = `${rel}/${n}`;
        if (fs.statSync(path.join(REPO, r)).isDirectory()) walk(r);
        else if (/\.tsx?$/.test(n) && r !== "src/lib/gallery/galleryLoaders.generated.ts" && /galleryLoaders\.generated/.test(fs.readFileSync(path.join(REPO, r), "utf8")))
          importers.push(r);
      }
    })("src");
    expect(importers).toEqual([SOURCE]);
  });

  it("is never reached from a browser component", () => {
    const files: string[] = [];
    (function walk(rel: string) {
      for (const n of fs.readdirSync(path.join(REPO, rel))) {
        const r = `${rel}/${n}`;
        if (fs.statSync(path.join(REPO, r)).isDirectory()) walk(r);
        else if (/\.tsx?$/.test(n)) files.push(r);
      }
    })("src");
    const read = (rel: string) => {
      try {
        const p = path.join(REPO, rel);
        return fs.statSync(p).isFile() ? fs.readFileSync(p, "utf8") : null;
      } catch {
        return null;
      }
    };
    const clients = files.filter((f) => /^\s*["']use client["']/m.test((read(f) ?? "").slice(0, 300)));
    expect(entriesReaching(clients, read, (f) => f === SOURCE, { valueOnly: true })).toEqual([]);
  }, 60_000);
});
