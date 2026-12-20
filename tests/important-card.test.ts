/**
 * The Top 10 important questions card on a PYQs chapter page
 * (IMPORTANT_QUESTIONS_SPEC.md, trial: MH HSC 12). The card shows the plan's
 * Top 10 as questions only: stem, how often the board asked it, its marks.
 */
import { describe, it, expect } from "vitest";
import {
  IMPORTANT_CARD_EXAMS,
  showsImportantCard,
  importantAskedLine,
  importantCardRows,
  importantCardHeading,
  cardStem,
} from "@/lib/questions/importantCard";
import { homeworkDayView } from "@/lib/homework/dayView";

describe("the trial switch", () => {
  it("is the four board exams of the 2026-12-20 widening", () => {
    expect(IMPORTANT_CARD_EXAMS).toEqual(["mh-hsc-12", "cbse-12", "cbse-10", "mh-ssc-10"]);
    for (const on of IMPORTANT_CARD_EXAMS) expect(showsImportantCard(on)).toBe(true);
    for (const other of ["nda", "jee-mains", "up-board-12", "mh-sb-11"]) expect(showsImportantCard(other)).toBe(false);
  });
});

describe("importantAskedLine", () => {
  it("a repeat: the count, then the sittings with month and year", () => {
    expect(importantAskedLine("Asked 3 times: Feb 2024, Feb 2026, Jun 2026")).toBe(
      "Asked 3 times · Feb 2024, Feb 2026, Jun 2026"
    );
  });

  it("a type: says the type was asked, and drops the plan's This one", () => {
    expect(
      importantAskedLine("This type asked 5 times: Mar 2018, Mar 2022, Feb 2024, Jun 2025, Jun 2026. This one: Jun 2026")
    ).toBe("This type asked 5 times · Mar 2018, Mar 2022, Feb 2024, Jun 2025, Jun 2026");
  });

  it("asked once, as one of a type: the type's count first, then this one's sitting", () => {
    expect(importantAskedLine("Asked once: Jul 2024 (same type asked 4 times)")).toBe(
      "This type asked 4 times · this one Jul 2024"
    );
  });

  it("asked once on its own", () => {
    expect(importantAskedLine("Asked once: Mar 2019")).toBe("Asked once · Mar 2019");
  });

  it("an empty or unknown note gives no line rather than the raw text", () => {
    expect(importantAskedLine("")).toBeNull();
    expect(importantAskedLine("something else")).toBeNull();
  });
});

describe("cardStem", () => {
  it("drops images: the card shows no pictures", () => {
    expect(cardStem("Find \\(x\\).\n![figure](https://x/y.png)\nGiven the figure")).toBe("Find \\(x\\).\n\nGiven the figure");
  });

  it("keeps maths and tables for the renderer", () => {
    const t = "Use the table.\n| a | b |\n|---|---|\n| 1 | 2 |";
    expect(cardStem(t)).toBe(t);
  });
});

const slot = (note: string, ids: string[], texts?: string[], imageUrl: string | null = null) => ({
  note,
  questions: ids.map((id, i) => ({ id, text: texts?.[i] ?? `Stem ${id}`, imageUrl })),
});

