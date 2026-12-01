/**
 * The question page's remaining agreed parts (QUESTION_PAGES_SPEC.md section 6,
 * owner 2026-12-01): the most-picked wrong option, the subtopic's weight, the
 * paper line, the concept-traps fallback and the chapter page's "more questions"
 * list. Pure. Each part is left off when its data cannot back it.
 */
import { describe, it, expect } from "vitest";
import {
  WRONG_PICK_MIN,
  topWrongPick,
  wrongPickLine,
  SUBTOPIC_WEIGHT_MIN,
  subtopicWeightLine,
  paperLine,
  paperLinks,
  TRAPS_MAX,
  pickTraps,
  moreQuestionLinks,
} from "@/lib/questionPages/extras";

describe("topWrongPick", () => {
  const key = ["A"];

  it("names the wrong option most students pick, from 5 wrong picks", () => {
    expect(WRONG_PICK_MIN).toBe(5);
    expect(topWrongPick([{ label: "B", n: 4 }, { label: "C", n: 1 }], key)).toBe("B");
    expect(topWrongPick([{ label: "B", n: 3 }, { label: "C", n: 1 }], key)).toBeNull();
  });

  it("says nothing unless one option clearly has the most", () => {
    // 4 vs 3: no clear leader.
    expect(topWrongPick([{ label: "B", n: 4 }, { label: "C", n: 3 }], key)).toBeNull();
    // Under half of the wrong picks: spread out, no single mistake to name.
    expect(topWrongPick([{ label: "B", n: 4 }, { label: "C", n: 2 }, { label: "D", n: 2 }, { label: "E", n: 1 }], key)).toBeNull();
    expect(topWrongPick([{ label: "B", n: 6 }, { label: "C", n: 3 }], key)).toBe("B");
  });

  it("never counts the key as a wrong pick", () => {
    expect(topWrongPick([{ label: "A", n: 9 }, { label: "B", n: 5 }], key)).toBe("B");
    expect(topWrongPick([{ label: "A", n: 9 }], key)).toBeNull();
  });

  it("reads as one plain sentence", () => {
    expect(wrongPickLine("B")).toBe("Most students who miss this pick B.");
  });
});

describe("subtopicWeightLine", () => {
  const w = { marksPerPaper: 12, paperMarks: 300 };

  it("splits the chapter's marks by the subtopic's share, from 10 questions", () => {
    expect(SUBTOPIC_WEIGHT_MIN).toBe(10);
    expect(subtopicWeightLine({ subtopicName: "Ellipse", subtopicCount: 50, chapterCount: 200, chapterWeight: w })).toBe(
      "Ellipse: about 3 marks a paper (1%)"
    );
  });

  it("is left off under 10 questions, with no chapter weight, or with an empty chapter", () => {
    expect(subtopicWeightLine({ subtopicName: "Ellipse", subtopicCount: 9, chapterCount: 200, chapterWeight: w })).toBeNull();
    expect(subtopicWeightLine({ subtopicName: "Ellipse", subtopicCount: 50, chapterCount: 200, chapterWeight: null })).toBeNull();
    expect(subtopicWeightLine({ subtopicName: "Ellipse", subtopicCount: 50, chapterCount: 0, chapterWeight: w })).toBeNull();
  });

  it("says under 1 mark rather than rounding to zero", () => {
    expect(subtopicWeightLine({ subtopicName: "Parabola", subtopicCount: 10, chapterCount: 400, chapterWeight: w })).toBe(
      "Parabola: under 1 mark a paper (under 1%)"
    );
  });
});

describe("paperLine and paperLinks", () => {
  it("names the question's place in its paper", () => {
    expect(paperLine({ questionNumber: "62", examDisplay: "JEE Mains", sitting: "28 Jan 2026 Shift 2", year: 2026 })).toBe(
      "Q62 of the JEE Mains 28 Jan 2026 Shift 2 paper"
    );
    expect(paperLine({ questionNumber: "Q. 19", examDisplay: "MH HSC 12", sitting: "March", year: 2023 })).toBe(
      "Q19 of the MH HSC 12 March 2023 paper"
    );
    expect(paperLine({ questionNumber: null, examDisplay: "SSC CGL", sitting: null, year: 2025 })).toBe("From the SSC CGL 2025 paper");
  });

  it("offers a mock paper to read and to sit, a board paper to read", () => {
    expect(paperLinks("/mock/jee-main-2026-jan-28-s2")).toEqual({
      read: "/mock/jee-main-2026-jan-28-s2/paper",
      mock: "/mock/jee-main-2026-jan-28-s2",
    });
    expect(paperLinks("/question-papers/mh-hsc-12/chemistry/march-2023")).toEqual({
      read: "/question-papers/mh-hsc-12/chemistry/march-2023",
      mock: null,
    });
    expect(paperLinks(null)).toBeNull();
  });
});

describe("pickTraps", () => {
  const traps = new Map([
    ["sub-a/c1", { href: "/notes/x/y/sub-a#c1", traps: [{ title: "T1", body: "b1" }, { title: "T2", body: "b2" }] }],
    ["sub-a/c2", { href: "/notes/x/y/sub-a#c2", traps: [{ title: "T1", body: "dup" }, { title: "T3", body: "b3" }] }],
  ]);

  it("takes at most two traps from the tagged concepts, each linking its concept", () => {
    expect(TRAPS_MAX).toBe(2);
    expect(pickTraps([{ subtopicSlug: "sub-a", conceptSlug: "c1" }], traps)).toEqual([
      { title: "T1", body: "b1", href: "/notes/x/y/sub-a#c1" },
      { title: "T2", body: "b2", href: "/notes/x/y/sub-a#c1" },
    ]);
  });

  it("takes one from each concept first, skips a repeated title and an unknown concept", () => {
    expect(
      pickTraps(
        [
          { subtopicSlug: "sub-z", conceptSlug: "nope" },
          { subtopicSlug: "sub-a", conceptSlug: "c2" },
          { subtopicSlug: "sub-a", conceptSlug: "c1" },
        ],
        traps
      ).map((t) => t.title)
    ).toEqual(["T1", "T2"]);
    expect(pickTraps([], traps)).toEqual([]);
  });
});

describe("moreQuestionLinks", () => {
  const chapterHref = "/questions/ssc-cgl/english/grammar";
  const pool = [
    { id: "aaaaaaaa-0000-4000-8000-000000000001", stem: "Old one", pyq_year: 2024, question_number: "3" },
    { id: "bbbbbbbb-0000-4000-8000-000000000002", stem: "Shown already", pyq_year: 2025, question_number: "1" },
    { id: "cccccccc-0000-4000-8000-000000000003", stem: "Newest", pyq_year: 2025, question_number: "2" },
  ];

  it("lists the chapter's page questions the page does not already show, newest first", () => {
    const got = moreQuestionLinks(pool, new Set(["bbbbbbbb-0000-4000-8000-000000000002"]), chapterHref);
    expect(got.map((l) => l.href)).toEqual([`${chapterHref}/newest-cccccccc`, `${chapterHref}/old-one-aaaaaaaa`]);
    expect(got[0].text).toBe("Newest");
  });
});
