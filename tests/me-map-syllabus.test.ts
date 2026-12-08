import { describe, it, expect } from "vitest";
import type { Lane } from "@/lib/performance/compute";
import { buildMapNav } from "@/lib/me/mapNav";
import { subjectSyllabus } from "@/lib/me/syllabus";
import { rankNotStarted, type ChapterWeight } from "@/lib/me/startNext";

/**
 * The Map tab after the four-tab cleanup (owner, 2026-12-08):
 *  - a subject or exam the student chose but has not answered in still opens
 *    (Home's "Biology 0 of 15" used to land on their busiest subject);
 *  - the subject's chapter line is Home's own row (same counts, same rule);
 *  - "Not started" lists EVERY chapter the line counts as not started, worth
 *    the most first, so the list and the line can never disagree.
 */

type Ch = {
  examSlug: string;
  examName: string;
  subjectName: string;
  chapterName: string;
  chapterId: string;
  questionCount: number;
};
const ch = (examName: string, subjectName: string, chapterName: string, questionCount = 50): Ch => ({
  examSlug: examName.toLowerCase(),
  examName,
  subjectName,
  chapterName,
  chapterId: `${examName}/${subjectName}/${chapterName}`,
  questionCount,
});

const INDEX: Ch[] = [
  ch("NDA", "Mathematics", "Matrices"),
  ch("NDA", "Mathematics", "Vectors"),
  ch("NDA", "Mathematics", "Probability"),
  ch("NDA", "English", "Synonyms"),
  ch("NDA", "Biology", "Cells"),
  ch("NDA", "Biology", "Genetics"),
  ch("NDA", "Chemistry", "Acids"),
  ch("CDS", "English", "Idioms"),
];

const row = (chapter: string, judged: number, weightedScore: number) => ({ chapter, judged, weightedScore });

function lane(exam: string, subject: string, answered: number, chapters: ReturnType<typeof row>[] = []): Lane {
  return { exam, subject, judged: answered, coverage: { answered }, chapters } as unknown as Lane;
}

const LANES = [
  lane("NDA", "Mathematics", 40, [row("Matrices", 5, 0.9), row("Vectors", 2, 0.5)]),
  lane("NDA", "English", 10, [row("Synonyms", 4, 0.4)]),
];

describe("buildMapNav: which exam and subject the Map opens", () => {
  it("opens a subject the student chose but has not answered in, instead of their busiest", () => {
    const nav = buildMapNav({ lanes: LANES, latestExam: "NDA", want: { exam: "NDA", subject: "Biology" }, index: INDEX });
    expect(nav.selectedExam).toBe("NDA");
    expect(nav.selected?.subject).toBe("Biology");
    expect(nav.selected?.lane).toBeNull();
  });

  it("lists answered subjects first, in the lane order, then the rest, most chapters first", () => {
    const nav = buildMapNav({ lanes: LANES, latestExam: "NDA", want: {}, index: INDEX });
    expect(nav.subjects.map((s) => s.subject)).toEqual(["Mathematics", "English", "Biology", "Chemistry"]);
    expect(nav.selected?.subject).toBe("Mathematics");
    expect(nav.selected?.lane?.subject).toBe("Mathematics");
  });

  it("opens an exam with no answers when the link names it", () => {
    const nav = buildMapNav({ lanes: LANES, latestExam: "NDA", want: { exam: "CDS" }, index: INDEX });
    expect(nav.selectedExam).toBe("CDS");
    expect(nav.subjects.map((s) => s.subject)).toEqual(["English"]);
    expect(nav.selected?.lane).toBeNull();
  });

  it("puts answered exams first and the others after", () => {
    const nav = buildMapNav({ lanes: LANES, latestExam: "NDA", want: {}, index: INDEX });
    expect(nav.exams).toEqual(["NDA", "CDS"]);
  });

  it("falls back to the busiest subject for a name it does not know", () => {
    const nav = buildMapNav({ lanes: LANES, latestExam: "NDA", want: { subject: "Astrology" }, index: INDEX });
    expect(nav.selected?.subject).toBe("Mathematics");
  });

  it("falls back to the lanes' exam for an exam neither answered nor in the index", () => {
    const nav = buildMapNav({ lanes: LANES, latestExam: "NDA", want: { exam: "UPSC" }, index: INDEX });
    expect(nav.selectedExam).toBe("NDA");
  });

  it("is empty with no lanes, so the page keeps its empty state", () => {
    const nav = buildMapNav({ lanes: [], latestExam: null, want: { exam: "NDA" }, index: INDEX });
    expect(nav.selected).toBeNull();
    expect(nav.exams).toEqual([]);
  });

  it("without an index (intl) behaves as the lanes alone", () => {
    const nav = buildMapNav({ lanes: LANES, latestExam: "NDA", want: { subject: "Biology" }, index: [] });
    expect(nav.subjects.map((s) => s.subject)).toEqual(["Mathematics", "English"]);
    expect(nav.selected?.subject).toBe("Mathematics");
  });
});

