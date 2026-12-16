/**
 * One /notes chapter that serves TWO exams (2026-12-16, owner: CTET notes, option A).
 *
 * CTET Paper I and Paper II are two exam rows whose Child Development and Pedagogy section is the
 * same syllabus. Rather than two copies of the notes (the MPSC pattern), the chapter is registered
 * under Paper I and names Paper II in `alsoExams`. Practice drills and checkpoints already read
 * concept tags with no exam filter, so tagging both papers brings both in for free. What was tied
 * to ONE exam, and is pinned here:
 *   - the question-card chip index (a Paper II question links to the notes),
 *   - the per-exam notes hub (/notes/ctet-paper-2 lists the subject),
 *   - the chapter landing's per-subtopic counts (tags span both papers, so the total must too, or
 *     the concept weight shares pass 100%),
 *   - the intro-count gate (a two-paper total is a true count),
 *   - notes:lint (every also-exam must resolve to the same chapter and subtopic names).
 */
import { describe, it, expect } from "vitest";
import { chapterExamNames, mergeCountsByName } from "@/lib/notes/alsoExams";
import { buildNotesNavIndex } from "@/lib/notes/notesNavIndex";
import { groupNotesSubjectsForExam } from "@/lib/notes/notesNav";
import { indexChapterNotes } from "@/lib/links/notesIndex";
import { foldAlsoExams, liveKey, tallyNotesLive, type LiveTaxonomy } from "../scripts/lib/notesLiveCounts";
import { checkNotes, type LintSnapshot, type NoteRef } from "@/lib/notes/lintNotes";
import type { SubtopicNote } from "@/app/notes/_types";

const P1 = "CTET Paper I";
const P2 = "CTET Paper II";
const CDP = "Child Development and Pedagogy";

describe("chapterExamNames", () => {
  it("is the registered exam, then the also-exams", () => {
    expect(chapterExamNames({ examName: P1, alsoExams: [P2] })).toEqual([P1, P2]);
  });
  it("is the registered exam alone when there are none", () => {
    expect(chapterExamNames({ examName: "NDA" })).toEqual(["NDA"]);
  });
});

describe("mergeCountsByName", () => {
  it("adds the other exam's counts onto the matching subtopic ids, by subtopic NAME", () => {
    const byId = new Map([["p1-piaget", 41], ["p1-gender", 10]]);
    const idByName = new Map([["Piaget", "p1-piaget"], ["Gender", "p1-gender"]]);
    const extra = new Map([["Piaget", 43], ["Gender", 12]]);
    expect(mergeCountsByName(byId, idByName, extra)).toEqual(new Map([["p1-piaget", 84], ["p1-gender", 22]]));
  });
  it("counts a subtopic only the other exam has questions in", () => {
    const out = mergeCountsByName(new Map(), new Map([["Errors", "p1-errors"]]), new Map([["Errors", 2]]));
    expect(out.get("p1-errors")).toBe(2);
  });
  it("drops an extra name the chapter has no subtopic for, and leaves the input untouched", () => {
    const byId = new Map([["p1-a", 1]]);
    const out = mergeCountsByName(byId, new Map([["A", "p1-a"]]), new Map([["Nowhere", 5]]));
    expect(out).toEqual(new Map([["p1-a", 1]]));
    expect(byId).toEqual(new Map([["p1-a", 1]]));
  });
});

describe("the notes hub lists a chapter under its also-exams", () => {
  const index = buildNotesNavIndex([
    { examName: P1, alsoExams: [P2], subjectRoute: "ctet-cdp", subjectDisplay: "CTET CDP", chapterSlug: "a", slugs: ["x", "y"] },
    { examName: P1, alsoExams: [P2], subjectRoute: "ctet-cdp", subjectDisplay: "CTET CDP", chapterSlug: "b", slugs: ["z"] },
    { examName: "NDA", subjectRoute: "nda-maths", subjectDisplay: "NDA Maths", chapterSlug: "c", slugs: ["w"] },
  ]);

  it("carries alsoExams into the nav index, and leaves it out where absent", () => {
    expect(index[0].alsoExams).toEqual([P2]);
    expect("alsoExams" in index[2]).toBe(false);
  });

  it("groups the subject under both exams", () => {
    const want = [{ subjectRoute: "ctet-cdp", subjectDisplay: "CTET CDP", chapterCount: 2, subtopicCount: 3 }];
    expect(groupNotesSubjectsForExam(index, P1)).toEqual(want);
    expect(groupNotesSubjectsForExam(index, P2)).toEqual(want);
    expect(groupNotesSubjectsForExam(index, "NDA")).toHaveLength(1);
    expect(groupNotesSubjectsForExam(index, "CDS")).toEqual([]);
  });
});

