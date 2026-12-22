import { describe, it, expect } from "vitest";
import {
  toBotSignals,
  botWeek,
  countryRows,
  pageKind,
  countryName,
  traceCommand,
  checkBotSignals,
  botRange,
} from "@/lib/visitors/botSignals";

/**
 * /dashboard/bots (owner 2026-12-22): visitors that look automated, from site_events via
 * site_bot_signals (migration 0365). A visitor-day "looks automated" when it is one page
 * view, no referrer, not signed in, outside India. The DB does the counting
 * (tests/site-bot-signals-db.test.ts); this is the reading, the sums and the labels.
 */

const raw = {
  daily: [
    { day: "2026-12-15", visitors: 2500, automated: 20, india_one_view: 80, direct: 700, direct_automated: 20 },
    { day: "2026-12-16", visitors: "2400", automated: 10, india_one_view: 70, direct: 650, direct_automated: 9 },
    { day: "2026-12-21", visitors: 3400, automated: 200, india_one_view: 90, direct: 900, direct_automated: 190 },
  ],
  countries: [
    { country: "IN", visitors: 14000, one_view: 545, one_view_desktop: 144 },
    { country: "US", visitors: 1529, one_view: 1377, one_view_desktop: 1373 },
    { country: "??", visitors: 3, one_view: 3, one_view_desktop: 3 },
  ],
  pages: [{ path: "/questions/jee-mains/maths/relations-and-functions", visitors: 160 }],
  hours: [
    { hour: 3, automated: 6, india: 100 },
    { hour: 22, automated: 15, india: 900 },
  ],
  devices: [{ device: "desktop", automated: 1500, visitors: 6000 }],
};

describe("toBotSignals", () => {
  it("reads numbers that arrive as strings, and fills all 24 IST hours", () => {
    const s = toBotSignals(raw);
    expect(s.daily[1].visitors).toBe(2400);
    expect(s.daily[0]).toMatchObject({ indiaOneView: 80, directAutomated: 20 });
    expect(s.hours).toHaveLength(24);
    expect(s.hours[22]).toEqual({ hour: 22, automated: 15, india: 900 });
    expect(s.hours[0]).toEqual({ hour: 0, automated: 0, india: 0 });
  });

  it("an empty or broken payload reads as empty sections, never a throw", () => {
    for (const bad of [null, undefined, "x", { daily: "no" }]) {
      const s = toBotSignals(bad);
      expect(s.daily).toEqual([]);
      expect(s.countries).toEqual([]);
      expect(s.hours).toHaveLength(24);
    }
  });
});

describe("botWeek", () => {
  it("sums the days from the given day on, with the automated ones taken out", () => {
    const w = botWeek(toBotSignals(raw).daily, "2026-12-16");
    expect(w).toMatchObject({
      days: 2,
      visitors: 5800,
      automated: 210,
      visitorsWithout: 5590,
      direct: 1550,
      directAutomated: 199,
      directWithout: 1351,
      indiaOneView: 160,
    });
    expect(w.sharePct).toBeCloseTo(3.6, 1);
  });

  it("no days: zero everywhere and no share", () => {
    expect(botWeek([], "2026-12-16")).toMatchObject({ days: 0, visitors: 0, sharePct: null });
  });
});

describe("countryRows", () => {
  it("adds the one-view share, names the country and marks India as the baseline", () => {
    const rows = countryRows(toBotSignals(raw).countries);
    expect(rows[0]).toMatchObject({ code: "IN", name: "India", baseline: true });
    expect(rows[0].oneViewPct).toBeCloseTo(3.9, 1);
    expect(rows[1]).toMatchObject({ code: "US", baseline: false });
    expect(rows[1].oneViewPct).toBeCloseTo(90.1, 1);
    expect(rows[2].name).toBe("Unknown");
  });
});

describe("pageKind / countryName", () => {
  it.each([
    ["/", "Home"],
    ["/questions/jee-mains/maths/relations-and-functions", "Chapter questions"],
    ["/questions/jee-mains/maths/relations-and-functions/consider-two-sets-d0124732", "One question"],
    ["/questions/jee-mains", "Exam questions"],
    ["/question-papers/up-board-12/physics", "Past papers"],
    ["/notes/jee-mains-maths/relations-and-functions", "Notes"],
    ["/browse", "Question bank"],
    ["/blog/hsc-physics", "Blog"],
    ["/login", "Sign in"],
    ["/something-new", "Other"],
  ])("%s -> %s", (path, kind) => {
    expect(pageKind(path)).toBe(kind);
  });

  it("names a country code, and keeps an unknown code as it is", () => {
    expect(countryName("VN")).toBe("Vietnam");
    expect(countryName("??")).toBe("Unknown");
  });
});

describe("traceCommand", () => {
  it("the gh command that traces one page in the CloudFront log, a week back", () => {
    expect(traceCommand("/browse")).toBe("gh workflow run aws-prod.yml -f trace_path=/browse -f trace_hours=168");
  });

  it("refuses a path the trace job would refuse", () => {
    expect(traceCommand("/a b")).toBeNull();
    expect(traceCommand("/x;rm")).toBeNull();
  });
});

describe("checkBotSignals", () => {
  it("a consistent readout has no problems", () => {
    expect(checkBotSignals(toBotSignals(raw))).toEqual([]);
  });

  it("names a subset larger than its whole", () => {
    const s = toBotSignals({
      ...raw,
      daily: [{ day: "2026-12-21", visitors: 10, automated: 11, india_one_view: 0, direct: 5, direct_automated: 6 }],
      countries: [{ country: "US", visitors: 5, one_view: 6, one_view_desktop: 7 }],
    });
    const problems = checkBotSignals(s);
    expect(problems.length).toBeGreaterThanOrEqual(3);
    expect(problems.join(" ")).toMatch(/2026-12-21/);
    expect(problems.join(" ")).toMatch(/US/);
  });
});

describe("botRange", () => {
  it("14 full IST days ending yesterday; the breakdown is the last 7 of them", () => {
    // 2026-12-22 20:00 IST
    const r = botRange(new Date("2026-12-22T14:30:00Z"));
    expect(r).toEqual({ from: "2026-12-08", to: "2026-12-21", breakdownFrom: "2026-12-15" });
  });

  it("just after IST midnight, yesterday is the IST yesterday", () => {
    // 2026-12-23 00:10 IST = 2026-12-22 18:40 UTC
    expect(botRange(new Date("2026-12-22T18:40:00Z")).to).toBe("2026-12-22");
  });
});
