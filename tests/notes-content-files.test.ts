/**
 * Notes content as data files (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 1): one JSON file per
 * chapter, written at build from the `.ts` source and read one chapter at a time at request time.
 * Nothing reads them in production yet; step 2 switches the loaders over.
 *
 * Pure core: src/lib/notes/contentFiles.ts (paths, parse, the reader and its cache).
 * Build side: src/lib/notes/contentFilesBuild.ts (the files, their manifest, the check).
 * Node backend: src/lib/notes/contentFilesNode.ts (reads them from disk).
 */
import { describe, it, expect } from "vitest";
import { mkdtempSync, rmSync, readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import {
  contentFileName,
  createChapterContentReader,
  NotesContentMissingError,
  parseChapterContent,
  serializeChapterContent,
  type ChapterContent,
} from "@/lib/notes/contentFiles";
import { buildContentFiles, verifyContentFiles, writeContentFiles, MANIFEST_NAME } from "@/lib/notes/contentFilesBuild";
import { readNotesContentFrom } from "@/lib/notes/contentFilesNode";

const sample = (name: string): ChapterContent =>
  ({ chapter: { chapterName: name, subtopicOrder: ["a"] }, notes: { a: { slug: "a", title: `${name} A` } } }) as unknown as ChapterContent;

describe("contentFileName", () => {
  it("names one file per chapter, under its subject", () => {
    expect(contentFileName("nda-maths", "statistics")).toBe("nda-maths/statistics.json");
    expect(contentFileName("imat-biology", "cell-structure-membranes")).toBe("imat-biology/cell-structure-membranes.json");
  });

  it("refuses anything that is not a plain slug, so a key can never leave the folder", () => {
    for (const [s, c] of [
      ["../etc", "x"],
      ["nda-maths", "../../secret"],
      ["nda-maths", "a/b"],
      ["NDA", "x"],
      ["", "x"],
      ["nda-maths", ""],
      ["nda maths", "x"],
    ]) {
      expect(() => contentFileName(s, c), `${s}/${c}`).toThrow(/not a notes slug/);
    }
  });
});

describe("serializeChapterContent / parseChapterContent", () => {
  it("round-trip a chapter exactly", () => {
    const c = sample("Statistics");
    expect(isDeepStrictEqual(parseChapterContent(serializeChapterContent(c), "nda-maths/statistics"), c)).toBe(true);
  });

  it("refuse text that is not a chapter, naming the file", () => {
    expect(() => parseChapterContent("{not json", "nda-maths/statistics")).toThrow(/nda-maths\/statistics/);
    expect(() => parseChapterContent(JSON.stringify({ chapter: {} }), "nda-maths/statistics")).toThrow(/nda-maths\/statistics/);
    expect(() => parseChapterContent(JSON.stringify({ chapter: { chapterName: "x" }, notes: [] }), "k")).toThrow(/k/);
    expect(() => parseChapterContent(JSON.stringify([]), "k")).toThrow(/k/);
  });
});

describe("createChapterContentReader", () => {
  const files = (map: Record<string, ChapterContent>) => {
    const calls: string[] = [];
    const readText = async (name: string) => {
      calls.push(name);
      return name in map ? serializeChapterContent(map[name]) : null;
    };
    return { calls, readText };
  };

  it("reads a chapter's file once, then serves it from memory", async () => {
    const { calls, readText } = files({ "nda-maths/statistics.json": sample("Statistics") });
    const r = createChapterContentReader(readText);
    const a = await r.load("nda-maths", "statistics");
    const b = await r.load("nda-maths", "statistics");
    expect(a.chapter).toEqual({ chapterName: "Statistics", subtopicOrder: ["a"] });
    expect(b).toBe(a);
    expect(calls).toEqual(["nda-maths/statistics.json"]);
  });

  it("reads once when the same chapter is asked for twice at the same moment", async () => {
    const { calls, readText } = files({ "nda-maths/statistics.json": sample("Statistics") });
    const r = createChapterContentReader(readText);
    const [a, b] = await Promise.all([r.load("nda-maths", "statistics"), r.load("nda-maths", "statistics")]);
    expect(b).toBe(a);
    expect(calls).toHaveLength(1);
  });

  it("keeps at most maxCached chapters, dropping the one used longest ago", async () => {
    const { calls, readText } = files({
      "s/a.json": sample("A"),
      "s/b.json": sample("B"),
      "s/c.json": sample("C"),
    });
    const r = createChapterContentReader(readText, { maxCached: 2 });
    await r.load("s", "a");
    await r.load("s", "b");
    await r.load("s", "a"); // a is now the most recent
    await r.load("s", "c"); // drops b
    await r.load("s", "a"); // still cached
    await r.load("s", "b"); // read again
    expect(calls).toEqual(["s/a.json", "s/b.json", "s/c.json", "s/b.json"]);
  });

  it("throws a NotesContentMissingError when a chapter has no file, and does not remember the miss", async () => {
    let present = false;
    const r = createChapterContentReader(async () => (present ? serializeChapterContent(sample("Late")) : null));
    await expect(r.load("nda-maths", "statistics")).rejects.toBeInstanceOf(NotesContentMissingError);
    await expect(r.load("nda-maths", "statistics")).rejects.toThrow(/nda-maths\/statistics/);
    present = true;
    await expect(r.load("nda-maths", "statistics")).resolves.toMatchObject({ chapter: { chapterName: "Late" } });
  });

  it("does not remember a failed read either", async () => {
    let fail = true;
    const r = createChapterContentReader(async () => {
      if (fail) throw new Error("disk busy");
      return serializeChapterContent(sample("Ok"));
    });
    await expect(r.load("s", "a")).rejects.toThrow(/disk busy/);
    fail = false;
    await expect(r.load("s", "a")).resolves.toMatchObject({ chapter: { chapterName: "Ok" } });
  });
});

describe("buildContentFiles / verifyContentFiles", () => {
  const chapters = [
    { subjectRoute: "nda-maths", chapterSlug: "statistics", ...sample("Statistics") },
    { subjectRoute: "nda-maths", chapterSlug: "vectors", ...sample("Vectors") },
  ];

  it("makes one file per chapter and a manifest that lists each with its size and hash", () => {
    const { files, manifest } = buildContentFiles(chapters);
    expect([...files.keys()].sort()).toEqual(["nda-maths/statistics.json", "nda-maths/vectors.json"]);
    expect(manifest.count).toBe(2);
    expect(Object.keys(manifest.files).sort()).toEqual(["nda-maths/statistics.json", "nda-maths/vectors.json"]);
    expect(manifest.files["nda-maths/statistics.json"].bytes).toBe(Buffer.byteLength(files.get("nda-maths/statistics.json")!));
    expect(manifest.files["nda-maths/statistics.json"].sha256).toMatch(/^[0-9a-f]{64}$/);
  });

  it("refuses two chapters that would share a file", () => {
    expect(() => buildContentFiles([...chapters, chapters[0]])).toThrow(/twice/);
  });

  it("finds a missing, a changed and an extra file", () => {
    const { files, manifest } = buildContentFiles(chapters);
    const onDisk = new Map(files);
    onDisk.delete("nda-maths/vectors.json");
    onDisk.set("nda-maths/statistics.json", "{}");
    onDisk.set("nda-maths/old.json", "{}");
    const problems = verifyContentFiles(manifest, (n) => onDisk.get(n) ?? null, [...onDisk.keys()]);
    expect(problems).toEqual([
      "nda-maths/old.json: not in the manifest",
      "nda-maths/statistics.json: differs from the manifest",
      "nda-maths/vectors.json: missing",
    ]);
    expect(verifyContentFiles(manifest, (n) => files.get(n) ?? null, [...files.keys()])).toEqual([]);
  });
});

describe("the real notes, written to disk and read back", () => {
  it(
    "every registered chapter comes back from its file exactly as the .ts source exports it",
    async () => {
      const { NOTES_CHAPTERS } = await import("@/lib/notes/chapters");
      const dir = mkdtempSync(path.join(tmpdir(), "notes-content-"));
      try {
        const { manifest } = writeContentFiles(NOTES_CHAPTERS, dir);
        expect(manifest.count).toBe(NOTES_CHAPTERS.length);
        expect(JSON.parse(readFileSync(path.join(dir, MANIFEST_NAME), "utf8"))).toEqual(manifest);
        const reader = createChapterContentReader(readNotesContentFrom(dir), { maxCached: 4 });
        const differing: string[] = [];
        for (const c of NOTES_CHAPTERS) {
          const back = await reader.load(c.subjectRoute, c.chapterSlug);
          if (!isDeepStrictEqual(back, { chapter: c.chapter, notes: c.notes })) differing.push(`${c.subjectRoute}/${c.chapterSlug}`);
        }
        expect(differing).toEqual([]);

        // A file deleted after the build is reported as missing, never read as empty.
        const first = NOTES_CHAPTERS[0];
        unlinkSync(path.join(dir, contentFileName(first.subjectRoute, first.chapterSlug)));
        const fresh = createChapterContentReader(readNotesContentFrom(dir));
        await expect(fresh.load(first.subjectRoute, first.chapterSlug)).rejects.toBeInstanceOf(NotesContentMissingError);

        // A damaged file fails loudly, naming it.
        const second = NOTES_CHAPTERS[1];
        writeFileSync(path.join(dir, contentFileName(second.subjectRoute, second.chapterSlug)), "{");
        await expect(fresh.load(second.subjectRoute, second.chapterSlug)).rejects.toThrow(new RegExp(second.chapterSlug));
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
    },
    120_000,
  );
});
