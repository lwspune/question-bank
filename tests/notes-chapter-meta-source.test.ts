/**
 * The summaries reader (src/lib/notes/chapterMetaSource.ts, ARCHITECTURE_SPEC.md 1.6): one read
 * of every chapter's summary, kept 10 minutes, shared by callers that ask at once, and never a
 * hard failure once it has served a good copy.
 */
import { describe, it, expect, vi } from "vitest";
import { createChapterMetaLoader, type MetaRow } from "@/lib/notes/chapterMetaSource";

const meta = (name: string) => JSON.stringify({ chapterName: name, slugs: [], subtopics: [] });
const rows = (name: string): MetaRow[] => [{ key: "s/a", metaText: meta(name) }];

describe("createChapterMetaLoader", () => {
  it("parses each row into its chapter's summary", async () => {
    const load = createChapterMetaLoader(async () => rows("A"), { ttlMs: 1000, now: () => 0 });
    expect((await load()).get("s/a")).toEqual({ chapterName: "A", slugs: [], subtopics: [] });
  });

  it("reads once while fresh, and once for callers that ask at the same time", async () => {
    const read = vi.fn(async () => rows("A"));
    let t = 0;
    const load = createChapterMetaLoader(read, { ttlMs: 1000, now: () => t });
    await Promise.all([load(), load(), load()]);
    await load();
    expect(read).toHaveBeenCalledTimes(1);
    t = 1001;
    await load();
    expect(read).toHaveBeenCalledTimes(2);
  });

  it("serves the last good copy when a refresh fails, and logs it", async () => {
    let t = 0;
    let fail = false;
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const load = createChapterMetaLoader(
      async () => {
        if (fail) throw new Error("down");
        return rows("A");
      },
      { ttlMs: 1000, now: () => t },
    );
    await load();
    fail = true;
    t = 2000;
    expect((await load()).get("s/a")?.chapterName).toBe("A");
    expect(err).toHaveBeenCalled();
    err.mockRestore();
  });

  it("throws when the first read fails, and tries again on the next call", async () => {
    let fail = true;
    const load = createChapterMetaLoader(
      async () => {
        if (fail) throw new Error("down");
        return rows("A");
      },
      { ttlMs: 1000, now: () => 0 },
    );
    await expect(load()).rejects.toThrow(/down/);
    fail = false;
    expect((await load()).size).toBe(1);
  });

  it("skips a row whose summary does not parse, and logs it, rather than failing the whole list", async () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const load = createChapterMetaLoader(async () => [...rows("A"), { key: "s/bad", metaText: "{}" }], { ttlMs: 1000, now: () => 0 });
    const got = await load();
    expect([...got.keys()]).toEqual(["s/a"]);
    expect(err).toHaveBeenCalledWith(expect.stringContaining("s/bad"));
    err.mockRestore();
  });
});
