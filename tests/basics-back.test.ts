/** Back to basics on Home (owner, 2026-12-30, lib/basics/back): the ideas a student missed and has not yet shown they know. */
import { describe, expect, it } from "vitest";
import { backConcept, backHref, backLine, backList, groupBack, homeBack, type BackPick } from "@/lib/basics/back";

const p = (concept: string, correct: boolean | null, day: string, time = "10:00"): BackPick => ({
  concept,
  correct,
  day,
  at: `${day}T${time}:00.000Z`,
});

describe("backList", () => {
  it("lists an idea after a miss", () => {
    expect(backList([p("a/x", false, "2026-12-28")])).toEqual([{ concept: "a/x", missedDay: "2026-12-28", missedAt: "2026-12-28T10:00:00.000Z", rightDays: [] }]);
  });
  it("keeps it after one right day, however many that day", () => {
    const got = backList([p("a/x", false, "2026-12-28"), p("a/x", true, "2026-12-28", "11:00"), p("a/x", true, "2026-12-28", "12:00")]);
    expect(got[0].rightDays).toEqual(["2026-12-28"]);
  });
  it("drops it once right on two different days", () => {
    expect(backList([p("a/x", false, "2026-12-26"), p("a/x", true, "2026-12-27"), p("a/x", true, "2026-12-29")])).toEqual([]);
  });
  it("a new miss starts it again", () => {
    const got = backList([p("a/x", true, "2026-12-26"), p("a/x", true, "2026-12-27"), p("a/x", false, "2026-12-29")]);
    expect(got).toHaveLength(1);
    expect(got[0].rightDays).toEqual([]);
  });
  it("ignores skips and ideas never missed, newest miss first, whatever order the rows come in", () => {
    const got = backList([p("b/y", true, "2026-12-27"), p("c/z", null, "2026-12-27"), p("a/x", false, "2026-12-26"), p("d/w", false, "2026-12-29")].reverse());
    expect(got.map((g) => g.concept)).toEqual(["d/w", "a/x"]);
  });
});

describe("what the row says", () => {
  const item = (missedDay: string, rightDays: string[] = []) => ({ concept: "a/x", missedDay, missedAt: "", rightDays });
  it("in plain words, by the day in India", () => {
    expect(backLine(item("2026-12-30"), "2026-12-30")).toBe("Missed today");
    expect(backLine(item("2026-12-29"), "2026-12-30")).toBe("Missed yesterday");
    expect(backLine(item("2026-12-20"), "2026-12-30")).toBe("Missed on 20 Dec");
    expect(backLine(item("2026-12-20", ["2026-12-30"]), "2026-12-30")).toBe("Right once. Try it again tomorrow");
    expect(backLine(item("2026-12-20", ["2026-12-27"]), "2026-12-30")).toBe("Right once. Once more and it leaves this list");
  });
});

describe("groupBack and homeBack", () => {
  const names = new Map([
    ["a/x", { name: "X", chapterId: "c1", chapter: "Matrices", place: "NDA Mathematics" }],
    ["a/y", { name: "Y", chapterId: "c1", chapter: "Matrices", place: "NDA Mathematics" }],
    ["a/z", { name: "Z", chapterId: "c1", chapter: "Matrices", place: "NDA Mathematics" }],
    ["b/x", { name: "BX", chapterId: "c2", chapter: "Trig", place: "NDA Mathematics" }],
    ["c/x", { name: "CX", chapterId: "c3", chapter: "Waves", place: "NDA Physics" }],
  ]);
  const list = backList(["a/x", "b/x", "a/y", "a/z", "c/x", "gone/x"].map((c, i) => p(c, false, `2026-12-${28 - i}`)));
  it("groups by chapter, newest first, and leaves out an idea with no live name", () => {
    const g = groupBack(list, names);
    expect(g.map((c) => [c.chapter, c.ideas.map((i) => i.name)])).toEqual([
      ["Matrices", ["X", "Y", "Z"]],
      ["Trig", ["BX"]],
      ["Waves", ["CX"]],
    ]);
  });
  it("Home shows two ideas a chapter and two chapters, and counts the rest", () => {
    const h = homeBack(groupBack(list, names));
    expect(h.chapters.map((c) => [c.chapter, c.ideas.length])).toEqual([
      ["Matrices", 2],
      ["Trig", 1],
    ]);
    expect(h.total).toBe(5);
    expect(h.more).toBe(2);
  });
});

describe("the idea's address", () => {
  it("round trips, and refuses anything else", () => {
    expect(backHref("properties-of-determinants/the-adjoint")).toBe("/me/basics/properties-of-determinants/the-adjoint");
    expect(backConcept("properties-of-determinants", "the-adjoint")).toBe("properties-of-determinants/the-adjoint");
    expect(backConcept("../x", "y")).toBeNull();
    expect(backConcept("a b", "y")).toBeNull();
  });
});
