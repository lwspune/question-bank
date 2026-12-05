/**
 * The Teacher Plan (TEACHER_SITE_SPEC.md, owner 2026-12-05): ₹1,999 for a year,
 * sold on createquestionpaper.pyqvault.com under the `teacher` scope. www never
 * offers it: not on /pricing and not at any wall, even though `teacher` covers
 * everything the Premium Pass does.
 */
import { describe, it, expect } from "vitest";
import { offerForNeed, plansForBuyer, teacherSitePlan, TEACHER_SITE_SCOPES, type Plan } from "@/lib/billing/plans";
import { SCOPE_DOWNLOADS, SCOPE_MOCKS, SCOPE_TEACHER } from "@/lib/entitlements/access";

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

const premium = plan({ id: "mock-pass-6m", scope: SCOPE_MOCKS, amountPaise: 49900 });
const teacher = plan({ id: "teacher-pass-1y", scope: SCOPE_TEACHER, amountPaise: 199900, durationDays: 365, sortOrder: 2 });

describe("the Teacher Plan stays off www", () => {
  it("is a teacher-site scope", () => {
    expect(TEACHER_SITE_SCOPES).toEqual([SCOPE_TEACHER]);
  });

  it("is never a /pricing card", () => {
    expect(plansForBuyer([premium, teacher], "pyqvault", "IN").map((p) => p.id)).toEqual(["mock-pass-6m"]);
  });

  it("is never a wall's offer, even when it is the only pass that covers the need", () => {
    expect(offerForNeed([premium, teacher], SCOPE_DOWNLOADS, "pyqvault", "IN")?.id).toBe("mock-pass-6m");
    expect(offerForNeed([teacher], SCOPE_DOWNLOADS, "pyqvault", "IN")).toBeNull();
  });
});

describe("the teacher site's plan", () => {
  it("is the active teacher-scope plan", () => {
    expect(teacherSitePlan([premium, teacher], "IN")?.id).toBe("teacher-pass-1y");
  });

  it("is none while that plan is switched off", () => {
    expect(teacherSitePlan([premium, { ...teacher, active: false }], "IN")).toBeNull();
  });

  it("is the buyer's country price where one is set, else the plan sold everywhere", () => {
    const uae = { ...teacher, id: "teacher-pass-uae", amountPaise: 4999_00, countries: ["AE"] };
    expect(teacherSitePlan([teacher, uae], "AE")?.id).toBe("teacher-pass-uae");
    expect(teacherSitePlan([teacher, uae], "IN")?.id).toBe("teacher-pass-1y");
    expect(teacherSitePlan([uae], "IN")).toBeNull();
  });
});
