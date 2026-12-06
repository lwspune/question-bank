import { describe, expect, it } from "vitest";
import { buildRimcReportHtml, lostByChapter, type RimcReportInput } from "@/lib/scoreCalc/rimcReportHtml";

const input = (over: Partial<RimcReportInput> = {}): RimcReportInput => ({
  head: "",
  studentName: "Aarav <S>",
  code: "D",
  generatedOn: "6 December 2026",
  total: 238,
  max: 400,
  allPassed: true,
  papers: [
    { key: "gk", label: "General Knowledge", marks: 52, max: 75, pass: 38, passed: true, checked: 75, rows: 75, exact: true },
    { key: "maths", label: "Mathematics", marks: 115, max: 200, pass: 100, passed: true, checked: 30, rows: 30, exact: false },
    { key: "english", label: "English", marks: 71, max: 125, pass: 62.5, passed: true, checked: 54, rows: 54, exact: false },
  ],
  gkLost: [
    {
      own: 12,
      given: "B",
      answer: "C",
      chapter: "Current Affairs",
      view: { id: "q1", number: 23, text: "How many medals did India win at the 2026 Commonwealth Games ?", context: null, imageUrl: null, options: [{ label: "C", text: "39", imageUrl: null }], answer: "C", solution: "India won 39 medals." },
    },
  ],
  writtenLost: [
    {
      paper: "Mathematics",
      label: "Q.7",
      marks: 5,
      lost: 2.5,
      check: "P",
      finalAnswer: "911.25 (about 911)",
      chapter: "Simple and Compound Interest",
      view: { id: "q2", text: "The population of a village ...", context: null, imageUrl: null, solution: "So, the answer is 911.25." },
    },
  ],
  standing: null,
  ...over,
});

describe("RIMC full report", () => {
  it("adds up the marks lost by topic, biggest first", () => {
    expect(
      lostByChapter([
        { chapter: "A", lost: 1 },
        { chapter: "B", lost: 5 },
        { chapter: "A", lost: 2.5 },
      ]),
    ).toEqual([
      { chapter: "B", lost: 5 },
      { chapter: "A", lost: 3.5 },
    ]);
  });

  it("prints the scores, the pass check and each lost question by the student's own number", () => {
    const html = buildRimcReportHtml(input());
    expect(html).toContain("238");
    expect(html).toContain("/ 400");
    expect(html).toContain("pass mark 38");
    expect(html).toContain("GK Q12"); // their booklet's number, not code D's 23
    expect(html).toContain("India won 39 medals.");
    expect(html).toContain("911.25 (about 911)");
    expect(html).toContain("Simple and Compound Interest");
  });

  it("escapes the student's name", () => {
    const html = buildRimcReportHtml(input());
    expect(html).toContain("Aarav &lt;S&gt;");
    expect(html).not.toContain("Aarav <S>");
  });

  it("says plainly which papers are estimates and names no price or pass", () => {
    const html = buildRimcReportHtml(input());
    expect(html).toMatch(/estimate/i);
    expect(html).not.toMatch(/₹|Rs\.?\s?\d|Premium|Practice Pass/);
  });

  it("shows how others scored only when there are enough students", () => {
    expect(buildRimcReportHtml(input())).not.toContain("students who checked");
    const html = buildRimcReportHtml(input({ standing: { students: 120, shown: true, below: 90, bands: [0, 0, 0, 0, 0, 30, 40, 30, 20, 0] } }));
    expect(html).toContain("120 students who checked");
  });
});
