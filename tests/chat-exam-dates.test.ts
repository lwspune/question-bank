/**
 * V and exam dates (2026-12-21): "when are cbse class 12 boards" got "I don't
 * have the dates", and "how many days do i have" got "I can't see today's date",
 * while exam_sittings held the dates all along.
 */
import { describe, it, expect } from "vitest";
import { examDatesText, examDatesTool, istTodayLine } from "@/lib/chat/examDates";
import type { SittingEntry } from "@/lib/exam/calendar";
import type { ChapterSearchRow } from "@/lib/chat/chapterSearch";

// 21 Dec 2026, 22:00 IST (16:30 UTC): still the 21st in India.
const NOW = new Date("2026-12-21T16:30:00Z");

function sitting(exam: string, sittingId: string, label: string, date: string, official = false): SittingEntry {
  return { exam: exam as SittingEntry["exam"], sitting: sittingId, label, date, official, source: "pattern", sourceUrl: official ? "https://x.example" : null };
}

const CALENDAR: SittingEntry[] = [
  sitting("cbse-12", "2026", "CBSE Class 12 boards 2026", "2026-02-17", true),
  sitting("cbse-12", "2027", "CBSE Class 12 boards 2027", "2027-02-17"),
  sitting("jee-mains", "2027-Jan", "JEE Main 2027 (January)", "2027-01-20", true),
  sitting("jee-mains", "2027-Apr", "JEE Main 2027 (April)", "2027-04-01"),
  sitting("jee-mains", "2027-Jul", "JEE Main 2027 (July)", "2027-07-01"),
  sitting("nda", "2026-II", "NDA 2026 (II)", "2026-12-22", true),
];

function row(examSlug: string, examName: string): ChapterSearchRow {
  return { examSlug, examName, subjectSlug: "s", subjectName: "S", chapterSlug: "c", chapterName: "C", questionCount: 5, practiceOnly: false };
}
const ROWS = [row("cbse-12", "CBSE Class 12"), row("cbse-10", "CBSE Class 10"), row("jee-mains", "JEE Mains"), row("nda", "NDA")];

describe("today, as V is told it", () => {
  it("is the India date", () => {
    expect(istTodayLine(NOW)).toBe("Today is Monday 21 December 2026 (India time).");
    expect(istTodayLine(new Date("2026-12-21T19:00:00Z"))).toBe("Today is Tuesday 22 December 2026 (India time).");
  });
});

describe("examDatesText", () => {
  it("gives the next sitting with its count of days, and says expected", () => {
    const t = examDatesText([{ slug: "cbse-12", name: "CBSE Class 12" }], CALENDAR, NOW);
    expect(t).toContain("CBSE Class 12 boards 2027: Wednesday 17 February 2027, 58 days from today (expected: not announced yet).");
    expect(t).not.toContain("boards 2026");
  });

  it("gives at most the next two sittings, an announced one marked so", () => {
    const t = examDatesText([{ slug: "jee-mains", name: "JEE Mains" }], CALENDAR, NOW);
    expect(t).toContain("JEE Main 2027 (January): Wednesday 20 January 2027, 30 days from today (announced).");
    expect(t).toContain("JEE Main 2027 (April)");
    expect(t).not.toContain("(July)");
  });

  it("says tomorrow", () => {
    expect(examDatesText([{ slug: "nda", name: "NDA" }], CALENDAR, NOW)).toContain("NDA 2026 (II): Tuesday 22 December 2026, tomorrow (announced).");
  });

  it("says when no date is known", () => {
    expect(examDatesText([{ slug: "cbse-10", name: "CBSE Class 10" }], CALENDAR, NOW)).toContain(
      "CBSE Class 10: no upcoming date on our calendar yet. Say you do not have it, and that the board's website announces it."
    );
  });

  it("tells V to use these numbers, never its own", () => {
    expect(examDatesText([{ slug: "nda", name: "NDA" }], CALENDAR, NOW).split("\n")[0]).toBe(
      "Today is Monday 21 December 2026 (India time). Use these dates and day counts as given; never work out a count yourself."
    );
  });
});

describe("the exam_dates tool", () => {
  const tool = (profileExamSlugs: string[] = []) =>
    examDatesTool({ loadCalendar: async () => CALENDAR, loadChapters: async () => ROWS, profileExamSlugs, now: () => NOW });

  it("finds the exam the student named", async () => {
    expect(await tool().run({ exam: "cbse class 12" })).toContain("CBSE Class 12 boards 2027");
  });

  it("uses the profile's exams when none is named", async () => {
    const t = await tool(["jee-mains", "nda"]).run({});
    expect(t).toContain("JEE Main 2027 (January)");
    expect(t).toContain("NDA 2026 (II)");
  });

  it("asks which exam when the name fits several", async () => {
    expect(await tool().run({ exam: "cbse" })).toMatch(/^That fits CBSE Class 12 or CBSE Class 10\. Ask which one they mean\.$/);
  });

  it("asks for the exam when there is none to go on", async () => {
    expect(await tool().run({})).toBe("No exam was given and their profile lists none. Ask which exam they mean.");
  });

  it("says so when the calendar cannot be read", async () => {
    const t = examDatesTool({ loadCalendar: async () => Promise.reject(new Error("down")), loadChapters: async () => ROWS, profileExamSlugs: [], now: () => NOW });
    expect(await t.run({ exam: "nda" })).toBe("The exam dates are unavailable right now. Say you cannot check the date at the moment.");
  });
});
