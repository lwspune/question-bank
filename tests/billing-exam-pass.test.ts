/**
 * A pass per exam family, priced per country (2026-10-30, owner). Before this
 * every pass carried scope `mocks`, so the Rs 499 www pass unlocked IMAT on
 * intl.pyqvault.com too, and any dearer international price was undercut on
 * day one. Now each exam names the pass that covers it, and a plan may be
 * limited to buyers in certain countries (IMAT in rupees for India).
 */
import { describe, it, expect } from "vitest";
import {
  parseCountries,
  passForBuyer,
  planCurrencyFor,
  planLengthLabel,
  plansForBuyer,
  resolveOrderPlan,
  SELLABLE_SCOPES,
  validatePlan,
  type Plan,
  type PlanInput,
} from "@/lib/billing/plans";
import { coversAny, holdsPassFor, isFreeExamName, passScopeForExam, passScopesFor, sitePassScopes } from "@/lib/billing/passScope";
import { hasPassFromEntitlements } from "@/lib/header-session";
import { rowToPlan } from "@/lib/billing/plansQuery";
import { SCOPE_ALL, SCOPE_FREE, SCOPE_IMAT, SCOPE_MCAT, SCOPE_MOCKS, SCOPE_TEACHER, scopeCovers } from "@/lib/entitlements/access";
import { EXAM_REGISTRY } from "@/lib/exam/examContext";

const plan = (over: Partial<Plan>): Plan => ({
  id: "x",
  label: "Premium Pass",
  blurb: "b",
  perks: [],
  urlKey: "x",
  amountPaise: 1900,
  currency: "USD",
  site: "intl",
  durationDays: 182,
  scope: SCOPE_IMAT,
  active: true,
  sortOrder: 1,
  countries: null,
  ...over,
});

const input = (over: Partial<PlanInput>): PlanInput => {
  const { active: _active, ...rest } = plan(over);
  return rest;
};

describe("which pass covers an exam", () => {
  it("IMAT asks for the IMAT pass; Indian exams for the mocks pass", () => {
    expect(passScopeForExam("imat")).toBe(SCOPE_IMAT);
    expect(passScopeForExam("nda")).toBe(SCOPE_MOCKS);
    expect(passScopeForExam("mht-cet")).toBe(SCOPE_MOCKS);
  });

  it("an unknown or missing exam falls back to the mocks pass", () => {
    expect(passScopeForExam(null)).toBe(SCOPE_MOCKS);
    expect(passScopeForExam("no-such-exam")).toBe(SCOPE_MOCKS);
  });

  it("every intl exam names its own pass or is free; a www exam takes the mocks pass or is free", () => {
    for (const e of EXAM_REGISTRY) {
      // An intl exam never borrows www's pass; it sells its own, or (ENEM,
      // owner 2026-11-15, while it measures interest) needs none.
      if (e.site === "intl") expect(passScopeForExam(e.slug), e.slug).not.toBe(SCOPE_MOCKS);
      else expect([SCOPE_MOCKS, SCOPE_FREE], e.slug).toContain(passScopeForExam(e.slug));
    }
  });

  it("the eleven Class 9-10 exams, ENEM, the military-school entrances, Homi Bhabha and the MH Scholarship are free, and no other (owner, 2026-11-02, 2026-11-15, 2026-11-17, 2026-11-19 and 2026-11-20; mirrors migrations 0210, 0270, 0332, 0334, 0335 and 0336 and the Homi Bhabha and MH Scholarship exam rows)", () => {
    const free = EXAM_REGISTRY.filter((e) => passScopeForExam(e.slug) === SCOPE_FREE).map((e) => e.examName);
    expect(free.sort()).toEqual(
      [
        "CBSE Class 10",
        "ENEM",
        "Foundation Course",
        "ICSE Class 10",
        "Maharashtra State Board Class 10",
        "Maharashtra State Board Class 9",
        "SPI",
        "UP Board Class 10",
        "Bihar Board Class 10",
        "Rajasthan Board Class 10",
        "MP Board Class 10",
        "Karnataka SSLC",
        "AISSEE Class 6",
        "AISSEE Class 9",
        "RMS CET Class 6",
        "RMS CET Class 9",
        "RIMC",
        "Homi Bhabha Class 6",
        "Homi Bhabha Class 9",
        "MH Scholarship Class 4",
        "MH Scholarship Class 5",
        "MH Scholarship Class 7",
        "MH Scholarship Class 8",
      ].sort()
    );
  });

  it("isFreeExamName: by the DB exam name, false for an unknown one", () => {
    expect(isFreeExamName("CBSE Class 10")).toBe(true);
    expect(isFreeExamName("CBSE Class 12")).toBe(false);
    expect(isFreeExamName("No such exam")).toBe(false);
    expect(isFreeExamName(null)).toBe(false);
  });

  it("a site's passes: www sells mocks, intl its exams' passes", () => {
    expect(sitePassScopes("pyqvault")).toEqual([SCOPE_MOCKS]);
    expect(sitePassScopes("intl")).toContain(SCOPE_IMAT);
    expect(sitePassScopes("intl")).not.toContain(SCOPE_MOCKS);
  });
});

