import { describe, expect, it } from "vitest";
import { phoneShownChapters } from "@/lib/exam/chapterFold";

// /exams/<slug> on a phone (UI audit wave 2, 2026-12-23): a subject's chapter
// list shows six and "Show all" only when folding hides at least three, so a
// tap never reveals just one or two rows.
describe("phoneShownChapters", () => {
  it("shows every chapter up to 8", () => {
    expect(phoneShownChapters(0)).toBe(0);
    expect(phoneShownChapters(5)).toBe(5);
    expect(phoneShownChapters(8)).toBe(8);
  });

  it("shows 6 above 8", () => {
    expect(phoneShownChapters(9)).toBe(6);
    expect(phoneShownChapters(16)).toBe(6);
  });
});
