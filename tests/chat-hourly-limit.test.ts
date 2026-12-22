/**
 * V's hourly limit by pass. Since 2026-12-22 (owner: "make V a reason to buy
 * the Practice Pass") every pass that lifts the online limits, Practice
 * (paid or trial) as well as Premium, may ask V up to premiumLimit messages
 * an hour; free accounts keep the free limit, and only they are offered a
 * pass at the limit: on www the Practice Pass. From 2026-11-07 to 12-22 only
 * Premium lifted it, and Practice holders were offered the Premium upgrade.
 */
import { describe, it, expect } from "vitest";
import {
  hourlyLimitLine,
  hourlyOutcome,
  parseHourlyLimit,
  vHourlyLimitFact,
  vOfferScope,
  vPassTier,
} from "@/lib/chat/hourlyLimit";
import type { Entitlement } from "@/lib/entitlements/access";

const NOW = Date.UTC(2026, 10, 7, 12, 0);
function grant(scope: string, over: Partial<Entitlement> = {}): Entitlement {
  return {
    id: `e-${scope}`,
    userId: "u1",
    scope,
    source: "razorpay",
    status: "active",
    grantedAt: "2026-10-01T00:00:00Z",
    expiresAt: "2027-04-01T00:00:00Z",
    providerRef: null,
    note: null,
    grantedBy: null,
    ...over,
  };
}

describe("vPassTier", () => {
  it("counts the Premium Pass, the teacher pass and full access as premium", () => {
    expect(vPassTier([grant("mocks")], NOW)).toBe("premium");
    expect(vPassTier([grant("teacher")], NOW)).toBe("premium");
    expect(vPassTier([grant("all", { source: "comp" })], NOW)).toBe("premium");
  });

  // 2026-11-19 (V on intl): the IMAT pass gives everything www's Premium does (mocks, answers,
  // downloads), yet V counted its holders as free: 5 an hour, then an offer of the rupee Premium Pass.
  // The passes intl sells come from the registry (billing/passScope sitePassScopes): IMAT's today.
  it("counts an international exam's pass as premium", () => {
    expect(vPassTier([grant("imat")], NOW)).toBe("premium");
    expect(vPassTier([grant("imat", { status: "revoked" })], NOW)).toBe("none");
  });

  it("counts the Practice Pass as a pass", () => {
    expect(vPassTier([grant("practice")], NOW)).toBe("pass");
  });

  it("counts a Practice Pass trial as a pass, the same as a paid one", () => {
    expect(vPassTier([grant("practice", { source: "trial" as Entitlement["source"] })], NOW)).toBe("pass");
  });

  it("counts no grant, an expired one or a revoked one as none", () => {
    expect(vPassTier([], NOW)).toBe("none");
    expect(vPassTier([grant("mocks", { expiresAt: "2026-11-01T00:00:00Z" })], NOW)).toBe("none");
    expect(vPassTier([grant("mocks", { status: "revoked" as Entitlement["status"] })], NOW)).toBe("none");
  });

  it("is premium when a student holds Practice and Premium", () => {
    expect(vPassTier([grant("practice"), grant("mocks")], NOW)).toBe("premium");
  });
});

describe("hourlyOutcome", () => {
  const limits = { freeLimit: 5, premiumLimit: 50 };

  it("allows anyone within the free limit", () => {
    expect(hourlyOutcome({ ...limits, used: 5, tier: "none", signedIn: true })).toEqual({ allowed: true });
  });

  it("lets a Premium holder past the free limit up to the Premium limit", () => {
    expect(hourlyOutcome({ ...limits, used: 6, tier: "premium", signedIn: true })).toEqual({ allowed: true });
    expect(hourlyOutcome({ ...limits, used: 50, tier: "premium", signedIn: true })).toEqual({ allowed: true });
  });

  it("stops a Premium holder past the Premium limit, with no offer", () => {
    expect(hourlyOutcome({ ...limits, used: 51, tier: "premium", signedIn: true })).toEqual({
      allowed: false,
      limit: 50,
      offerPass: false,
    });
  });

  it("stops a free student at the free limit and offers a pass", () => {
    expect(hourlyOutcome({ ...limits, used: 6, tier: "none", signedIn: true })).toEqual({
      allowed: false,
      limit: 5,
      offerPass: true,
    });
  });

  // 2026-12-22 (owner): V is a reason to buy the Practice Pass, so it lifts the limit as Premium does.
  it("lets a Practice holder (paid or trial) past the free limit up to the pass limit", () => {
    expect(hourlyOutcome({ ...limits, used: 6, tier: "pass", signedIn: true })).toEqual({ allowed: true });
    expect(hourlyOutcome({ ...limits, used: 50, tier: "pass", signedIn: true })).toEqual({ allowed: true });
  });

  // Premium gives no more of V than Practice, so there is nothing to offer a Practice holder.
  it("stops a Practice holder past the pass limit, with no offer", () => {
    expect(hourlyOutcome({ ...limits, used: 51, tier: "pass", signedIn: true })).toEqual({
      allowed: false,
      limit: 50,
      offerPass: false,
    });
  });

  it("offers nothing to a signed-out visitor", () => {
    expect(hourlyOutcome({ ...limits, used: 6, tier: "none", signedIn: false })).toMatchObject({ offerPass: false });
  });

  it("never lets a Premium limit below the free one shrink a holder's allowance", () => {
    expect(hourlyOutcome({ freeLimit: 10, premiumLimit: 5, used: 8, tier: "premium", signedIn: true })).toEqual({
      allowed: true,
    });
  });
});

