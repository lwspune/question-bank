/**
 * The notes pages' sitemap dates from the database (migration 0380, ARCHITECTURE_SPEC.md 1.6):
 * each chapter's content_changed_at, keyed the way src/lib/seo/lastmod.ts looks dates up.
 */
import { describe, it, expect, vi } from "vitest";
import { notesDatesFromRows, readNotesContentDatesWith, withoutLastModified } from "@/lib/notes/contentChangedDates";

describe("notesDatesFromRows", () => {
  it("keys each dated chapter by its page path and leaves undated ones out (their pages inherit)", () => {
    expect(
      notesDatesFromRows([
        { subject_route: "nda-maths", chapter_slug: "vectors", content_changed_at: "2026-11-29T10:04:52+00:00" },
        { subject_route: "nda-maths", chapter_slug: "sets", content_changed_at: null },
      ]),
    ).toEqual({ "/notes/nda-maths/vectors": "2026-11-29T10:04:52+00:00" });
  });
});

describe("readNotesContentDatesWith", () => {
  it("returns the map from a good read", async () => {
    const got = await readNotesContentDatesWith(async () => [{ subject_route: "s", chapter_slug: "c", content_changed_at: "2026-12-01T00:00:00+00:00" }]);
    expect(got).toEqual({ "/notes/s/c": "2026-12-01T00:00:00+00:00" });
  });

  it("returns null on a failed read, and logs it: the sitemap then claims no date rather than the build's", async () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await readNotesContentDatesWith(async () => Promise.reject(new Error("down")))).toBeNull();
    expect(err).toHaveBeenCalledWith(expect.stringContaining("down"));
    err.mockRestore();
  });
});

describe("withoutLastModified", () => {
  it("drops the date and keeps everything else", () => {
    const d = new Date("2026-12-01T00:00:00Z");
    expect(withoutLastModified([{ url: "https://x/notes", lastModified: d, priority: 0.7 }])).toEqual([{ url: "https://x/notes", priority: 0.7 }]);
  });
});
