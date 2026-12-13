import { describe, expect, it } from "vitest";
import { countUntagged, notedChapterRoutes, overBaseline, toBaseline } from "../scripts/lib/notesUntagged";

/**
 * The pure core behind `npm run notes:untagged`, the untagged line of
 * `npm run ingest:touchpoints` and the daily baseline check
 * (tests/notes-untagged-baseline.test.ts): past-year questions in a /notes
 * chapter that carry no concept tag. Notes drills, mastery checkpoints and
 * Check my basics only see tagged questions, so an ingest that skips tagging
 * hides its new papers from all three (MHT-CET 2026, SSC CGL 2026).
 */

describe("notedChapterRoutes: which bank chapters have a /notes chapter", () => {
  const exams = [{ id: "e1", name: "MHT-CET" }];
  const subjects = [{ id: "s1", name: "Maths", exam_id: "e1" }];
  const chapters = [
    { id: "c1", name: "Vectors", subject_id: "s1" },
    { id: "c2", name: "Quadratic Equations", subject_id: "s1" },
  ];
  const notes = [{ examName: "MHT-CET", subjectName: "Maths", subjectRoute: "mht-cet-maths", chapterSlug: "vectors", chapter: { chapterName: "Vectors" } }];

  it("maps a chapter whose exam, subject and name match a notes chapter to its route", () => {
    expect(notedChapterRoutes({ exams, subjects, chapters }, notes)).toEqual(new Map([["c1", "mht-cet-maths/vectors"]]));
  });

  it("leaves out a same-named chapter of another exam", () => {
    const other = { exams: [...exams, { id: "e2", name: "NDA" }], subjects: [...subjects, { id: "s2", name: "Maths", exam_id: "e2" }], chapters: [{ id: "c9", name: "Vectors", subject_id: "s2" }] };
    expect(notedChapterRoutes(other, notes).size).toBe(0);
  });
});

describe("countUntagged: per notes chapter, how many PYQs have no tag", () => {
  const routes = new Map([
    ["c1", "a/one"],
    ["c2", "a/two"],
  ]);

  it("counts totals and untagged rows per route and skips chapters without notes", () => {
    const rows = [
      { id: "q1", chapter_id: "c1" },
      { id: "q2", chapter_id: "c1" },
      { id: "q3", chapter_id: "c2" },
      { id: "q4", chapter_id: "c3" },
    ];
    expect(countUntagged(rows, routes, new Set(["q1", "q3"]))).toEqual(
      new Map([
        ["a/one", { total: 2, untagged: 1 }],
        ["a/two", { total: 1, untagged: 0 }],
      ]),
    );
  });
});

describe("overBaseline: the daily alarm", () => {
  const counts = new Map([
    ["a/one", { total: 10, untagged: 3 }],
    ["a/two", { total: 5, untagged: 0 }],
  ]);

  it("passes when no chapter is above its recorded count", () => {
    expect(overBaseline(counts, { "a/one": 3 })).toEqual([]);
    expect(overBaseline(counts, { "a/one": 7 })).toEqual([]);
  });

  it("names a chapter that gained untagged questions", () => {
    expect(overBaseline(counts, { "a/one": 1 })).toEqual([{ route: "a/one", untagged: 3, baseline: 1 }]);
  });

  it("treats a chapter missing from the baseline as 0 (a new notes chapter or a renamed slug)", () => {
    expect(overBaseline(counts, {})).toEqual([{ route: "a/one", untagged: 3, baseline: 0 }]);
  });
});

describe("toBaseline: what --update-baseline writes", () => {
  it("keeps only chapters with untagged questions, sorted by route so the diff is stable", () => {
    const counts = new Map([
      ["b/x", { total: 4, untagged: 2 }],
      ["a/y", { total: 9, untagged: 1 }],
      ["c/z", { total: 3, untagged: 0 }],
    ]);
    expect(Object.entries(toBaseline(counts))).toEqual([
      ["a/y", 1],
      ["b/x", 2],
    ]);
  });
});