describe("hourlyLimitLine", () => {
  it("says how many questions and when to ask again, in whole minutes", () => {
    expect(hourlyLimitLine(5, 23 * 60)).toBe("You've asked 5 questions this hour. You can ask again in 23 minutes.");
    expect(hourlyLimitLine(5, 22 * 60 + 1)).toBe("You've asked 5 questions this hour. You can ask again in 23 minutes.");
  });

  it("says one minute, never zero", () => {
    expect(hourlyLimitLine(50, 1)).toBe("You've asked 50 questions this hour. You can ask again in 1 minute.");
    expect(hourlyLimitLine(50, 0)).toBe("You've asked 50 questions this hour. You can ask again in 1 minute.");
  });
});

describe("parseHourlyLimit (what the chat window reads)", () => {
  const pass = { planId: "practice-6m", label: "Practice Pass", price: "₹199", length: "6 months", urlKey: "practice", perks: ["Unlimited answers"] };

  it("reads the line, the offer and the pass", () => {
    expect(parseHourlyLimit({ line: "You've asked 5 questions this hour.", limit: 5, offer: true, pass, premiumLimit: 50 })).toEqual({
      line: "You've asked 5 questions this hour.",
      pass,
      premiumLimit: 50,
    });
  });

  it("drops the pass when there is no offer, or when it is malformed", () => {
    expect(parseHourlyLimit({ line: "x", limit: 5, offer: false, pass, premiumLimit: 50 })?.pass).toBeNull();
    expect(parseHourlyLimit({ line: "x", limit: 5, offer: true, pass: { label: 1 }, premiumLimit: 50 })?.pass).toBeNull();
  });

  it("is null without a line", () => {
    expect(parseHourlyLimit(undefined)).toBeNull();
    expect(parseHourlyLimit({ limit: 5 })).toBeNull();
    expect(parseHourlyLimit({ line: "", limit: 5 })).toBeNull();
  });
});

// 2026-11-19 (V on intl): at the limit V offered www's rupee Premium Pass everywhere.
describe("vOfferScope: which pass V offers at the hourly limit", () => {
  // 2026-12-22 (owner): the cheapest pass that lifts the limit. Premium was offered from 11-07:
  // 89 free students shown it, 3 opened checkout, none paid.
  it("offers www's Practice Pass on www, whatever the page", () => {
    expect(vOfferScope("pyqvault", "/browse")).toBe("practice");
    expect(vOfferScope("pyqvault", null)).toBe("practice");
  });

  it("offers the IMAT pass on an IMAT page on intl", () => {
    expect(vOfferScope("intl", "/notes/imat-biology/bioenergetics-metabolism/imat-bem-energy")).toBe("imat");
    expect(vOfferScope("intl", "/mock/exam/imat")).toBe("imat");
  });

  it("offers nothing on a free exam's page: ENEM has no pass to sell", () => {
    expect(vOfferScope("intl", "/mock/exam/enem")).toBeNull();
  });

  it("on an intl page naming no exam, offers the one pass intl sells, while it sells one", () => {
    expect(vOfferScope("intl", "/browse")).toBe("imat");
  });
});

// 2026-12-15: V knew nothing of its own hourly limit, so it could not say what the Premium Pass
// changes about V, or that a Practice holder upgrades for less. The limits are settings (0226).
describe("vHourlyLimitFact: what V is told about its own hourly limit", () => {
  const fact = vHourlyLimitFact(5, 50);

  it("names both live limits and the passes they belong to", () => {
    expect(fact).toContain("5 messages an hour");
    expect(fact).toContain("50 an hour");
    expect(fact).toContain("with the Practice Pass or the Premium Pass");
    expect(vHourlyLimitFact(15, 60)).toContain("15 messages an hour");
  });

  // 2026-12-22: Practice lifts the limit, so V must not tell a Practice holder to upgrade for more of V.
  it("says V offers the Practice Pass at the limit, and never says Practice keeps the free limit", () => {
    expect(fact).toContain("offers the Practice Pass");
    expect(fact).not.toMatch(/free account or with the Practice Pass/);
    expect(fact).not.toMatch(/upgrade/i);
  });

  it("names no price and uses no em dash", () => {
    expect(fact).not.toMatch(/₹\d/);
    expect(fact).not.toMatch(/\u2014/);
  });
});
