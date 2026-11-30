/**
 * Where a notes chapter's content comes from (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 2):
 * the production build reads the chapter's data file (generated/notes-content/, written by the
 * build script), while development, tests and scripts read the `.ts` source, so an edit shows
 * at once. src/lib/notes/chapterSource.ts.
 *
 * The production build must not carry the `.ts` content at all: chapterSource.ts reaches it only
 * inside `if (process.env.NODE_ENV !== "production")`, the shape both of Next's bundlers drop
 * from a production build (the same pattern React's own entry file uses). The source-shape test
 * below keeps it that way; scripts/notes/check-build.ts proves it on a real build.
 */
import { describe, it, expect, afterEach } from "vitest";
import fs, { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { loadChapterContent, resetChapterSourceForTests } from "@/lib/notes/chapterSource";
import { NotesContentMissingError } from "@/lib/notes/contentFiles";
import { writeContentFiles } from "@/lib/notes/contentFilesBuild";
import { entriesReaching } from "../scripts/lib/importGraph";

const ENV_KEYS = ["NODE_ENV", "NOTES_SOURCE", "NOTES_CONTENT_DIR"] as const;
// Next types NODE_ENV as read-only; tests set it, so write through a plain record.
const env = process.env as Record<string, string | undefined>;
const saved = Object.fromEntries(ENV_KEYS.map((k) => [k, env[k]]));
afterEach(() => {
  for (const k of ENV_KEYS) {
    if (saved[k] === undefined) delete env[k];
    else env[k] = saved[k];
  }
  resetChapterSourceForTests();
});

const sample = NOTES_CHAPTERS.slice(0, 3);

describe("loadChapterContent outside production", () => {
  it("returns the .ts source's own objects", async () => {
    for (const c of sample) {
      const got = await loadChapterContent(c.subjectRoute, c.chapterSlug);
      expect(got.chapter).toBe(c.chapter);
      expect(got.notes).toBe(c.notes);
    }
  });

  it("throws NotesContentMissingError for a chapter that is not registered", async () => {
    await expect(loadChapterContent("nda-maths", "not-a-chapter")).rejects.toBeInstanceOf(NotesContentMissingError);
  });

  it("reads the data files instead when NOTES_SOURCE=files (to check the production path locally)", async () => {
    const dir = mkdtempSync(path.join(tmpdir(), "notes-source-"));
    try {
      writeContentFiles(sample, dir);
      env.NOTES_SOURCE = "files";
      env.NOTES_CONTENT_DIR = dir;
      for (const c of sample) {
        const got = await loadChapterContent(c.subjectRoute, c.chapterSlug);
        expect(got.chapter).not.toBe(c.chapter); // parsed from the file, not the module's object
        expect(isDeepStrictEqual(got, { chapter: c.chapter, notes: c.notes })).toBe(true);
      }
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("loadChapterContent in production", () => {
  it("reads the data files", async () => {
    const dir = mkdtempSync(path.join(tmpdir(), "notes-source-"));
    try {
      writeContentFiles(sample, dir);
      env.NODE_ENV = "production";
      env.NOTES_CONTENT_DIR = dir;
      const c = sample[0];
      const got = await loadChapterContent(c.subjectRoute, c.chapterSlug);
      expect(got.chapter).not.toBe(c.chapter);
      expect(isDeepStrictEqual(got, { chapter: c.chapter, notes: c.notes })).toBe(true);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("throws, never returns empty, when a chapter's file is missing", async () => {
    const dir = mkdtempSync(path.join(tmpdir(), "notes-source-"));
    try {
      writeContentFiles(sample.slice(0, 1), dir);
      env.NODE_ENV = "production";
      env.NOTES_CONTENT_DIR = dir;
      const c = sample[1];
      await expect(loadChapterContent(c.subjectRoute, c.chapterSlug)).rejects.toBeInstanceOf(NotesContentMissingError);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

const REPO = path.resolve(__dirname, "..");
const SOURCE = "src/lib/notes/chapterSource.ts";
const LOADERS = "src/lib/notes/chapterLoaders.generated.ts";

describe("the production build cannot reach the .ts content through chapterSource", () => {
  const text = fs.readFileSync(path.join(REPO, SOURCE), "utf8");

  it("imports the .ts loaders only with import(), inside `if (process.env.NODE_ENV !== \"production\")`", () => {
    // Every mention of the loaders module must be a dynamic import inside that block.
    const imports = [...text.matchAll(/import\(\s*["']\.\/chapterLoaders\.generated["']\s*\)/g)];
    expect(imports.length).toBe(1);
    expect(text).not.toMatch(/^\s*import[^(]*["']\.\/chapterLoaders\.generated["']/m);
    const at = imports[0].index!;
    const guard = text.lastIndexOf('if (process.env.NODE_ENV !== "production") {', at);
    expect(guard, "the import() must sit inside the production guard").toBeGreaterThan(-1);
    // The guard's block is still open where the import() is: count braces between them.
    const between = text.slice(guard + 'if (process.env.NODE_ENV !== "production") '.length, at);
    const depth = [...between].reduce((d, ch) => d + (ch === "{" ? 1 : ch === "}" ? -1 : 0), 0);
    expect(depth, "the import() must be inside the guard's block").toBeGreaterThan(0);
  });

  it("is the only file in src that imports the .ts loaders", () => {
    const importers: string[] = [];
    (function walk(rel: string) {
      for (const n of fs.readdirSync(path.join(REPO, rel))) {
        const r = `${rel}/${n}`;
        if (fs.statSync(path.join(REPO, r)).isDirectory()) walk(r);
        else if (/\.tsx?$/.test(n) && r !== LOADERS && /chapterLoaders\.generated/.test(fs.readFileSync(path.join(REPO, r), "utf8"))) importers.push(r);
      }
    })("src");
    expect(importers).toEqual([SOURCE]);
  });

  it("is never reached from a browser component (it reads files on the server)", () => {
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
    expect(clients.length).toBeGreaterThan(100);
    expect(entriesReaching(clients, read, (f) => f === SOURCE, { valueOnly: true })).toEqual([]);
  }, 60_000);
});
