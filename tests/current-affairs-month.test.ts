/** The monthly current affairs pages' pure core: a month's content rules, its address, and what to read first. */
import { describe, it, expect } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { monthFromSlug, monthIssues, monthLabel, monthSlug, parseMonth, summarise, type CaMonth } from "@/lib/currentAffairs/month";
import { gapInMonths, readingPlan } from "@/lib/currentAffairs/monthPlan";
import { hasEmDash } from "@/lib/currentAffairs/month";

const fact = (id: string, over = {}) => ({
  id, topic: "national", title: "T", body: "B", mr: { title: "ट", body: "ब" }, date: "2026-10-05", exams: ["mpsc"],
  source: { name: "PIB", url: "https://pib.gov.in/x" }, ...over,
});
const question = (id: string, over = {}) => ({
  id, factId: "a", q: "Q?", options: ["1", "2", "3", "4"], answer: 2, why: "W",
  mr: { q: "प्र?", options: ["1", "2", "3", "4"], why: "क" }, ...over,
});
const month = (over = {}): CaMonth => parseMonth({ month: "2026-10", status: "complete", updatedOn: "2026-12-30", facts: [fact("a")], questions: [question("q1")], ...over });

describe("a month's address", () => {
  it("goes both ways and refuses anything else", () => {
    expect(monthSlug("2026-10")).toBe("october-2026");
    expect(monthFromSlug("october-2026")).toBe("2026-10");
    for (const s of ["mpsc", "october", "octember-2026", "october-26", "2026-10"]) expect(monthFromSlug(s)).toBeNull();
    expect(monthLabel("2026-10", "mr")).toBe("ऑक्टोबर 2026");
  });
});

describe("a month's content", () => {
  it("accepts a good month", () => expect(monthIssues(month())).toEqual([]));
  it("catches what would mislead a reader", () => {
    const bad = (over: object) => monthIssues(month(over)).join("\n");
    expect(bad({ facts: [fact("a"), fact("a")] })).toMatch(/twice/);
    expect(bad({ facts: [fact("a", { mr: null })] })).toMatch(/Marathi/);
    expect(bad({ facts: [fact("a", { date: "2026-09-30" })] })).toMatch(/outside/);
    expect(bad({ questions: [question("q1", { factId: "zz" })] })).toMatch(/no fact/);
    expect(bad({ questions: [question("q1", { options: ["1", "1", "3", "4"] })] })).toMatch(/same option/);
    expect(bad({ facts: [fact("a", { body: "one \u2014 two" })] })).toMatch(/dash/);
  });
  it("a running month needs a week on every fact and question", () => {
    expect(monthIssues(month({ status: "running" })).join()).toMatch(/week/);
    const ok = { status: "running", weeks: [{ n: 1, from: "2026-10-01", to: "2026-10-10" }], facts: [fact("a", { week: 1 })], questions: [question("q1", { week: 1 })] };
    expect(monthIssues(month(ok))).toEqual([]);
  });
  it("an https source is required", () => expect(() => month({ facts: [fact("a", { source: { name: "x", url: "http://x" } })] })).toThrow());
  it("counts facts and questions per exam", () => {
    const s = summarise(month({ facts: [fact("a"), fact("b", { exams: ["ssc"], mr: null })], questions: [question("q1"), question("q2", { factId: "b", mr: null })] }));
    expect(s).toEqual({ facts: 2, questions: 2, byExam: { mpsc: { facts: 1, questions: 1 }, ssc: { facts: 1, questions: 1 } } });
  });
});

describe("what to read first", () => {
  const months = ["2026-12", "2026-11", "2026-10", "2026-06", "2026-05", "2025-07", "2025-06"];
  it("puts news 3 to 7 months before the exam first, and leaves older than 18 months last", () => {
    expect(gapInMonths("2026-10", "2027-01-24")).toBe(3);
    const p = readingPlan(months, "2027-01-24");
    expect(p.first).toEqual(["2026-10", "2026-06"]);
    expect(p.then).toEqual(["2026-12", "2026-11", "2026-05", "2025-07"]);
    expect(p.older).toEqual(["2025-06"]);
  });
  it("with no exam date, the newest five come first", () => {
    expect(readingPlan(months, null).first).toEqual(months.slice(0, 5));
  });
  it("months after the exam are not offered", () => expect(readingPlan(["2027-02", "2026-10"], "2027-01-24").first).toEqual(["2026-10"]));
});

describe("the months in content/current-affairs", () => {
  const dir = join(process.cwd(), "content", "current-affairs");
  for (const f of existsSync(dir) ? readdirSync(dir).filter((n) => /^\d{4}-\d{2}\.json$/.test(n)) : [])
    it(f, () => {
      const m = parseMonth(JSON.parse(readFileSync(join(dir, f), "utf8")));
      expect(`${m.month}.json`).toBe(f);
      expect(monthIssues(m)).toEqual([]);
      expect(hasEmDash(JSON.stringify(m))).toBe(false);
    });
});