describe("question-card chips find the notes from an also-exam's question", () => {
  const chapter = { chapterName: "Child Development" };
  const { byChapter, collisions } = indexChapterNotes([
    { examName: P1, alsoExams: [P2], subjectName: CDP, subjectRoute: "ctet-cdp", chapterSlug: "child-development", chipLabel: "Child Development notes", chapter },
  ]);

  it("keys the chapter under every exam it serves", () => {
    expect(byChapter.get(`${P1}::${CDP}::Child Development`)?.chapterSlug).toBe("child-development");
    expect(byChapter.get(`${P2}::${CDP}::Child Development`)?.chapterSlug).toBe("child-development");
    expect(collisions).toEqual([]);
  });

  it("still reports two registrations claiming one exam's chapter", () => {
    const { collisions: c } = indexChapterNotes([
      { examName: P1, alsoExams: [P2], subjectName: CDP, subjectRoute: "r1", chapterSlug: "a", chipLabel: "a", chapter },
      { examName: P2, subjectName: CDP, subjectRoute: "r2", chapterSlug: "a", chipLabel: "a", chapter },
    ]);
    expect(c).toEqual([`${P2}::${CDP}::Child Development`]);
  });
});

describe("foldAlsoExams: the intro gate counts both papers", () => {
  const tax: LiveTaxonomy = {
    exams: new Map([["e1", P1], ["e2", P2]]),
    subjects: new Map([["s1", { name: CDP, examId: "e1" }], ["s2", { name: CDP, examId: "e2" }]]),
    chapters: new Map([["c1", { name: "Child Development", subjectId: "s1" }], ["c2", { name: "Child Development", subjectId: "s2" }]]),
    subtopics: new Map([["t1", "Piaget"], ["t2", "Piaget"], ["u2", "Gender"]]),
  };
  const live = tallyNotesLive(
    [
      { chapter_id: "c1", subtopic_id: "t1", pyq_year: 2024, difficulty: "EASY" },
      { chapter_id: "c1", subtopic_id: "t1", pyq_year: 2026, difficulty: "HARD" },
      { chapter_id: "c2", subtopic_id: "t2", pyq_year: 2024, difficulty: "EASY" },
      { chapter_id: "c2", subtopic_id: "u2", pyq_year: 2023, difficulty: "MODERATE" },
    ],
    tax,
  );
  const folded = foldAlsoExams(live, [
    { examName: P1, alsoExams: [P2], subjectName: CDP, chapter: { chapterName: "Child Development" } },
  ]);
  const k1 = liveKey(P1, CDP, "Child Development");

  it("sums the chapter, its subtopics by name, HARD rows, years and classes into the registered key", () => {
    expect(folded.chapter.get(k1)).toBe(4);
    expect(folded.perSub.get(k1)).toEqual(new Map([["Piaget", 3], ["Gender", 1]]));
    expect(folded.hardChapter.get(k1)).toBe(1);
    expect(folded.perYear.get(k1)?.get("*\t2024")).toBe(2);
    expect(folded.maxYear.get(k1)).toBe(2026);
    expect(folded.classes.get(k1)?.get("EASY")).toBe(2);
  });

  it("does not change the input or a chapter without also-exams", () => {
    expect(live.chapter.get(k1)).toBe(2);
    const k2 = liveKey(P2, CDP, "Child Development");
    expect(folded.chapter.get(k2)).toBe(2);
  });
});

describe("notes:lint checks every also-exam", () => {
  const note = {
    subtopicName: "Piaget",
    title: "Piaget",
    oneLineDefinition: "x",
    whyItMatters: "x",
    concepts: [{ kind: "reference", slug: "k", name: "K", definition: "d", table: { columns: ["a", "b"], rows: [{ cells: ["1", "2"] }] }, pyqExampleId: "q2", practiceSet: [], traps: [] }],
  } as unknown as SubtopicNote;
  const snap = (withP2Subtopic: boolean): LintSnapshot => ({
    examId: new Map([[P1, "e1"], [P2, "e2"]]),
    subjectId: new Map([["e1|" + CDP, "s1"], ["e2|" + CDP, "s2"]]),
    chapterId: new Map([["s1|Child Development", "c1"], ["s2|Child Development", "c2"]]),
    subtopicId: new Map([["c1|Piaget", "t1"], ...(withP2Subtopic ? ([["c2|Piaget", "t2"]] as [string, string][]) : [])]),
    questions: new Map([["q2", { id: "q2", visibility: "PUBLIC", subtopic_id: "t2", text: "A Paper II question" }]]),
    tagsBySlug: new Map([["s", [{ concept_slug: "k", question_id: "q2" }]]]),
  });
  const ref: NoteRef = { path: "ctet-cdp/child-development/s", subtopicSlug: "s", exam: P1, alsoExams: [P2], subject: CDP, chapter: "Child Development", note };
  const errors = (s: LintSnapshot) => checkNotes([ref], s).filter((i) => i.severity === "error").map((i) => i.message);

  it("passes when the also-exam has the same chapter and subtopic, and accepts a featured row from it", () => {
    expect(errors(snap(true))).toEqual([]);
  });

  it("fails when the also-exam lacks the subtopic", () => {
    expect(errors(snap(false)).some((m) => m.includes(P2) && m.includes("Piaget"))).toBe(true);
  });
});
