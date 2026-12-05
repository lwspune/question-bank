/**
 * One chapter bar: right · wrong · seen · not done (owner, 2026-12-05). Before
 * it, the PYQs exam page drew each chapter's MARKS SHARE as a bar, so
 * Vocabulary showed full at 1/333 done. Widths are shares of the chapter's
 * question count; "seen" is an answer with no verdict (a written or numeric
 * reveal, or a solution opened without a pick, migration 0313). Pure.
 */
import { describe, expect, it } from "vitest";
import { resultSegments } from "@/lib/pyqs/resultBar";

const sum = (s: ReturnType<typeof resultSegments>) => s.right + s.wrong + s.seen;

describe("resultSegments", () => {
  it("is an empty bar and 'Not started' when nothing is answered", () => {
    const s = resultSegments({ count: 120, answered: 0, graded: 0, right: 0 });
    expect(s).toMatchObject({ right: 0, wrong: 0, seen: 0, started: false });
    expect(s.label).toBe("Not started: 0 of 120 done");
  });

  it("splits the answered share into right, wrong and seen", () => {
    const s = resultSegments({ count: 100, answered: 50, graded: 40, right: 30 });
    expect(s).toMatchObject({ right: 30, wrong: 10, seen: 10, started: true });
    expect(s.label).toBe("50 of 100 done: 30 right, 10 wrong, 10 seen without a mark");
  });

  it("fills the bar when everything is right", () => {
    const s = resultSegments({ count: 40, answered: 40, graded: 40, right: 40 });
    expect(s).toMatchObject({ right: 100, wrong: 0, seen: 0 });
    expect(s.label).toBe("40 of 40 done: 40 right");
  });

  it("caps answered at the count (questions can leave the bank)", () => {
    const s = resultSegments({ count: 10, answered: 14, graded: 12, right: 9 });
    expect(sum(s)).toBeLessThanOrEqual(100);
    expect(s.label.startsWith("10 of 10 done")).toBe(true);
  });

  it("shows only seen when nothing was graded", () => {
    const s = resultSegments({ count: 20, answered: 5, graded: 0, right: 0 });
    expect(s).toMatchObject({ right: 0, wrong: 0, seen: 25 });
    expect(s.label).toBe("5 of 20 done: 5 seen without a mark");
  });

  it("gives a single answer in 333 a visible sliver", () => {
    const s = resultSegments({ count: 333, answered: 1, graded: 1, right: 0 });
    expect(s.wrong).toBe(2);
    expect(s.right).toBe(0);
  });

  it("never adds past 100 once tiny segments are widened", () => {
    const s = resultSegments({ count: 333, answered: 333, graded: 333, right: 332 });
    expect(sum(s)).toBe(100);
    expect(s.wrong).toBe(2);
  });

  it("treats inconsistent counts safely (right > graded > answered)", () => {
    const s = resultSegments({ count: 10, answered: 3, graded: 5, right: 7 });
    expect(s).toMatchObject({ right: 30, wrong: 0, seen: 0 });
  });

  it("handles a chapter of zero questions", () => {
    const s = resultSegments({ count: 0, answered: 0, graded: 0, right: 0 });
    expect(sum(s)).toBe(0);
  });
});
