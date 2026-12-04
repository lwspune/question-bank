/**
 * The chapter landing table (listChapterLandings) is assembled from five bulk
 * reads: exams, subjects, chapters and ONE stats call (migration 0275). It used
 * to ask the database about each of ~321 subjects in turn, four calls each,
 * which took 36.6 s and was the biggest single reader on 2026-11-19, the day
 * the database ran out of disk budget and stopped answering (00:45-02:17 IST).
 *
 * These tests pin the assembly rules the per-subject loop used to apply, and a
 * guard that fails if the per-subject calls come back.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { buildChapterLandings, type LandingStatsRow } from "@/lib/questions/landingTable";

const MIN = 15;

function stat(over: Partial<LandingStatsRow> & Pick<LandingStatsRow, "subject_id" | "chapter_id">): LandingStatsRow {
  return {
    exam_id: "e-nda",
    question_kind: "pyq",
    q_count: 20,
    last_added: "2026-11-01T10:00:00+00:00",
    min_year: 2015,
    max_year: 2025,
    sittings: 12,
    easy_count: 5,
    moderate_count: 10,
    hard_count: 5,
    ...over,
  };
}

const exams = [
  { slug: "nda", examName: "NDA", practiceOnly: false },
  { slug: "foundation-course", examName: "Foundation Course", practiceOnly: true },
  { slug: "not-seeded", examName: "Not Seeded", practiceOnly: false },
];
const examIdByName = new Map([
  ["NDA", "e-nda"],
  ["Foundation Course", "e-fc"],
]);

describe("buildChapterLandings", () => {
  it("keeps the old order: registry exam order, then subjects and chapters as the database ordered them", () => {
    const out = buildChapterLandings({
      exams,
      examIdByName,
      subjects: [
        { id: "s-fc-sci", name: "Science", exam_id: "e-fc" },
        { id: "s-maths", name: "Mathematics", exam_id: "e-nda" },
        { id: "s-phys", name: "Physics", exam_id: "e-nda" },
      ],
      chapters: [
        { id: "c-alg", name: "Algebra", subject_id: "s-maths" },
        { id: "c-light", name: "Light", subject_id: "s-fc-sci" },
        { id: "c-optics", name: "Optics", subject_id: "s-phys" },
        { id: "c-trig", name: "Trigonometry", subject_id: "s-maths" },
      ],
      stats: [
        stat({ subject_id: "s-maths", chapter_id: "c-trig" }),
        stat({ subject_id: "s-maths", chapter_id: "c-alg" }),
        stat({ subject_id: "s-phys", chapter_id: "c-optics" }),
        stat({ exam_id: "e-fc", subject_id: "s-fc-sci", chapter_id: "c-light", question_kind: "practice" }),
      ],
      minQuestions: MIN,
    });
    expect(out.map((l) => `${l.examSlug}/${l.subjectSlug}/${l.chapterSlug}`)).toEqual([
      "nda/mathematics/algebra",
      "nda/mathematics/trigonometry",
      "nda/physics/optics",
      "foundation-course/science/light",
    ]);
  });

  it("counts only the exam's own kind: pyq for a PYQ exam, practice for a practice-only exam", () => {
    const out = buildChapterLandings({
      exams,
      examIdByName,
      subjects: [
        { id: "s-maths", name: "Mathematics", exam_id: "e-nda" },
        { id: "s-fc-sci", name: "Science", exam_id: "e-fc" },
      ],
      chapters: [
        { id: "c-alg", name: "Algebra", subject_id: "s-maths" },
        { id: "c-light", name: "Light", subject_id: "s-fc-sci" },
      ],
      stats: [
        // NDA Algebra: 10 pyq + 40 practice. The page counts pyq only: 10 < 15, no page.
        stat({ subject_id: "s-maths", chapter_id: "c-alg", q_count: 10 }),
        stat({ subject_id: "s-maths", chapter_id: "c-alg", question_kind: "practice", q_count: 40 }),
        // Foundation Light: practice-only, so the 30 practice rows count.
        stat({ exam_id: "e-fc", subject_id: "s-fc-sci", chapter_id: "c-light", question_kind: "practice", q_count: 30 }),
        stat({ exam_id: "e-fc", subject_id: "s-fc-sci", chapter_id: "c-light", q_count: 99 }),
      ],
      minQuestions: MIN,
    });
    expect(out).toHaveLength(1);
    expect(out[0]).toMatchObject({ chapterId: "c-light", questionCount: 30, practiceOnly: true });
  });

  it("carries a PYQ chapter's practice questions for its 'Practice questions' link (2026-12-04)", () => {
    const out = buildChapterLandings({
      exams,
      examIdByName,
      subjects: [
        { id: "s-maths", name: "Mathematics", exam_id: "e-nda" },
        { id: "s-fc-sci", name: "Science", exam_id: "e-fc" },
      ],
      chapters: [
        { id: "c-alg", name: "Algebra", subject_id: "s-maths" },
        { id: "c-trig", name: "Trigonometry", subject_id: "s-maths" },
        { id: "c-light", name: "Light", subject_id: "s-fc-sci" },
      ],
      stats: [
        stat({ subject_id: "s-maths", chapter_id: "c-alg", q_count: 20 }),
        stat({ subject_id: "s-maths", chapter_id: "c-alg", question_kind: "practice", q_count: 40 }),
        stat({ subject_id: "s-maths", chapter_id: "c-trig", q_count: 20 }),
        stat({ exam_id: "e-fc", subject_id: "s-fc-sci", chapter_id: "c-light", question_kind: "practice", q_count: 30 }),
      ],
      minQuestions: MIN,
    });
    const by = new Map(out.map((l) => [l.chapterId, l.practiceCount]));
    expect(by.get("c-alg")).toBe(40);
    expect(by.get("c-trig")).toBe(0);
    // A practice-only exam's page IS its practice bank: nothing more to link.
    expect(by.get("c-light")).toBe(0);
  });

  it("drops chapters under the minimum and chapters with no stats row", () => {
    const out = buildChapterLandings({
      exams,
      examIdByName,
      subjects: [{ id: "s-maths", name: "Mathematics", exam_id: "e-nda" }],
      chapters: [
        { id: "c-alg", name: "Algebra", subject_id: "s-maths" },
        { id: "c-sets", name: "Sets", subject_id: "s-maths" },
        { id: "c-empty", name: "Empty", subject_id: "s-maths" },
      ],
      stats: [
        stat({ subject_id: "s-maths", chapter_id: "c-alg", q_count: 15 }),
        stat({ subject_id: "s-maths", chapter_id: "c-sets", q_count: 14 }),
      ],
      minQuestions: MIN,
    });
    expect(out.map((l) => l.chapterId)).toEqual(["c-alg"]);
  });

  it("keeps the first of two subjects or chapters whose names make the same slug", () => {
    const out = buildChapterLandings({
      exams,
      examIdByName,
      subjects: [
        { id: "s-a", name: "Mathematics", exam_id: "e-nda" },
        { id: "s-b", name: "mathematics", exam_id: "e-nda" },
      ],
      chapters: [
        { id: "c-1", name: "Sets", subject_id: "s-a" },
        { id: "c-2", name: "sets", subject_id: "s-a" },
        { id: "c-3", name: "Algebra", subject_id: "s-b" },
      ],
      stats: [
        stat({ subject_id: "s-a", chapter_id: "c-1" }),
        stat({ subject_id: "s-a", chapter_id: "c-2" }),
        stat({ subject_id: "s-b", chapter_id: "c-3" }),
      ],
      minQuestions: MIN,
    });
    expect(out.map((l) => l.chapterId)).toEqual(["c-1"]);
  });

  it("skips an exam that is registered in code but missing from the database", () => {
    const out = buildChapterLandings({
      exams: [{ slug: "not-seeded", examName: "Not Seeded", practiceOnly: false }],
      examIdByName,
      subjects: [{ id: "s-x", name: "X", exam_id: "e-x" }],
      chapters: [{ id: "c-x", name: "X", subject_id: "s-x" }],
      stats: [stat({ exam_id: "e-x", subject_id: "s-x", chapter_id: "c-x" })],
      minQuestions: MIN,
    });
    expect(out).toEqual([]);
  });

  it("carries the full landing record: names, ids, last-added date and profile", () => {
    const out = buildChapterLandings({
      exams,
      examIdByName,
      subjects: [{ id: "s-maths", name: "Mathematics", exam_id: "e-nda" }],
      chapters: [{ id: "c-alg", name: "Algebra & Sets", subject_id: "s-maths" }],
      stats: [
        stat({
          subject_id: "s-maths",
          chapter_id: "c-alg",
          q_count: 42,
          last_added: "2026-11-19T07:48:00.123456+00:00",
          min_year: null,
          max_year: null,
          sittings: 0,
          easy_count: 1,
          moderate_count: 2,
          hard_count: 3,
        }),
      ],
      minQuestions: MIN,
    });
    expect(out).toEqual([
      {
        examSlug: "nda",
        subjectSlug: "mathematics",
        chapterSlug: "algebra-sets",
        examName: "NDA",
        subjectName: "Mathematics",
        chapterName: "Algebra & Sets",
        examId: "e-nda",
        subjectId: "s-maths",
        chapterId: "c-alg",
        questionCount: 42,
        practiceOnly: false,
        practiceCount: 0,
        lastAdded: "2026-11-19T07:48:00.123456+00:00",
        profile: { minYear: null, maxYear: null, sittings: 0, easy: 1, moderate: 2, hard: 3 },
      },
    ]);
  });
});

describe("the landing table is never built one subject at a time again", () => {
  const source = readFileSync(join(process.cwd(), "src/lib/questions/landing.ts"), "utf8");

  it("does not call the per-subject functions", () => {
    expect(source).not.toMatch(/rpc\(\s*["']get_chapter_(profile|last_added|facets)["']/);
  });

  it("reads all chapter numbers in one call", () => {
    expect(source.match(/rpc\(\s*["']get_chapter_landing_stats["']/g) ?? []).toHaveLength(1);
  });
});
