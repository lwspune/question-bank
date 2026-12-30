import { describe, expect, it } from "vitest";
import { nextInSubject } from "@/lib/me/nextIn";
import { studyingPlace, type ContinueItem } from "@/lib/me/continue";

/**
 * "Next in Maths" on Home (2026-12-30): the Map's not-started list for the
 * subject the student is studying. The list it replaces ranked the whole exam,
 * so only 3 of 16 busy students were shown their own subject first, and a
 * student doing Maths, Physics and Chemistry was told to start Biology.
 */
const item = (over: Partial<ContinueItem>): ContinueItem => ({
  key: "k", kind: "bank", title: "t", subtitle: "s", href: "/", at: "2026-12-01T00:00:00Z", ...over,
});
const maths = { exam: "MHT-CET", subject: "Maths" };
const physics = { exam: "MHT-CET", subject: "Physics" };

describe("studyingPlace", () => {
  it("is the newest question chapter's subject, whatever notes were read since", () => {
    expect(
      studyingPlace(
        [
          item({ kind: "notes", at: "2026-12-05T00:00:00Z" }),
          item({ at: "2026-12-03T00:00:00Z", place: maths, examSlug: "mht-cet" }),
          item({ at: "2026-12-04T00:00:00Z", place: physics, examSlug: "mht-cet" }),
        ],
        null
      )
    ).toEqual(physics);
  });

  it("follows the exam focus", () => {
    const nda = { exam: "NDA", subject: "Mathematics" };
    const items = [
      item({ at: "2026-12-04T00:00:00Z", place: maths, examSlug: "mht-cet" }),
      item({ at: "2026-12-03T00:00:00Z", place: nda, examSlug: "nda" }),
    ];
    expect(studyingPlace(items, "nda")).toEqual(nda);
    expect(studyingPlace(items, "jee-mains")).toBeNull();
  });

  it("is null with no questions answered", () => {
    expect(studyingPlace([item({ kind: "notes" })], null)).toBeNull();
  });
});

describe("nextInSubject", () => {
  const ch = (subjectName: string, chapterName: string, questionCount: number) => ({
    examSlug: "mht-cet", examName: "MHT-CET", subjectName, chapterName, chapterId: chapterName, questionCount,
  });
  const chapters = [ch("Maths", "Vectors", 50), ch("Maths", "Circle", 20), ch("Maths", "Limits", 40), ch("Biology", "Control", 90)];
  const lanes = [{ exam: "MHT-CET", subject: "Maths", chapters: [{ chapter: "Vectors", judged: 5, weightedScore: 0.5 }] }];
  const weight = (chapterId: string, subject: string, marksPerPaper: number) => ({
    chapterId, chapter: chapterId, subject, exam: "MHT-CET", paperCode: "m", papers: 5, qPerPaper: 2, marksPerPaper, paperMarks: 100,
  });

  it("lists every not-started chapter of that subject alone, worth the most first", () => {
    const next = nextInSubject({ place: maths, lanes, chapters, weights: [weight("Circle", "Maths", 9), weight("Control", "Biology", 20)] });
    expect(next).toMatchObject({ exam: "MHT-CET", examLabel: "MHT-CET", subject: "Maths" });
    expect(next?.chapters.map((c) => c.chapter)).toEqual(["Circle", "Limits"]);
  });

  it("works with no published papers to weigh by (HSC, CBSE): most questions first", () => {
    expect(nextInSubject({ place: maths, lanes, chapters, weights: [] })?.chapters.map((c) => c.chapter)).toEqual(["Limits", "Circle"]);
  });

  it("is null when every chapter is started, or the subject is unknown", () => {
    expect(nextInSubject({ place: maths, lanes, chapters: chapters.slice(0, 1), weights: [] })).toBeNull();
    expect(nextInSubject({ place: physics, lanes, chapters, weights: [] })).toBeNull();
    expect(nextInSubject({ place: null, lanes, chapters, weights: [] })).toBeNull();
  });
});
