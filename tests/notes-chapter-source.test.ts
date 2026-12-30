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
import { describe, it, expect, afterEach, vi } from "vitest";
import fs, { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { loadChapterContent, resetChapterSourceForTests, setNotesDbReadTextForTests } from "@/lib/notes/chapterSource";
import { serializeChapterContent } from "@/lib/notes/contentFiles";
import { NotesContentMissingError } from "@/lib/notes/contentFiles";
import { writeContentFiles } from "@/lib/notes/contentFilesBuild";
import { entriesReaching } from "../scripts/lib/importGraph";

const ENV_KEYS = ["NODE_ENV", "NOTES_SOURCE", "NOTES_CONTENT_DIR", "NEXT_PHASE"] as const;
// Next types NODE_ENV as read-only; tests set it, so write through a plain record.
const env = process.env as Record<string, string | undefined>;
const saved = Object.fromEntries(ENV_KEYS.map((k) => [k, env[k]]));
afterEach(() => {
  for (const k of ENV_KEYS) {
    if (saved[k] === undefined) delete env[k];
    else env[k] = saved[k];
  }
  resetChapterSourceForTests();
  setNotesDbReadTextForTests(null);
  vi.restoreAllMocks();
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

describe("loadChapterContent in production with NOTES_SOURCE=files", () => {
  it("reads the data files", async () => {
    const dir = mkdtempSync(path.join(tmpdir(), "notes-source-"));
    try {
      writeContentFiles(sample, dir);
      env.NODE_ENV = "production";
      env.NOTES_SOURCE = "files";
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
      env.NOTES_SOURCE = "files";
      env.NOTES_CONTENT_DIR = dir;
      const c = sample[1];
      await expect(loadChapterContent(c.subjectRoute, c.chapterSlug)).rejects.toBeInstanceOf(NotesContentMissingError);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

/**
 * The database as the source (ARCHITECTURE_SPEC.md 1.4): a live production render reads the
 * chapter's row; the build reads the files (no load on the database); a failed or missing row
 * falls back to the files that ship with the deploy; NOTES_SOURCE=files skips the database.
 */
describe("loadChapterContent from the database", () => {
  const c = sample[0];
  const other = sample[1];
  // What the database holds for `c`: the same chapter with a changed title, so a test can tell
  // which source answered.
  const dbChapter = { chapter: { ...c.chapter, title: `${c.chapter.title} (from the database)` }, notes: c.notes };

  function withFiles(run: () => Promise<void>) {
    return async () => {
      const dir = mkdtempSync(path.join(tmpdir(), "notes-source-"));
      try {
        writeContentFiles(sample, dir);
        env.NOTES_CONTENT_DIR = dir;
        await run();
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
    };
  }

  function fakeDb(rows: Record<string, string | null | Error>) {
    const calls: string[] = [];
    setNotesDbReadTextForTests(async (name) => {
      calls.push(name);
      const v = rows[name];
      if (v instanceof Error) throw v;
      return v ?? null;
    });
    return calls;
  }

  const fileName = (k: { subjectRoute: string; chapterSlug: string }) => `${k.subjectRoute}/${k.chapterSlug}.json`;

  it("reads the database on a live production render", withFiles(async () => {
    env.NODE_ENV = "production";
    const calls = fakeDb({ [fileName(c)]: serializeChapterContent(dbChapter) });
    const got = await loadChapterContent(c.subjectRoute, c.chapterSlug);
    expect(got.chapter.title).toBe(dbChapter.chapter.title);
    expect(calls).toEqual([fileName(c)]);
  }));

  it("asks the database again for every render (no copy a publish could hide behind)", withFiles(async () => {
    env.NODE_ENV = "production";
    const calls = fakeDb({ [fileName(c)]: serializeChapterContent(dbChapter) });
    await loadChapterContent(c.subjectRoute, c.chapterSlug);
    await loadChapterContent(c.subjectRoute, c.chapterSlug);
    expect(calls).toHaveLength(2);
  }));

  it("falls back to the files when the database read fails, and says so", withFiles(async () => {
    env.NODE_ENV = "production";
    fakeDb({ [fileName(c)]: new Error("connection reset") });
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    const got = await loadChapterContent(c.subjectRoute, c.chapterSlug);
    expect(isDeepStrictEqual(got, { chapter: c.chapter, notes: c.notes })).toBe(true);
    expect(String(logged.mock.calls[0]?.[0])).toMatch(/connection reset/);
  }));

  it("falls back to the files when the chapter has no row, and says so", withFiles(async () => {
    env.NODE_ENV = "production";
    fakeDb({});
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    const got = await loadChapterContent(other.subjectRoute, other.chapterSlug);
    expect(isDeepStrictEqual(got, { chapter: other.chapter, notes: other.notes })).toBe(true);
    expect(String(logged.mock.calls[0]?.[0])).toMatch(/no row/);
  }));

  it("falls back to the files when the row is not a chapter", withFiles(async () => {
    env.NODE_ENV = "production";
    fakeDb({ [fileName(c)]: "{\"chapter\":{}}" });
    vi.spyOn(console, "error").mockImplementation(() => {});
    const got = await loadChapterContent(c.subjectRoute, c.chapterSlug);
    expect(got.chapter.title).toBe(c.chapter.title);
  }));

  it("reads the files during the build, never the database", withFiles(async () => {
    env.NODE_ENV = "production";
    env.NEXT_PHASE = "phase-production-build";
    const calls = fakeDb({ [fileName(c)]: serializeChapterContent(dbChapter) });
    const got = await loadChapterContent(c.subjectRoute, c.chapterSlug);
    expect(got.chapter.title).toBe(c.chapter.title);
    expect(calls).toEqual([]);
  }));

  it("reads only the files when NOTES_SOURCE=files (the switch back)", withFiles(async () => {
    env.NODE_ENV = "production";
    env.NOTES_SOURCE = "files";
    const calls = fakeDb({ [fileName(c)]: serializeChapterContent(dbChapter) });
    const got = await loadChapterContent(c.subjectRoute, c.chapterSlug);
    expect(got.chapter.title).toBe(c.chapter.title);
    expect(calls).toEqual([]);
  }));

  it("reads the database in development when NOTES_SOURCE=db (to check the live path locally)", withFiles(async () => {
    env.NOTES_SOURCE = "db";
    const calls = fakeDb({ [fileName(c)]: serializeChapterContent(dbChapter) });
    const got = await loadChapterContent(c.subjectRoute, c.chapterSlug);
    expect(got.chapter.title).toBe(dbChapter.chapter.title);
    expect(calls).toHaveLength(1);
  }));

  it("still throws for a chapter that is in neither", withFiles(async () => {
    env.NODE_ENV = "production";
    fakeDb({});
    vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(loadChapterContent("nda-maths", "not-a-chapter")).rejects.toBeInstanceOf(NotesContentMissingError);
  }));
});

const REPO = path.resolve(__dirname, "..");
const SOURCE = "src/lib/notes/chapterSource.ts";
/** The development-only modules that load the .ts content: every chapter, and the second-language ones. */
const DEV_ONLY = ["chapterLoaders.generated", "translationSource"];

describe("the production build cannot reach the .ts content through chapterSource", () => {
  const text = fs.readFileSync(path.join(REPO, SOURCE), "utf8");

  it.each(DEV_ONLY)("imports %s only with import(), inside `if (process.env.NODE_ENV !== \"production\")`", (name) => {
    // Every mention of the loaders module must be a dynamic import inside that block.
    const imports = [...text.matchAll(new RegExp(`import\\(\\s*["']\\./${name}["']\\s*\\)`, "g"))];
    expect(imports.length).toBe(1);
    expect(text).not.toMatch(new RegExp(`^\\s*import[^(]*["']\\./${name}["']`, "m"));
    const at = imports[0].index!;
    const guard = text.lastIndexOf('if (process.env.NODE_ENV !== "production") {', at);
    expect(guard, "the import() must sit inside the production guard").toBeGreaterThan(-1);
    // The guard's block is still open where the import() is: count braces between them.
    const between = text.slice(guard + 'if (process.env.NODE_ENV !== "production") '.length, at);
    const depth = [...between].reduce((d, ch) => d + (ch === "{" ? 1 : ch === "}" ? -1 : 0), 0);
    expect(depth, "the import() must be inside the guard's block").toBeGreaterThan(0);
  });

  it.each(DEV_ONLY)("chapterSource is the only file in src that imports %s", (name) => {
    const imports = new RegExp(`(from|import\\()\\s*["'][^"']*/${name}["']`);
    const importers: string[] = [];
    (function walk(rel: string) {
      for (const n of fs.readdirSync(path.join(REPO, rel))) {
        const r = `${rel}/${n}`;
        if (fs.statSync(path.join(REPO, r)).isDirectory()) walk(r);
        else if (/\.tsx?$/.test(n) && imports.test(fs.readFileSync(path.join(REPO, r), "utf8"))) importers.push(r);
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
