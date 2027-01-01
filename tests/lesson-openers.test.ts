import { describe, expect, it } from "vitest";
import { CHAPTER_MATRIX, PAPERS } from "@/app/guide/cds-maths/_data/matrix.generated";
import { EXAM_MATRIX, EXAM_MATRIX_PAPERS } from "@/app/guide/nda-maths/_data/trends";
import { chapterHistory, historyChart, historyPoints } from "@/lib/lessons/chapterHistory";
import { LESSON_OPENERS, LESSON_SESSIONS, findSession, sessionsByChapter } from "@/lib/lessons/registry";
import { bankQuestionIds, flattenSession, forwardLabel, presses, sessionMinutes } from "@/lib/lessons/session";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import { slideName } from "@/lib/lessons/slideName";
import type { Slide } from "@/lib/lessons/types";

/**
 * Ten minutes before session 1 (owner, 2026-12-31): why the chapter matters,
 * from the past papers, and a quick check of what it needs.
 */
const papers = Array.from({ length: 12 }, (_, i) => ({ year: 2016 + Math.floor(i / 2), title: `P${i + 1}` }));
const rows = [
  { chapter: "Big", counts: Array(12).fill(20) },
  { chapter: "Up", counts: [2, 4, 5, 5, 4, 6, 7, 8, 9, 9, 10, 27] },
];

describe("a chapter's past papers", () => {
  const up = chapterHistory(rows, papers, "Up");
  it("counts, ranks and averages", () => {
    expect(up).toMatchObject({ average: 8, rank: 2, of: 2, papers: 12, fewest: 2, most: 27 });
    expect(chapterHistory(rows, papers, "Big").rank).toBe(1);
  });
  it("takes the two lowest and two highest papers off for the usual range", () => {
    expect(up.usual).toEqual([4, 9]);
  });
  it("compares the first five papers with the last five", () => {
    expect(up).toMatchObject({ first: 4, last: 13 });
  });
  it("says it in four short lines and never promises the next paper", () => {
    expect(historyPoints(up)).toEqual([
      "About 8 of the 100 questions in a paper.",
      "2nd of 2 chapters by number of questions.",
      "Usually 4 to 9 questions. The fewest was 2, the most 27.",
      "First 5 of these 12 papers: about 4 each. Last 5: about 13 each.",
    ]);
    expect(historyPoints(chapterHistory(rows, papers, "Big")).slice(1)).toEqual([
      "The most asked of 2 chapters.",
      "20 questions in every paper.",
      "First 5 of these 12 papers: about 20 each. Last 5: about 20 each.",
    ]);
  });
  it("counts a rare chapter in all, where an average would say nothing", () => {
    const rare = chapterHistory([...rows, { chapter: "Rare", counts: [0, 0, 1, 0, 1, 0, 0, 3, 1, 0, 0, 1] }], papers, "Rare");
    expect(rare.average).toBe(0.6);
    expect(historyPoints(rare)).toEqual([
      "7 questions in 12 papers. Each paper has 100.",
      "3rd of 3 chapters by number of questions.",
      "Usually 0 to 1 questions. The fewest was 0, the most 3.",
      "First 5 of these papers: 2 in all. Last 5: 5 in all.",
    ]);
  });
  it("names the paper's own size when it is not 100", () => {
    expect(historyPoints(up, 120)[0]).toBe("About 8 of the 120 questions in a paper.");
    const rare = chapterHistory([...rows, { chapter: "Rare", counts: [0, 0, 1, 0, 1, 0, 0, 3, 1, 0, 0, 1] }], papers, "Rare");
    expect(historyPoints(rare, 120)[0]).toBe("7 questions in 12 papers. Each paper has 120.");
  });
  it("draws one bar a paper to one scale, with labels that fit", () => {
    const p = historyChart(up);
    const tall = p.shapes.flatMap((s) => (s.type === "poly" ? [s.at[2][1] - s.at[0][1]] : []));
    expect(tall).toHaveLength(12);
    expect(tall[11] / tall[0]).toBeCloseTo(27 / 2, 5);
    expect(labelsThatDoNotFit(p)).toEqual([]);
    const years = p.shapes.flatMap((s) => (s.type === "words" && /^20/.test(s.text) ? [s.text] : []));
    expect(years).toEqual(["2017", "2019", "2021"]);
  });
  it("refuses a chapter the papers do not have", () => {
    expect(() => chapterHistory(rows, papers, "None")).toThrow(/None/);
  });
});

