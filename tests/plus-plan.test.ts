/** V+'s plan to the exam (lib/plus/plan.ts): what fits, what does not, and what changes after a thin week. */
import { describe, expect, it } from "vitest";
import type { IdeaCard } from "@/lib/plus/pick";
import { REVISE_DAYS, mondayOf, planLines, planTo, revising } from "@/lib/plus/plan";

// A Friday.
const NOW = new Date("2027-01-01T12:00:00+05:30");
const card = (i: number, o: Partial<IdeaCard> = {}): IdeaCard => ({ idea: `i${String(i).padStart(3, "0")}`, chapterId: `c${i % 3}`, marks: 2 - i / 100, freshLeft: 9, state: "unseen", lastRight: false, lastAt: null, taughtAt: null, ...o });
const CARDS = Array.from({ length: 120 }, (_, i) => card(i));
const plan = (o: Partial<Parameters<typeof planTo>[0]> = {}) => planTo({ cards: CARDS, now: NOW, examOn: "2027-04-16", days: 5, finished: [], ...o });
const at = (d: string) => `${d}T18:00:00+05:30`;

describe("the weeks", () => {
  it("start on Monday, India time", () => {
    expect(mondayOf(NOW)).toBe("2026-12-28");
    expect(mondayOf(new Date("2027-01-03T19:00:00Z"))).toBe("2027-01-04");
  });
  it("keep the last three for revision", () => {
    expect(REVISE_DAYS).toBe(21);
    expect(revising("2027-04-16", new Date("2027-03-25T12:00:00+05:30"))).toBe(false);
    expect(revising("2027-04-16", new Date("2027-03-26T12:00:00+05:30"))).toBe(true);
    expect(revising(null, NOW)).toBe(false);
  });
});

describe("what fits", () => {
  it("gives this week only the days that are left in it", () => {
    expect(plan().thisWeek.map((c) => c.idea)).toEqual(["i000", "i001", "i002"]);
    expect(plan({ days: 2 }).thisWeek).toHaveLength(2);
    // Today's is done.
    expect(plan({ finished: [at("2027-01-01")] }).thisWeek).toHaveLength(2);
    expect(plan({ days: 2, finished: [at("2026-12-29"), at("2026-12-30"), at("2026-12-31")] }).thisWeek).toHaveLength(0);
  });
  it("fills the weeks up to revision, the most useful ideas first, and counts what is left out", () => {
    const p = plan();
    // 4 Jan to 25 Mar: 11 whole weeks, then Monday to Thursday.
    expect(p.later.length).toBe(12);
    expect(p.later[0]).toHaveLength(5);
    expect(p.later[11]).toHaveLength(4);
    expect(p.later[0][0].idea).toBe("i003");
    expect(p.fits).toBe(3 + 55 + 4);
    expect(p.leftOut).toBe(120 - 62);
  });
  it("is this week alone when no date is known, or the date has gone", () => {
    expect(plan({ examOn: null }).later).toEqual([]);
    expect(plan({ examOn: null }).leftOut).toBe(0);
    expect(plan({ examOn: "2026-12-01" }).daysLeft).toBeNull();
  });
  it("opens nothing new in revision", () => {
    const p = plan({ now: new Date("2027-04-05T12:00:00+05:30"), cards: [...CARDS, card(200, { state: "shaky", marks: 0.1 })] });
    expect(p.revise).toBe(true);
    expect(p.thisWeek.map((c) => c.idea)).toEqual(["i200"]);
    expect(p.later).toEqual([]);
  });
});

describe("what it says", () => {
  const first = at("2026-12-10");
  it("says the week so far", () => {
    expect(planLines(plan({ finished: [at("2026-12-29")] }))[0]).toBe("1 of 5 lessons done this week. 15 weeks to your exam.");
  });
  it("after a thin week takes out the least useful ideas instead of piling up", () => {
    const p = plan({ finished: [first, at("2026-12-22"), at("2026-12-23")] });
    expect(p.missed).toBe(3);
    expect(planLines(p)).toContain("Last week had 2 of 5 lessons. This week is no heavier for it: I took out the 3 ideas worth the least.");
  });
  it("counts two lessons on one day as two, and says nothing in the first week or when all still fits", () => {
    expect(plan({ finished: [first, ...Array(5).fill(at("2026-12-22"))] }).missed).toBe(0);
    expect(plan({ finished: [at("2026-12-29")] }).missed).toBe(0);
    expect(planLines(plan({ finished: [first], cards: CARDS.slice(0, 20) })).join(" ")).not.toContain("took out");
  });
});
