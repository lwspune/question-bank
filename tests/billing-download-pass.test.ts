/**
 * The Download Pass (owner, 2026-11-30): PDF downloads only, for a short time,
 * offered ONLY after a student says no at a download box. 417 students met the
 * download wall from 3 Nov to 30 Nov and 22 bought (5.3%); the ₹499 Premium
 * Pass was the only way to download. The Download Pass is the smaller yes for
 * the rest, and it must not take sales from Premium, so it is never a wall's
 * first offer and never a /pricing card.
 *
 * It lifts nothing online: answers, drill, saves, mocks and V stay on the free
 * limits, and V's hourly allowance stays the free one.
 */
import { describe, it, expect } from "vitest";
import {
  offerForNeed,
  plansForBuyer,
  resolveOrderPlan,
  SELLABLE_SCOPES,
  validatePlan,
  type Plan,
} from "@/lib/billing/plans";
import { coversAny, downloadScopesFor, holdsPassFor } from "@/lib/billing/passScope";
import { downloadPassFor, downloadPassVFact, isDownloadPassPlan } from "@/lib/billing/downloadPass";
import { upgradeFor } from "@/lib/billing/upgrade";
import { vPassTier } from "@/lib/chat/hourlyLimit";
import { hasPassFromEntitlements } from "@/lib/header-session";
import { COMP_SCOPE_OPTIONS } from "@/lib/entitlements/compGrant";
import { parseClientEvent } from "@/lib/activity/clientEvents";
import {
  GRANTABLE_SCOPES,
  hasActiveScope,
  SCOPE_DOWNLOAD_PASS,
  SCOPE_DOWNLOADS,
  SCOPE_IMAT,
  SCOPE_MOCKS,
  SCOPE_PRACTICE,
  scopeCovers,
  type Entitlement,
} from "@/lib/entitlements/access";

const NOW = Date.UTC(2026, 10, 30, 12, 0);

const plan = (over: Partial<Plan>): Plan => ({
  id: "x",
  label: "Pass",
  blurb: "",
  perks: [],
  urlKey: "x",
  amountPaise: 100,
  currency: "INR",
  site: "pyqvault",
  durationDays: 182,
  scope: SCOPE_MOCKS,
  active: true,
  sortOrder: 1,
  countries: null,
  ...over,
});

const practice = plan({ id: "practice-pass-6m", urlKey: "practice", scope: SCOPE_PRACTICE, amountPaise: 19900, sortOrder: 0 });
const premium = plan({ id: "mock-pass-6m", urlKey: "mocks", label: "Premium Pass", scope: SCOPE_MOCKS, amountPaise: 49900, sortOrder: 1 });
const downloadPass = plan({
  id: "download-pass-7d",
  urlKey: "download",
  label: "Download Pass",
  scope: SCOPE_DOWNLOAD_PASS,
  amountPaise: 7900,
  durationDays: 7,
  sortOrder: 5,
});
const imat = plan({ id: "imat-6m", scope: SCOPE_IMAT, site: "intl", currency: "USD", amountPaise: 1900 });
const PLANS = [practice, premium, downloadPass, imat];

const grant = (scope: string, over: Partial<Entitlement> = {}): Entitlement => ({
  id: `e-${scope}`,
  userId: "u",
  scope,
  source: "razorpay",
  status: "active",
  grantedAt: "2026-11-29T00:00:00Z",
  expiresAt: "2026-12-06T00:00:00Z",
  providerRef: null,
  note: null,
  grantedBy: null,
  amountPaise: 7900,
  currency: "INR",
  ...over,
});

describe("what the Download Pass covers", () => {
  it("covers a download and nothing online", () => {
    expect(scopeCovers(SCOPE_DOWNLOAD_PASS, SCOPE_DOWNLOADS)).toBe(true);
    expect(scopeCovers(SCOPE_DOWNLOAD_PASS, SCOPE_MOCKS)).toBe(false);
    expect(scopeCovers(SCOPE_DOWNLOAD_PASS, SCOPE_PRACTICE)).toBe(false);
    expect(scopeCovers(SCOPE_DOWNLOAD_PASS, SCOPE_IMAT)).toBe(false);
  });

  it("unlocks the www download check while it lasts, and not after", () => {
    const scopes = downloadScopesFor("pyqvault");
    expect(scopes.some((s) => hasActiveScope([grant(SCOPE_DOWNLOAD_PASS)], s, NOW))).toBe(true);
    const ended = grant(SCOPE_DOWNLOAD_PASS, { expiresAt: "2026-11-30T00:00:00Z" });
    expect(scopes.some((s) => hasActiveScope([ended], s, NOW))).toBe(false);
  });

  it("does not lift the online limits (the `mocks` request)", () => {
    expect(holdsPassFor({ hasPass: false, passScopes: [SCOPE_DOWNLOAD_PASS] }, SCOPE_MOCKS)).toBe(false);
    expect(coversAny([SCOPE_DOWNLOAD_PASS], [SCOPE_MOCKS])).toBe(false);
  });

  it("keeps V on the free hourly allowance", () => {
    expect(vPassTier([grant(SCOPE_DOWNLOAD_PASS)], NOW)).toBe("none");
    // Premium (downloads and every online limit) keeps its own tier.
    expect(vPassTier([grant(SCOPE_MOCKS)], NOW)).toBe("premium");
    expect(vPassTier([grant(SCOPE_DOWNLOAD_PASS), grant(SCOPE_PRACTICE)], NOW)).toBe("pass");
  });

  it("does not draw the header's Premium Pass mark", () => {
    expect(hasPassFromEntitlements([grant(SCOPE_DOWNLOAD_PASS)], NOW)).toBe(false);
    expect(hasPassFromEntitlements([grant(SCOPE_MOCKS)], NOW)).toBe(true);
  });
});