describe("what a held pass covers", () => {
  it("the mocks and teacher passes do not cover IMAT or MCAT", () => {
    for (const held of [SCOPE_MOCKS, SCOPE_TEACHER]) {
      expect(scopeCovers(held, SCOPE_IMAT)).toBe(false);
      expect(scopeCovers(held, SCOPE_MCAT)).toBe(false);
    }
  });

  it("an IMAT pass covers IMAT only", () => {
    expect(scopeCovers(SCOPE_IMAT, SCOPE_IMAT)).toBe(true);
    expect(scopeCovers(SCOPE_IMAT, SCOPE_MCAT)).toBe(false);
    expect(scopeCovers(SCOPE_IMAT, SCOPE_MOCKS)).toBe(false);
  });

  it("all still covers everything; teacher still covers mocks", () => {
    expect(scopeCovers(SCOPE_ALL, SCOPE_IMAT)).toBe(true);
    expect(scopeCovers(SCOPE_TEACHER, SCOPE_MOCKS)).toBe(true);
  });

  it("coversAny: any held pass covering any wanted scope", () => {
    expect(coversAny([SCOPE_IMAT], [SCOPE_IMAT, SCOPE_MCAT])).toBe(true);
    expect(coversAny([SCOPE_MOCKS], [SCOPE_IMAT])).toBe(false);
    expect(coversAny([], [SCOPE_MOCKS])).toBe(false);
    expect(coversAny([SCOPE_ALL], [SCOPE_MCAT])).toBe(true);
  });

  it("the IMAT and MCAT passes can be sold; all and free never can", () => {
    expect(SELLABLE_SCOPES).toEqual(expect.arrayContaining([SCOPE_MOCKS, SCOPE_TEACHER, SCOPE_IMAT, SCOPE_MCAT]));
    expect(SELLABLE_SCOPES).not.toContain(SCOPE_ALL);
    expect(SELLABLE_SCOPES).not.toContain(SCOPE_FREE);
  });

  it("a free exam needs no pass: everyone holds it, with or without passes", () => {
    expect(coversAny([], [SCOPE_FREE])).toBe(true);
    expect(holdsPassFor({ hasPass: false, passScopes: [] }, SCOPE_FREE)).toBe(true);
    expect(holdsPassFor({ hasPass: false }, SCOPE_FREE)).toBe(true);
    expect(holdsPassFor({ hasPass: false, passScopes: [] }, passScopesFor("pyqvault", "cbse-10"))).toBe(true);
    // ...and holding it is not holding anything else.
    expect(holdsPassFor({ hasPass: false, passScopes: [] }, passScopesFor("pyqvault", "cbse-12"))).toBe(false);
  });

  it("nothing is on sale for a free exam, so no offer is shown", () => {
    const www = plan({ id: "mock-pass-6m", scope: SCOPE_MOCKS, site: "pyqvault", currency: "INR", amountPaise: 49900 });
    expect(passForBuyer([www], SCOPE_FREE, "pyqvault", "IN")).toBeNull();
  });
});

describe("passForBuyer: the price for the buyer's country", () => {
  const world = plan({ id: "imat-6m", amountPaise: 1900, currency: "USD" });
  const india = plan({ id: "imat-india-6m", amountPaise: 99900, currency: "INR", countries: ["IN"] });

  it("a buyer in India gets the India plan", () => {
    expect(passForBuyer([world, india], SCOPE_IMAT, "intl", "IN")?.id).toBe("imat-india-6m");
  });

  it("a buyer anywhere else, or of unknown country, gets the general plan", () => {
    expect(passForBuyer([world, india], SCOPE_IMAT, "intl", "US")?.id).toBe("imat-6m");
    expect(passForBuyer([world, india], SCOPE_IMAT, "intl", null)?.id).toBe("imat-6m");
  });

  it("a country plan is never offered outside its countries", () => {
    expect(passForBuyer([india], SCOPE_IMAT, "intl", "US")).toBeNull();
    expect(passForBuyer([india], SCOPE_IMAT, "intl", null)).toBeNull();
  });

  it("an inactive country plan falls back to the general plan", () => {
    expect(passForBuyer([world, { ...india, active: false }], SCOPE_IMAT, "intl", "IN")?.id).toBe("imat-6m");
  });

  it("other scopes and sites are not mixed in", () => {
    const mcat = plan({ id: "mcat-3m", scope: SCOPE_MCAT });
    expect(passForBuyer([world, india, mcat], SCOPE_MCAT, "intl", "IN")?.id).toBe("mcat-3m");
    expect(passForBuyer([world, india], SCOPE_IMAT, "pyqvault", "IN")).toBeNull();
  });
});