const check: Slide = { kind: "check", skill: "Roots", prompt: "p", answer: "a", reminder: "r", more: "m" };
describe("a quick check slide", () => {
  it("opens the answer, then the reminder", () => {
    expect(presses(check)).toBe(2);
    const flat = [{ slide: check, stage: { id: "ready" as const, minutes: 8, slides: [check] } }];
    expect([0, 1, 2].map((shown) => forwardLabel(flat, { index: 0, shown }))).toEqual(["Show answer", "Show reminder", "End of class"]);
    expect(slideName(check, null)).toBe("Quick check: roots");
  });
});

describe.each(LESSON_OPENERS.map((o) => [o.slug, o] as const))("opener %s", (_slug, o) => {
  const slides = flattenSession(o).map((x) => x.slide);
  const checks = slides.flatMap((x) => (x.kind === "check" ? [x] : []));
  it("is ten minutes: why it matters, then what you need", () => {
    expect(o.stages.map((s) => s.id)).toEqual(["why", "ready"]);
    expect(sessionMinutes(o)).toBe(10);
    expect(o.number).toBe(0);
  });
  it("names the paper's real size", () => {
    if (o.exam === "NDA") expect(JSON.stringify(slides[0])).toMatch(/120/);
    if (o.exam === "MHT-CET") expect(JSON.stringify(slides[0])).toMatch(/\b50\b/);
  });
  it("belongs to a chapter with sessions and is found by its slug", () => {
    expect(sessionsByChapter().find((g) => g.opener === o)?.sessions.length).toBeGreaterThan(0);
    expect(findSession(o.slug)).toBe(o);
  });
  it.runIf(o.exam !== "CDS")("goes back only to a chapter of its own exam the class has already met", () => {
    const order = [...new Set(LESSON_SESSIONS.filter((s) => s.exam === o.exam && s.subject === o.subject).map((s) => s.chapter))];
    // Physics may send the class to a Maths chapter: the three subjects run side by side.
    const beside = new Set(LESSON_SESSIONS.filter((s) => s.exam === o.exam && s.subject !== o.subject).map((s) => s.chapter));
    const here = order.indexOf(o.chapter);
    for (const { slide } of flattenSession(o)) {
      const back = slide.kind === "check" && slide.more?.match(new RegExp(`${o.exam} (.+), session \\d`))?.[1];
      if (back && !beside.has(back)) expect(order.slice(0, here), `${o.slug}: ${back}`).toContain(back);
    }
  });
  it("checks four or five skills, each with a reminder, most with a session to go back to", () => {
    expect(checks.length).toBeGreaterThanOrEqual(4);
    expect(checks.length).toBeLessThanOrEqual(5);
    for (const c of checks) {
      expect(c.reminder.length).toBeLessThanOrEqual(150);
      // A skill from the chapter itself is not one it needs first.
      expect(c.more ?? "").not.toContain(`${o.exam} ${o.chapter},`);
    }
    expect(checks.filter((c) => c.more).length).toBeGreaterThanOrEqual(2);
  });
  it("uses no bank question, so nothing in the hour is spoiled", () => {
    expect(bankQuestionIds(o)).toEqual([]);
  });
  it("asks nothing the chapter's own sessions ask", () => {
    const own = LESSON_SESSIONS.filter((s) => s.chapter === o.chapter && s.subject === o.subject && s.exam === o.exam).flatMap(flattenSession);
    const asked = new Set(own.flatMap(({ slide }) => (slide.kind === "try" ? [slide.prompt] : [])));
    expect(checks.filter((c) => asked.has(c.prompt))).toEqual([]);
  });
  it("keeps short points, balanced maths and labels that fit", () => {
    for (const x of slides) {
      if (x.kind === "idea") for (const p of x.points) expect(p.length, p).toBeLessThanOrEqual(130);
      if (x.kind === "idea") expect(x.points.length).toBeLessThanOrEqual(5);
      if ("picture" in x && x.picture) expect(labelsThatDoNotFit(x.picture)).toEqual([]);
    }
    const text = JSON.stringify(slides);
    expect(text.split("\\\\(").length).toBe(text.split("\\\\)").length);
  });
});

it.each(["CDS", "NDA", "MHT-CET"])("opens every %s chapter", (exam) => {
  expect(sessionsByChapter().filter((g) => g.exam === exam && !g.opener).map((g) => g.chapter)).toEqual([]);
});

describe("the paper tables", () => {
  it("still have every paper in order, one count each", () => {
    for (const r of CHAPTER_MATRIX) expect(r.counts, r.chapter).toHaveLength(PAPERS.length);
    for (const r of EXAM_MATRIX) expect(r.counts, r.chapter).toHaveLength(EXAM_MATRIX_PAPERS.length);
    const years = EXAM_MATRIX_PAPERS.map((p) => p.year);
    expect(years).toEqual([...years].sort((a, b) => a - b));
  });
});