describe("the Download Pass as a scope", () => {
  it("is sellable, grantable and offered on the comp form", () => {
    expect(SELLABLE_SCOPES).toContain(SCOPE_DOWNLOAD_PASS);
    expect(GRANTABLE_SCOPES).toContain(SCOPE_DOWNLOAD_PASS);
    expect(COMP_SCOPE_OPTIONS.map((o) => o.value)).toContain(SCOPE_DOWNLOAD_PASS);
  });

  it("is a valid plan scope at /dashboard/pricing", () => {
    const { active: _active, ...input } = { ...downloadPass, blurb: "PDF downloads for a week." };
    expect(validatePlan(input)).toEqual({ ok: true });
  });
});

describe("never the first offer, never a /pricing card", () => {
  it("a download wall still offers Premium, though the Download Pass is cheaper", () => {
    expect(offerForNeed(PLANS, SCOPE_DOWNLOADS, "pyqvault", "IN")?.id).toBe("mock-pass-6m");
  });

  it("an online wall still offers the Practice Pass", () => {
    expect(offerForNeed(PLANS, SCOPE_MOCKS, "pyqvault", "IN")?.id).toBe("practice-pass-6m");
  });

  it("/pricing does not list it", () => {
    expect(plansForBuyer(PLANS, "pyqvault", "IN").map((p) => p.id)).toEqual(["practice-pass-6m", "mock-pass-6m"]);
  });

  it("an order for it still sells it (the decline offer's button names it)", () => {
    expect(resolveOrderPlan(PLANS, "download-pass-7d", "IN")?.id).toBe("download-pass-7d");
  });
});

describe("downloadPassFor: the offer after a no", () => {
  it("is the active Download Pass on www", () => {
    expect(downloadPassFor(PLANS, "pyqvault", "IN")?.id).toBe("download-pass-7d");
    expect(isDownloadPassPlan(downloadPass)).toBe(true);
    expect(isDownloadPassPlan(premium)).toBe(false);
  });

  it("is nothing on intl, or when the plan is switched off", () => {
    expect(downloadPassFor(PLANS, "intl", "US")).toBeNull();
    expect(downloadPassFor([practice, premium, { ...downloadPass, active: false }], "pyqvault", "IN")).toBeNull();
  });
});

describe("no upgrade credit either way", () => {
  it("a Download Pass holder buying Premium pays the full price (no 7-day Premium)", () => {
    expect(upgradeFor([grant(SCOPE_DOWNLOAD_PASS)], premium, PLANS, NOW)).toBeNull();
  });

  it("a Practice holder buying the Download Pass pays its own price", () => {
    const held = grant(SCOPE_PRACTICE, { amountPaise: 19900, expiresAt: "2027-05-01T00:00:00Z" });
    expect(upgradeFor([held], downloadPass, PLANS, NOW)).toBeNull();
  });
});

describe("what V is told", () => {
  it("names the pass, its price and length, and that it is offered only after a no at a download box", () => {
    const fact = downloadPassVFact(downloadPass)!;
    expect(fact).toMatch(/Download Pass/);
    expect(fact).toMatch(/₹79/);
    expect(fact).toMatch(/7 days/);
    expect(fact).toMatch(/download box/i);
    expect(fact).not.toMatch(/—/);
  });

  it("says nothing when no Download Pass is on sale", () => {
    expect(downloadPassVFact(null)).toBeNull();
  });
});

describe("parseClientEvent - the Download Pass offer", () => {
  it("records shown and tap with the box, once per box per day", () => {
    for (const action of ["shown", "tap"]) {
      expect(parseClientEvent({ kind: "surface_viewed", surface: "download_pass", action, box: "browse" }, "u1", new Date(NOW))).toEqual({
        ok: true,
        value: {
          kind: "surface_viewed",
          metadata: { surface: "download_pass", action, box: "browse" },
          dedupeKey: `view:download_pass:${action}:browse:u1:2026-11-30`,
        },
      });
    }
  });

  it("refuses an unknown step or box", () => {
    expect(parseClientEvent({ kind: "surface_viewed", surface: "download_pass", action: "bought", box: "browse" }, "u1", new Date(NOW)).ok).toBe(false);
    expect(parseClientEvent({ kind: "surface_viewed", surface: "download_pass", action: "shown", box: "shop" }, "u1", new Date(NOW)).ok).toBe(false);
  });
});