describe("resolveOrderPlan: the server, not the button, picks the price", () => {
  const world = plan({ id: "imat-6m" });
  const india = plan({ id: "imat-india-6m", amountPaise: 99900, currency: "INR", countries: ["IN"] });
  const plans = [world, india];

  it("a buyer in India who tapped the dollar pass is sold the rupee pass", () => {
    expect(resolveOrderPlan(plans, "imat-6m", "IN")?.id).toBe("imat-india-6m");
  });

  it("a buyer outside India who sends the rupee plan id is sold the dollar pass", () => {
    expect(resolveOrderPlan(plans, "imat-india-6m", "US")?.id).toBe("imat-6m");
    expect(resolveOrderPlan(plans, "imat-india-6m", null)?.id).toBe("imat-6m");
  });

  it("an unknown or inactive plan id sells nothing", () => {
    expect(resolveOrderPlan(plans, "nope", "IN")).toBeNull();
    expect(resolveOrderPlan([{ ...world, active: false }, india], "imat-6m", "US")).toBeNull();
  });

  it("a plan with no country rule and no country sibling is sold as asked", () => {
    const mocks = plan({ id: "mock-pass-6m", scope: SCOPE_MOCKS, site: "pyqvault", currency: "INR", amountPaise: 49900 });
    expect(resolveOrderPlan([mocks], "mock-pass-6m", "US")?.id).toBe("mock-pass-6m");
  });
});

describe("validatePlan: countries and currency", () => {
  it("an intl plan in rupees is allowed only when limited to India", () => {
    expect(validatePlan(input({ currency: "INR", countries: ["IN"] }))).toEqual({ ok: true });
    expect(validatePlan(input({ currency: "INR", countries: null }))).toMatchObject({ ok: false, field: "currency" });
    expect(validatePlan(input({ currency: "INR", countries: ["IN", "PK"] }))).toMatchObject({ ok: false, field: "currency" });
  });

  it("www stays rupees only", () => {
    expect(validatePlan(input({ site: "pyqvault", currency: "USD", scope: SCOPE_MOCKS }))).toMatchObject({ ok: false, field: "currency" });
  });

  it("countries are two-letter codes, at least one when set", () => {
    expect(validatePlan(input({ countries: ["in"] }))).toMatchObject({ ok: false, field: "countries" });
    expect(validatePlan(input({ countries: [] }))).toMatchObject({ ok: false, field: "countries" });
    expect(validatePlan(input({ countries: ["US", "CA"] }))).toEqual({ ok: true });
  });

  it("the new scopes validate", () => {
    expect(validatePlan(input({ scope: SCOPE_MCAT, durationDays: 90 }))).toEqual({ ok: true });
  });
});

describe("holdsPassFor: a quota summary read against an exam's pass", () => {
  it("reads passScopes when the database sends them", () => {
    expect(holdsPassFor({ hasPass: false, passScopes: [SCOPE_IMAT] }, SCOPE_IMAT)).toBe(true);
    expect(holdsPassFor({ hasPass: true, passScopes: [SCOPE_MOCKS] }, SCOPE_IMAT)).toBe(false);
    expect(holdsPassFor({ hasPass: true, passScopes: [SCOPE_ALL] }, SCOPE_MCAT)).toBe(true);
    expect(holdsPassFor({ hasPass: true, passScopes: [SCOPE_TEACHER] }, SCOPE_MOCKS)).toBe(true);
  });

  it("without passScopes (a database before 0206), hasPass means the www pass only", () => {
    expect(holdsPassFor({ hasPass: true }, SCOPE_MOCKS)).toBe(true);
    expect(holdsPassFor({ hasPass: true }, SCOPE_IMAT)).toBe(false);
    expect(holdsPassFor({ hasPass: false }, SCOPE_MOCKS)).toBe(false);
  });
});