describe("importantCardRows", () => {
  it("keeps the plan's order, numbers from 1, and carries asked + marks", () => {
    const rows = importantCardRows(
      [slot("Asked 2 times: Mar 2017, Jun 2025", ["a"]), slot("This type asked 3 times: Mar 2019, Jul 2024, Jun 2025. This one: Jun 2025", ["b"])],
      { a: "3 marks", b: "1 mark" }
    );
    expect(rows).toEqual([
      { n: 1, stem: "Stem a", asked: "Asked 2 times · Mar 2017, Jun 2025", marks: "3 marks", figure: false, options: [], context: null },
      { n: 2, stem: "Stem b", asked: "This type asked 3 times · Mar 2019, Jul 2024, Jun 2025", marks: "1 mark", figure: false, options: [], context: null },
    ]);
  });

  it("flags a question whose figure the card leaves out (its image, or one inside the stem)", () => {
    const rows = importantCardRows(
      [
        slot("Asked 2 times: Mar 2017, Jun 2025", ["a"], ["Express the following switching circuit:"], "https://x/c.png"),
        slot("Asked 2 times: Mar 2017, Jun 2025", ["b"], ["See the circuit.\n![c](https://x/d.png)"]),
        slot("Asked 2 times: Mar 2017, Jun 2025", ["c"]),
      ],
      {}
    );
    expect(rows.map((r) => r.figure)).toEqual([true, true, false]);
  });

  it("an MCQ row carries its options, label and text only: never which one is right (owner, 2026-12-07)", () => {
    const [row] = importantCardRows(
      [
        {
          note: "Asked 2 times: Feb 2025, Jun 2026",
          questions: [
            {
              id: "m",
              text: "If A = {1, 2} then which of the following is not true?",
              format: "mcq" as const,
              options: [
                { label: "A", text: "1 is in A", isCorrect: false, imageUrl: null },
                { label: "B", text: "3 is in A", isCorrect: true, imageUrl: null },
              ],
            },
          ],
        },
      ],
      {}
    );
    expect(row.options).toEqual([
      { label: "A", text: "1 is in A" },
      { label: "B", text: "3 is in A" },
    ]);
    expect(JSON.stringify(row)).not.toMatch(/isCorrect|is_correct/);
    for (const o of row.options) expect(Object.keys(o).sort()).toEqual(["label", "text"]);
  });

  it("a written question has no options", () => {
    const [row] = importantCardRows(
      [{ note: "Asked 2 times: Mar 2017, Jun 2025", questions: [{ id: "w", text: "Derive.", format: "subjective" as const, options: [] }] }],
      {}
    );
    expect(row.options).toEqual([]);
  });

  it("an option drawn as a picture counts as a figure the card leaves out", () => {
    const [row] = importantCardRows(
      [
        {
          note: "Asked 2 times: Mar 2017, Jun 2025",
          questions: [
            {
              id: "p",
              text: "Which graph is right?",
              format: "mcq" as const,
              options: [{ label: "A", text: "", isCorrect: false, imageUrl: "https://x/a.png" }],
            },
          ],
        },
      ],
      {}
    );
    expect(row.figure).toBe(true);
  });

  it("shows the shared passage a question refers to (2026-12-20: 'the above two resistors' read as unfinished)", () => {
    const passage = "Study the circuit in which two resistors X and Y of \\(3\\,\\Omega\\) and \\(6\\,\\Omega\\) are joined in series.";
    const [row] = importantCardRows(
      [
        {
          note: "Asked 2 times: Mar 2017, Jun 2025",
          questions: [{ id: "c", text: "Draw the above two resistors in parallel.", context: passage }],
        },
      ],
      {}
    );
    expect(row.context).toBe(passage);
    expect(row.stem).toBe("Draw the above two resistors in parallel.");
  });

  it("reads the passage where the page puts it: on the slot, cleared from the question (homeworkDayView)", () => {
    const items = [{ questionId: "c", position: 1, sub: 1, chapter: "Electricity", note: "Asked 2 times: Mar 2017, Jun 2025" }];
    const view = homeworkDayView(items, [{ id: "c", text: "Draw the above two resistors in parallel.", context: "Study the circuit." }]);
    if (!view.ok) throw new Error("view");
    const [row] = importantCardRows(view.slots, {});
    expect(row.context).toBe("Study the circuit.");
  });

  it("a picture in the slot's passage counts as a figure", () => {
    const [row] = importantCardRows(
      [{ note: "Asked 2 times: Mar 2017, Jun 2025", passage: "Study the circuit.\n![c](https://x/c.png)", questions: [{ id: "c", text: "Find I.", context: null }] }],
      {}
    );
    expect(row.context).toBe("Study the circuit.");
    expect(row.figure).toBe(true);
  });

  it("a passage loses its images like the stem, and a picture in it counts as a figure", () => {
    const [row] = importantCardRows(
      [
        {
          note: "Asked 2 times: Mar 2017, Jun 2025",
          questions: [{ id: "c", text: "Find the current.", context: "Study the circuit.\n![circuit](https://x/c.png)" }],
        },
      ],
      {}
    );
    expect(row.context).toBe("Study the circuit.");
    expect(row.figure).toBe(true);
  });

  it("a passage that is empty, blank or only a picture is no passage", () => {
    const rows = importantCardRows(
      ["", "   ", "![fig](https://x/f.png)"].map((context, i) => ({
        note: "Asked 2 times: Mar 2017, Jun 2025",
        questions: [{ id: `q${i}`, text: `Stem ${i}`, context }],
      })),
      {}
    );
    expect(rows.map((r) => r.context)).toEqual([null, null, null]);
    expect(rows.map((r) => r.figure)).toEqual([false, false, true]);
  });

  it("a question with no printed marks has none", () => {
    expect(importantCardRows([slot("Asked 2 times: Mar 2017, Jun 2025", ["a"])], {})[0].marks).toBeNull();
  });

  it("a case study's parts: the first part's stem and marks", () => {
    const [row] = importantCardRows([slot("Asked 2 times: Mar 2017, Jun 2025", ["a", "b"], ["Part one", "Part two"])], {
      a: "2 marks",
      b: "2 marks",
    });
    expect(row.stem).toBe("Part one");
    expect(row.marks).toBe("2 marks");
  });

  it("never more than ten rows", () => {
    const many = Array.from({ length: 13 }, (_, i) => slot("Asked 2 times: Mar 2017, Jun 2025", [`q${i}`]));
    const rows = importantCardRows(many, {});
    expect(rows).toHaveLength(10);
    expect(rows.map((r) => r.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it("skips a slot with no question", () => {
    expect(importantCardRows([{ note: "Asked 2 times: Mar 2017, Jun 2025", questions: [] }], {})).toEqual([]);
  });
});

describe("importantCardHeading", () => {
  it("says Top 10, or Top N when the plan has fewer", () => {
    expect(importantCardHeading(10)).toBe("Top 10 important questions");
    expect(importantCardHeading(7)).toBe("Top 7 important questions");
  });
});
