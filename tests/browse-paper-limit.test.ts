/**
 * Papers built on /browse count toward the daily paper limit (owner,
 * 2026-11-28; migration 0299). Before this, the "5 papers a day" counted only
 * whole past papers and board papers, so a pass holder could download a whole
 * subject in 200-question files with no daily limit (one did 842 questions in
 * two hours on the day it was found).
 *
 * Rules pinned here:
 *   - A /browse paper is its SET of questions: the same set in another order,
 *     or with a repeated id, is the same paper. Its answer key is the same
 *     paper, so it costs nothing extra.
 *   - Only the question paper and the answer key count. Slides and the tags
 *     sheet are staff tools and stay out.
 *   - The staff paper builder (/dashboard/papers) stays out, but only for
 *     STAFF: the builder's flag from a non-staff account counts as /browse.
 *   - One limit for all three kinds: /browse papers count toward a past
 *     paper's check, and past + board papers toward a /browse paper's.
 */
import { describe, it, expect } from "vitest";
import { browsePaperSetId, browseDownloadCounts } from "@/lib/export/browsePaperLimit";
import { decideMockPaperDownload, decidePaperDownload } from "@/lib/export/mockPaperLimit";

const ids = (...n: number[]) => n.map((i) => `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`);

describe("browsePaperSetId", () => {
  it("is a 64-character hex id", () => {
    expect(browsePaperSetId(ids(1, 2, 3))).toMatch(/^[0-9a-f]{64}$/);
  });

  it("is the same for the same questions in another order", () => {
    expect(browsePaperSetId(ids(3, 1, 2))).toBe(browsePaperSetId(ids(1, 2, 3)));
  });

  it("ignores a repeated question", () => {
    expect(browsePaperSetId([...ids(1, 2), ...ids(2)])).toBe(browsePaperSetId(ids(1, 2)));
  });

  it("differs when one question differs", () => {
    expect(browsePaperSetId(ids(1, 2, 3))).not.toBe(browsePaperSetId(ids(1, 2, 4)));
  });

  it("differs when a question is added", () => {
    expect(browsePaperSetId(ids(1, 2))).not.toBe(browsePaperSetId(ids(1, 2, 3)));
  });
});

describe("browseDownloadCounts", () => {
  it("counts a question paper and an answer key", () => {
    expect(browseDownloadCounts({ kind: "paper", isStaff: false, fromPaperBuilder: false })).toBe(true);
    expect(browseDownloadCounts({ kind: "key", isStaff: false, fromPaperBuilder: false })).toBe(true);
  });

  it("counts staff on /browse too", () => {
    expect(browseDownloadCounts({ kind: "paper", isStaff: true, fromPaperBuilder: false })).toBe(true);
  });

  it("leaves slides and the tags sheet out", () => {
    expect(browseDownloadCounts({ kind: "ppt", isStaff: true, fromPaperBuilder: false })).toBe(false);
    expect(browseDownloadCounts({ kind: "tags", isStaff: true, fromPaperBuilder: false })).toBe(false);
  });

  it("leaves the staff paper builder out", () => {
    expect(browseDownloadCounts({ kind: "paper", isStaff: true, fromPaperBuilder: true })).toBe(false);
    expect(browseDownloadCounts({ kind: "key", isStaff: true, fromPaperBuilder: true })).toBe(false);
  });

  it("counts the paper builder's flag from an account that is not staff", () => {
    expect(browseDownloadCounts({ kind: "paper", isStaff: false, fromPaperBuilder: true })).toBe(true);
  });
});

describe("one daily limit across past, board and /browse papers", () => {
  it("counts today's /browse papers toward a past paper", () => {
    expect(
      decideMockPaperDownload({ limit: 3, todaysMockIds: ["m1"], mockId: "m2", todaysBrowseSetIds: ["s1", "s2"] })
    ).toEqual({ allowed: false, limit: 3 });
    expect(
      decideMockPaperDownload({ limit: 4, todaysMockIds: ["m1"], mockId: "m2", todaysBrowseSetIds: ["s1", "s2"] })
    ).toEqual({ allowed: true });
  });

  it("counts a /browse paper once however many times it appears", () => {
    expect(
      decideMockPaperDownload({ limit: 3, todaysMockIds: ["m1"], mockId: "m2", todaysBrowseSetIds: ["s1", "s1"] })
    ).toEqual({ allowed: true });
  });

  it("decides a /browse paper against past and board papers", () => {
    expect(decidePaperDownload({ limit: 5, todaysIds: ["s1", "s2"], paperId: "s3", otherPapersToday: 3 })).toEqual({
      allowed: false,
      limit: 5,
    });
    // The same set again at the limit: its answer key, or a second copy.
    expect(decidePaperDownload({ limit: 5, todaysIds: ["s1", "s2"], paperId: "s2", otherPapersToday: 3 })).toEqual({
      allowed: true,
    });
  });
});
