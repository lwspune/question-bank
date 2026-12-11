/**
 * The superadmin data-partners page's input rules (Phase 5): what a partner,
 * a login and an exam's dates must look like before anything is written.
 * They mirror migration 0344's CHECKs, so a bad value is caught with a
 * plain message instead of a database error.
 */
import { describe, it, expect } from "vitest";
import {
  PARTNER_STATUSES,
  partnerStatusLabel,
  validateGrantDates,
  validateLanguages,
  validateLoginInput,
  validatePartnerInput,
  validatePartnerStatus,
} from "@/lib/dataApi/partnerAdminRules";

describe("validatePartnerInput", () => {
  const good = { name: "  Acme Learning ", contactEmail: " Tech@Acme.in ", licenceEndsOn: "2027-12-31", notes: " Invoice 12 " };

  it("trims, lower-cases the email and keeps a date and notes", () => {
    expect(validatePartnerInput(good)).toEqual({
      ok: true,
      value: { name: "Acme Learning", contact_email: "tech@acme.in", licence_ends_on: "2027-12-31", notes: "Invoice 12" },
    });
  });

  it("turns an empty licence end and empty notes into null", () => {
    const r = validatePartnerInput({ ...good, licenceEndsOn: " ", notes: "" });
    expect(r.ok && r.value.licence_ends_on).toBeNull();
    expect(r.ok && r.value.notes).toBeNull();
  });

  it("refuses an empty or too long name", () => {
    expect(validatePartnerInput({ ...good, name: "   " }).ok).toBe(false);
    expect(validatePartnerInput({ ...good, name: "x".repeat(121) }).ok).toBe(false);
    expect(validatePartnerInput({ ...good, name: "x".repeat(120) }).ok).toBe(true);
  });

  it("refuses an email the database would refuse", () => {
    for (const e of ["", "acme", "a@b", "a b@c.in", "a@b .in"]) {
      expect(validatePartnerInput({ ...good, contactEmail: e }).ok, e).toBe(false);
    }
  });

  it("refuses a date that is not a real YYYY-MM-DD day", () => {
    for (const d of ["2027-02-30", "31-12-2027", "2027-1-5", "tomorrow"]) {
      expect(validatePartnerInput({ ...good, licenceEndsOn: d }).ok, d).toBe(false);
    }
  });

  it("refuses notes over 2,000 characters", () => {
    expect(validatePartnerInput({ ...good, notes: "n".repeat(2001) }).ok).toBe(false);
  });

  it("refuses values that are not text", () => {
    expect(validatePartnerInput({ ...good, name: 5 as unknown as string }).ok).toBe(false);
  });
});

describe("validatePartnerStatus", () => {
  it("accepts the three statuses the database allows", () => {
    expect(PARTNER_STATUSES).toEqual(["active", "suspended", "ended"]);
    for (const s of PARTNER_STATUSES) expect(validatePartnerStatus(s)).toEqual({ ok: true, status: s });
  });

  it("refuses anything else", () => {
    expect(validatePartnerStatus("paused").ok).toBe(false);
    expect(validatePartnerStatus(undefined).ok).toBe(false);
  });

  it("names them as the page shows them", () => {
    expect(partnerStatusLabel("active")).toBe("Active");
    expect(partnerStatusLabel("suspended")).toBe("Paused");
    expect(partnerStatusLabel("ended")).toBe("Ended");
  });
});

describe("validateLoginInput", () => {
  const good = { email: " Dev@Acme.in ", password: "long-enough-1", role: "owner" };

  it("lower-cases the email and keeps the role", () => {
    expect(validateLoginInput(good)).toEqual({ ok: true, value: { email: "dev@acme.in", password: "long-enough-1", role: "owner" } });
  });

  it("refuses a short password, a bad email or an unknown role", () => {
    expect(validateLoginInput({ ...good, password: "short" }).ok).toBe(false);
    expect(validateLoginInput({ ...good, email: "dev" }).ok).toBe(false);
    expect(validateLoginInput({ ...good, role: "admin" }).ok).toBe(false);
  });
});

describe("validateGrantDates", () => {
  it("accepts an end on or after the start", () => {
    expect(validateGrantDates("2026-12-01", "2027-11-30")).toEqual({ ok: true, startsOn: "2026-12-01", endsOn: "2027-11-30" });
    expect(validateGrantDates("2026-12-01", "2026-12-01").ok).toBe(true);
  });

  it("refuses an end before the start", () => {
    const r = validateGrantDates("2027-01-02", "2027-01-01");
    expect(r.ok).toBe(false);
    expect(!r.ok && r.message).toMatch(/end/i);
  });

  it("refuses a missing or impossible date", () => {
    expect(validateGrantDates("", "2027-01-01").ok).toBe(false);
    expect(validateGrantDates("2027-01-01", "2027-13-01").ok).toBe(false);
  });
});

describe("validateLanguages", () => {
  it("keeps the ticked languages once each, in the list's own order", () => {
    expect(validateLanguages(["te", "hi", "te"])).toEqual({ ok: true, languages: ["hi", "te"] });
    expect(validateLanguages([])).toEqual({ ok: true, languages: [] });
  });

  it("refuses English, an unknown code or anything that is not a list of codes", () => {
    expect(validateLanguages(["en"]).ok).toBe(false);
    expect(validateLanguages(["fr"]).ok).toBe(false);
    expect(validateLanguages("hi").ok).toBe(false);
    expect(validateLanguages([1]).ok).toBe(false);
  });
});
