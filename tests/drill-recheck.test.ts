/**
 * Check-backs (2026-12-03): a mistake fixed once comes back ONCE, 14+ days
 * later, to see whether the fix held. Measured before building: a question got
 * wrong and then right the same day was right again 82% of the time when it
 * came back within a week, and 59% after a week or more.
 *
 * The one-right-answer-fixes rule (owner, 2026-10-05) is unchanged: a check-back
 * is a RETIRED question, never a due one, so it never counts as waiting.
 */
import { describe, it, expect } from "vitest";
import {
  CHECK_AFTER_DAYS,
  MAX_CHECKS_IN_FILL,
  ageText,
  checkBacksDue,
  fixedAtOf,
  fixesSummary,
} from "@/lib/drill/recheck";
import type { DrillEvent } from "@/lib/drill/select";

const NOW = new Date("2026-12-03T12:00:00Z");
const daysAgo = (d: number, hour = 12) => new Date(NOW.getTime() - d * 86_400_000 + (hour - 12) * 3_600_000).toISOString();
const wrong = (q: string, d: number, hour?: number): DrillEvent => ({ questionId: q, correct: false, at: daysAgo(d, hour) });
const right = (q: string, d: number, hour?: number): DrillEvent => ({ questionId: q, correct: true, at: daysAgo(d, hour) });

describe("the constants", () => {
  it("checks after two weeks, at most two in a drill", () => {
    expect(CHECK_AFTER_DAYS).toBe(14);
    expect(MAX_CHECKS_IN_FILL).toBe(2);
  });
});

describe("fixedAtOf", () => {
  it("is the first right answer after the last miss", () => {
    expect(fixedAtOf([wrong("q", 30), right("q", 20), right("q", 10)])).toBe(daysAgo(20));
  });

  it("a miss after a fix starts over: the fix is the right answer after THAT miss", () => {
    expect(fixedAtOf([wrong("q", 40), right("q", 35), wrong("q", 25), right("q", 21)])).toBe(daysAgo(21));
  });

  it("is null for a question still waiting, or never missed", () => {
    expect(fixedAtOf([wrong("q", 10)])).toBeNull();
    expect(fixedAtOf([right("q", 10)])).toBeNull();
    expect(fixedAtOf([])).toBeNull();
  });

  it("does not depend on the order events arrive in", () => {
    expect(fixedAtOf([right("q", 20), wrong("q", 30)])).toBe(daysAgo(20));
  });
});

describe("checkBacksDue", () => {
  it("serves a fix 14+ days old that has not been answered since, oldest fix first", () => {
    const events = [wrong("a", 40), right("a", 20), wrong("b", 50), right("b", 30), wrong("c", 20), right("c", 15)];
    expect(checkBacksDue(events, NOW).map((c) => c.questionId)).toEqual(["b", "a", "c"]);
    expect(checkBacksDue(events, NOW)[0].fixedAt).toBe(daysAgo(30));
  });

  it("not before 14 days", () => {
    expect(checkBacksDue([wrong("a", 20), right("a", 13)], NOW)).toEqual([]);
    expect(checkBacksDue([wrong("a", 20), right("a", 14)], NOW).map((c) => c.questionId)).toEqual(["a"]);
  });

  it("only once: a right answer 14+ days after the fix means it held, and it is not served again", () => {
    expect(checkBacksDue([wrong("a", 60), right("a", 40), right("a", 20)], NOW)).toEqual([]);
  });

  it("a right answer within the 14 days is not the check: it still comes back", () => {
    expect(checkBacksDue([wrong("a", 40), right("a", 30), right("a", 29)], NOW).map((c) => c.questionId)).toEqual(["a"]);
  });

  it("never serves a question that is waiting (it slipped): that is the fix list's, not a check", () => {
    expect(checkBacksDue([wrong("a", 60), right("a", 40), wrong("a", 5)], NOW)).toEqual([]);
  });

  it("ties on the fix time break on the id, so the same history gives the same drill", () => {
    const events = [wrong("z", 40), right("z", 20), wrong("m", 40), right("m", 20)];
    expect(checkBacksDue(events, NOW).map((c) => c.questionId)).toEqual(["m", "z"]);
  });
});

describe("fixesSummary", () => {
  const events = [
    // held: fixed 40 days ago, right again 20 days ago
    wrong("held", 50), right("held", 40), right("held", 20),
    // waiting, due a check: fixed 20 days ago, nothing since
    wrong("due1", 30), right("due1", 20),
    // waiting, not yet due: fixed 3 days ago
    wrong("young", 5), right("young", 3),
    // slipped: fixed, then wrong again
    wrong("slip", 50), right("slip", 40), wrong("slip", 10),
    // never fixed: still waiting from the start
    wrong("open", 10),
    // never missed
    right("clean", 10),
  ];

  it("splits every question ever fixed into held, slipped and not checked yet", () => {
    expect(fixesSummary(events, NOW)).toEqual({ fixed: 4, held: 1, slipped: 1, notChecked: 2, dueNow: 1 });
  });

  it("a slipped question fixed again counts once, by where it stands now", () => {
    const again = [wrong("q", 60), right("q", 50), wrong("q", 30), right("q", 25)];
    expect(fixesSummary(again, NOW)).toEqual({ fixed: 1, held: 0, slipped: 0, notChecked: 1, dueNow: 1 });
  });

  it("is all zeros with nothing fixed", () => {
    expect(fixesSummary([wrong("q", 3)], NOW)).toEqual({ fixed: 0, held: 0, slipped: 0, notChecked: 0, dueNow: 0 });
  });
});

describe("ageText", () => {
  it("weeks under two months, months after", () => {
    expect(ageText(daysAgo(14), NOW)).toBe("2 weeks");
    expect(ageText(daysAgo(20), NOW)).toBe("2 weeks");
    expect(ageText(daysAgo(21), NOW)).toBe("3 weeks");
    expect(ageText(daysAgo(59), NOW)).toBe("8 weeks");
    expect(ageText(daysAgo(60), NOW)).toBe("2 months");
    expect(ageText(daysAgo(400), NOW)).toBe("13 months");
  });

  it("never says '1 weeks'", () => {
    expect(ageText(daysAgo(8), NOW)).toBe("1 week");
    expect(ageText(daysAgo(2), NOW)).toBe("a few days");
  });
});

describe("V is told about check-backs", () => {
  it("both sites' /drill line carries the check-back sentence", async () => {
    const { CHECK_BACKS_V_FACT } = await import("@/lib/drill/recheck");
    const { NAV_FACTS, INTL_NAV_FACTS } = await import("@/lib/chat/facts");
    expect(CHECK_BACKS_V_FACT).toMatch(/two weeks/);
    for (const facts of [NAV_FACTS, INTL_NAV_FACTS]) {
      expect(facts.some((f) => f.startsWith("/drill:") && f.includes(CHECK_BACKS_V_FACT))).toBe(true);
    }
  });
});