describe("subjectSyllabus: the Map's chapter line is Home's row", () => {
  it("counts the subject's chapters as mastered, practising and not started", () => {
    const line = subjectSyllabus({ lanes: LANES, chapters: INDEX, exam: "NDA", subject: "Mathematics" });
    expect(line).toMatchObject({ mastered: 1, practising: 1, notStarted: 1, total: 3 });
    expect(line?.notStartedChapters.map((c) => c.chapterName)).toEqual(["Probability"]);
  });

  it("shows a subject with nothing answered as all not started", () => {
    const line = subjectSyllabus({ lanes: LANES, chapters: INDEX, exam: "NDA", subject: "Biology" });
    expect(line).toMatchObject({ mastered: 0, practising: 0, notStarted: 2, total: 2, filledPct: 0 });
  });

  it("is null for a subject the index does not hold", () => {
    expect(subjectSyllabus({ lanes: LANES, chapters: INDEX, exam: "NDA", subject: "Physics" })).toBeNull();
  });
});

describe("rankNotStarted: every chapter not started, worth the most first", () => {
  const w = (chapterId: string, marksPerPaper: number, qPerPaper = 2): ChapterWeight => ({
    chapterId,
    chapter: chapterId,
    subject: "Mathematics",
    exam: "NDA",
    paperCode: "maths",
    papers: 10,
    qPerPaper,
    marksPerPaper,
    paperMarks: 300,
  });
  const c = (id: string, questionCount: number) => ({ chapterId: id, chapterName: id, questionCount });

  it("puts weighted chapters first by marks, then the rest by how many questions they hold", () => {
    const out = rankNotStarted([c("A", 10), c("B", 80), c("C", 5), c("D", 40)], [w("C", 6), w("A", 12)]);
    expect(out.map((r) => r.chapter)).toEqual(["A", "C", "B", "D"]);
    expect(out[0].weight?.marksPerPaper).toBe(12);
    expect(out[2].weight).toBeNull();
  });

  it("keeps every chapter: the list's length is the line's not-started count", () => {
    expect(rankNotStarted([c("A", 1), c("B", 1), c("C", 1)], [])).toHaveLength(3);
  });

  it("uses a chapter's highest weight when two papers ask it", () => {
    const out = rankNotStarted([c("A", 10)], [w("A", 4), { ...w("A", 9), paperCode: "gat" }]);
    expect(out[0].weight?.marksPerPaper).toBe(9);
  });

  it("treats a chapter asked under once a paper as unweighted", () => {
    const out = rankNotStarted([c("A", 10), c("B", 90)], [w("A", 1, 0.3)]);
    expect(out.map((r) => r.chapter)).toEqual(["B", "A"]);
    expect(out[1].weight).toBeNull();
  });
});