describe("rowToPlan: site and countries come from the row", () => {
  const row = {
    id: "imat-india-6m", label: "L", blurb: "b", perks: [], url_key: "imat-india", amount_paise: 99900,
    currency: "INR", site: "intl", duration_days: 182, scope: SCOPE_IMAT, active: true, sort_order: 2,
    countries: ["IN"],
  };

  it("an intl plan priced in rupees stays an intl plan", () => {
    expect(rowToPlan(row)).toMatchObject({ site: "intl", currency: "INR", countries: ["IN"] });
  });

  it("a row with no countries is sold everywhere", () => {
    expect(rowToPlan({ ...row, currency: "USD", countries: null }).countries).toBeNull();
  });

  it("an unknown site falls back to the currency's site", () => {
    expect(rowToPlan({ ...row, site: "elsewhere", currency: "USD", countries: null }).site).toBe("intl");
  });
});

describe("planCurrencyFor: what the admin form prices a plan in", () => {
  it("www is rupees; intl is dollars, or rupees when sold to India only", () => {
    expect(planCurrencyFor("pyqvault", null)).toBe("INR");
    expect(planCurrencyFor("intl", null)).toBe("USD");
    expect(planCurrencyFor("intl", ["IN"])).toBe("INR");
    expect(planCurrencyFor("intl", ["IN", "PK"])).toBe("USD");
    expect(planCurrencyFor("intl", ["US"])).toBe("USD");
  });
});

describe("parseCountries: the admin form's free-text list", () => {
  it("reads codes separated by commas or spaces, upper-cased; blank is everywhere", () => {
    expect(parseCountries("in, pk  US")).toEqual(["IN", "PK", "US"]);
    expect(parseCountries("   ")).toBeNull();
  });
});

describe("planLengthLabel: the MCAT pass's 90 days", () => {
  it("reads 90 days as 3 months", () => {
    expect(planLengthLabel({ durationDays: 90 })).toBe("3 months");
  });
});

describe("passScopesFor: the passes a check asks for", () => {
  it("the exam's own pass when the check knows its exam", () => {
    expect(passScopesFor("intl", "imat")).toEqual([SCOPE_IMAT]);
    expect(passScopesFor("pyqvault", "nda")).toEqual([SCOPE_MOCKS]);
  });

  it("otherwise any pass its site sells", () => {
    expect(passScopesFor("pyqvault", null)).toEqual([SCOPE_MOCKS]);
    expect(passScopesFor("intl", undefined)).toEqual(sitePassScopes("intl"));
  });
});

describe("the header's diamond: any pass", () => {
  const row = (scope: string) => ({
    id: "e", userId: "u", scope, source: "razorpay" as const, status: "active" as const,
    grantedAt: "2026-10-01T00:00:00Z", expiresAt: null, providerRef: null, note: null, grantedBy: null,
  });
  it("shows for the IMAT pass as well as the www pass", () => {
    expect(hasPassFromEntitlements([row(SCOPE_IMAT)], Date.now())).toBe(true);
    expect(hasPassFromEntitlements([row(SCOPE_MOCKS)], Date.now())).toBe(true);
    expect(hasPassFromEntitlements([], Date.now())).toBe(false);
  });
});

describe("holdsPassFor with several passes (a site-level check)", () => {
  it("any listed pass is enough", () => {
    expect(holdsPassFor({ hasPass: false, passScopes: [SCOPE_IMAT] }, [SCOPE_IMAT, SCOPE_MCAT])).toBe(true);
    expect(holdsPassFor({ hasPass: true }, [SCOPE_IMAT, SCOPE_MCAT])).toBe(false);
    expect(holdsPassFor({ hasPass: true }, [SCOPE_MOCKS])).toBe(true);
  });
});

describe("plansForBuyer: the cards /pricing shows", () => {
  const world = plan({ id: "imat-6m" });
  const india = plan({ id: "imat-india-6m", amountPaise: 99900, currency: "INR", countries: ["IN"] });
  const mcat = plan({ id: "mcat-3m", scope: SCOPE_MCAT, amountPaise: 2900, durationDays: 90 });
  const www = plan({ id: "mock-pass-6m", scope: SCOPE_MOCKS, site: "pyqvault", currency: "INR", amountPaise: 49900 });
  const all = [world, india, mcat, www];

  it("in India: the rupee IMAT card replaces the dollar one; MCAT stays", () => {
    expect(plansForBuyer(all, "intl", "IN").map((p) => p.id)).toEqual(["imat-india-6m", "mcat-3m"]);
  });

  it("elsewhere: the dollar cards only", () => {
    expect(plansForBuyer(all, "intl", "US").map((p) => p.id)).toEqual(["imat-6m", "mcat-3m"]);
    expect(plansForBuyer(all, "intl", null).map((p) => p.id)).toEqual(["imat-6m", "mcat-3m"]);
  });

  it("www is unchanged", () => {
    expect(plansForBuyer(all, "pyqvault", "IN").map((p) => p.id)).toEqual(["mock-pass-6m"]);
  });
});
