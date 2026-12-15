/**
 * V's hourly limit by pass (owner, 2026-11-07): Premium Pass holders (the
 * downloads scope: Premium, the old teacher pass, `all`) may ask V up to
 * premiumLimit messages an hour; everyone else keeps the free limit. At the
 * limit every signed-in student without Premium is offered it (owner,
 * 2026-12-15): a paid Practice holder at their own upgrade price, a trial
 * holder at the list price. Before, a Practice holder got only the wait line.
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

  it("counts the Practice Pass as a pass, not premium", () => {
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
      offerPremium: false,
      fromPass: false,
    });
  });

  it("stops a free student at the free limit and offers Premium", () => {
    expect(hourlyOutcome({ ...limits, used: 6, tier: "none", signedIn: true })).toEqual({
      allowed: false,
      limit: 5,
      offerPremium: true,
      fromPass: false,
    });
  });

  // 2026-12-15 (owner): the upgrade price (2026-11-11) made this offer fair. The order route
  // charges a paid holder their own price; a trial holder, who paid nothing, the list price.
  it("stops a Practice holder at the free limit and offers Premium, marked as from a pass", () => {
    expect(hourlyOutcome({ ...limits, used: 6, tier: "pass", signedIn: true })).toEqual({
      allowed: false,
      limit: 5,
      offerPremium: true,
      fromPass: true,
    });
  });

  it("offers nothing to a signed-out visitor", () => {
    expect(hourlyOutcome({ ...limits, used: 6, tier: "none", signedIn: false })).toMatchObject({ offerPremium: false });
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
  const pass = { planId: "mock-pass-6m", label: "Premium Pass", price: "₹499", length: "6 months", urlKey: "mocks", perks: ["PDF downloads"] };

  it("reads the line, the offer and the pass", () => {
    expect(parseHourlyLimit({ line: "You've asked 5 questions this hour.", limit: 5, offer: true, pass, premiumLimit: 50 })).toEqual({
      line: "You've asked 5 questions this hour.",
      pass,
      premiumLimit: 50,
      fromPass: false,
    });
  });

  it("reads whether the student holds a Practice Pass, only beside an offer", () => {
    expect(parseHourlyLimit({ line: "x", limit: 5, offer: true, pass, premiumLimit: 50, fromPass: true })?.fromPass).toBe(true);
    expect(parseHourlyLimit({ line: "x", limit: 5, offer: true, pass, premiumLimit: 50 })?.fromPass).toBe(false);
    expect(parseHourlyLimit({ line: "x", limit: 5, offer: false, pass, premiumLimit: 50, fromPass: true })?.fromPass).toBe(false);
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
  it("offers www's Premium (downloads) on www, whatever the page", () => {
    expect(vOfferScope("pyqvault", "/browse")).toBe("downloads");
    expect(vOfferScope("pyqvault", null)).toBe("downloads");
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
    expect(fact).toContain("Practice Pass");
    expect(fact).toContain("Premium Pass");
    expect(vHourlyLimitFact(15, 60)).toContain("15 messages an hour");
  });

  it("says a Practice Pass holder upgrades for the days left", () => {
    expect(fact).toMatch(/days left/);
  });

  it("names no price and uses no em dash", () => {
    expect(fact).not.toMatch(/₹\d/);
    expect(fact).not.toMatch(/\u2014/);
  });
});
