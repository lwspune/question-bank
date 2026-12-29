/**
 * How V talks about passes (owner, 2026-12-29). In 30 days V refused 394 students at the answer limit with
 * "more free answers come tomorrow" and nothing else; 16 bought within a day. V now says what they did today,
 * points at the card, and always offers a free way on.
 */
import { describe, it, expect } from "vitest";
import { limitFacts, limitNote, passTalkArm, passPricePerDay, isMovieTicketPrice, PASS_TALK_RULE } from "@/lib/chat/passTalk";
import { ownPassLine } from "@/lib/chat/ownPass";
import { buildPlanFacts, buildSystemPrompt } from "@/lib/chat/facts";
import type { Plan } from "@/lib/billing/plans";
import type { Entitlement } from "@/lib/entitlements/access";

const EM_DASH = String.fromCharCode(0x2014);
const DAY = 86_400_000;
const NOW = Date.parse("2026-12-29T09:00:00Z");
const plan = (id: string, label: string, scope: string, amountPaise: number): Plan => ({
  id, label, scope, amountPaise, blurb: "", perks: [], urlKey: id, currency: "INR", site: "pyqvault", durationDays: 182, active: true, sortOrder: 0,
});
const PLANS = [plan("p", "Practice Pass", "practice", 19900), plan("m", "Premium Pass", "mocks", 49900)];
const trial = (endedDaysAgo: number): Entitlement => ({
  id: "e", userId: "u", scope: "practice", source: "trial", status: "active",
  grantedAt: new Date(NOW - (endedDaysAgo + 7) * DAY).toISOString(), expiresAt: new Date(NOW - endedDaysAgo * DAY).toISOString(),
  providerRef: null, note: null, grantedBy: null, amountPaise: null, currency: "INR",
});

describe("passTalkArm", () => {
  it("splits on the seventh-to-last character, which no other split reads", () => {
    expect(passTalkArm("00000000-0000-0000-0000-000001000000")).toBe("talk");
    expect(passTalkArm("00000000-0000-0000-0000-000002000000")).toBe("plain");
    // The neighbours (comeBack's sixth, featurePreviews' fifth) do not move it.
    expect(passTalkArm("00000000-0000-0000-0000-000002111111")).toBe("plain");
  });
});

describe("limitFacts", () => {
  it("counts today's answers and names the chapter most were in", () => {
    const f = limitFacts(["Solid State", "Solid State", "Solutions", "Solid State", null], "Practice Pass");
    expect(f).toEqual({ opened: 5, top: { chapter: "Solid State", opened: 3 }, passLabel: "Practice Pass" });
  });
  it("names no chapter when none has three", () => {
    expect(limitFacts(["A", "A", "B"], null).top).toBeNull();
  });
});

describe("limitNote", () => {
  const f = { opened: 10, top: { chapter: "Solid State", opened: 6 }, passLabel: "Practice Pass" };
  it("gives V the day's facts, the card's own pass and a free way on, and no answer", () => {
    const n = limitNote(10, f, "Solutions");
    expect(n).toMatch(/used today's 10 free answers/);
    expect(n).toContain("10 answers today, 6 of them in Solid State");
    expect(n).toContain("Practice Pass");
    expect(n).toContain("teach them Solutions");
    expect(n).toMatch(/no answer/i);
    expect(n).not.toContain("/pricing");
    expect(n).not.toContain(EM_DASH);
  });
  it("names no pass when none is known, and says all when every answer was in one chapter", () => {
    const n = limitNote(10, { opened: 10, top: { chapter: "Vectors", opened: 10 }, passLabel: null }, "Vectors");
    expect(n).not.toMatch(/practice pass|premium/i);
    expect(n).toContain("10 answers today, all in Vectors");
  });
});

describe("price in small terms", () => {
  it("works out the rupees a day from the plan itself", () => {
    expect(passPricePerDay({ amountPaise: 19900, durationDays: 182 })).toBe("₹1");
    expect(passPricePerDay({ amountPaise: 49900, durationDays: 182 })).toBe("₹3");
    expect(passPricePerDay({ amountPaise: 7900, durationDays: 7 })).toBeNull();
    expect(passPricePerDay({ amountPaise: 19900, durationDays: null })).toBeNull();
  });
  it("says movie ticket only while the price is one", () => {
    expect(isMovieTicketPrice(19900)).toBe(true);
    expect(isMovieTicketPrice(49900)).toBe(false);
  });
  it("tells V the month figure the offer cards print (a student read ₹33 as a monthly plan, 29 Dec)", () => {
    const [line] = buildPlanFacts([{ label: "Practice Pass", amountPaise: 19900, durationDays: 182, scope: "practice" }]);
    expect(line).toContain("about ₹33 a month");
    expect(line).toContain("roughly ₹1 a day");
    expect(line).toContain("one payment");
    expect(line).toContain("movie ticket");
  });
  it("adds none of it to a dollar pass or a lifetime one", () => {
    const lines = buildPlanFacts([
      { label: "IMAT Pass", amountPaise: 1900, currency: "USD", durationDays: 182, scope: "imat" },
      { label: "Lifetime", amountPaise: 199900, durationDays: null, scope: "teacher" },
    ]);
    for (const l of lines) expect(l).not.toMatch(/a day|movie/);
  });
});

describe("ownPassLine extras", () => {
  it("gives the student's own price after Vault Points", () => {
    const line = ownPassLine([], PLANS, PLANS, NOW, { discountPct: 10, answersOnEnded: 0 });
    expect(line).toContain("10%");
    expect(line).toContain("Practice Pass ₹179");
  });
  it("says what they did with an ended trial", () => {
    expect(ownPassLine([trial(2)], PLANS, PLANS, NOW, { discountPct: 0, answersOnEnded: 300 })).toContain("opened 300 answers");
  });
  it("leaves a handful out, and says nothing extra with no extras", () => {
    expect(ownPassLine([trial(2)], PLANS, PLANS, NOW, { discountPct: 0, answersOnEnded: 4 })).not.toContain("opened");
    expect(ownPassLine([], PLANS, PLANS, NOW)).toBe("THEIR PASS: They hold no pass (a free account).");
  });
});

describe("the rule", () => {
  const prompt = (site: "pyqvault" | "intl") =>
    buildSystemPrompt({ site, exams: [], plans: [], passRules: [], payBy: "UPI", free: [], bankTotal: 1, nav: [], explainEnabled: true } as never);
  it("is in www's prompt and not intl's", () => {
    expect(prompt("pyqvault")).toContain(PASS_TALK_RULE);
    expect(prompt("intl")).not.toContain(PASS_TALK_RULE);
  });
  it("forbids pressure and a promise of marks", () => {
    expect(PASS_TALK_RULE).toMatch(/never promise marks/i);
    expect(PASS_TALK_RULE).toMatch(/hurry/i);
    expect(PASS_TALK_RULE).not.toContain(EM_DASH);
  });
});
