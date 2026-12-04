/**
 * The creator programme's money rules (owner, 2026-12-04; migration 0316).
 * A creator earns 50% of every purchase made by a student who joined through
 * their link, on the amount paid less Razorpay's own fee (no GST: not
 * registered), from the day they start until the day they end. A sale is held
 * 15 days so refunds fall out first; a refund after a payout comes off the
 * next one. A sale the rules cannot price (a Paddle or dollar payment, a fee
 * or amount not read) is listed for the owner, never guessed.
 * Spec for src/lib/creators/commission.ts.
 */
import { describe, it, expect } from "vitest";
import {
  CREATOR_COMMISSION_PCT,
  CREATOR_HOLD_DAYS,
  creatorStatement,
  rupees,
  saleLine,
  type CreatorSale,
  type CreatorTerms,
} from "@/lib/creators/commission";

const DAY = 24 * 60 * 60 * 1000;
const asOf = new Date("2026-12-31T12:00:00Z");
const daysAgo = (n: number) => new Date(asOf.getTime() - n * DAY).toISOString();

const terms: CreatorTerms = { pct: 50, startedAt: "2026-12-01T00:00:00Z", endedAt: null };

const sale = (over: Partial<CreatorSale> = {}): CreatorSale => ({
  paymentId: "pay_1",
  kind: "pass",
  paidAt: daysAgo(20),
  amountPaise: 25000,
  currency: "INR",
  provider: "razorpay",
  refunded: false,
  feePaise: 590, // 2% + 18% GST on the fee, as Razorpay reports it
  ...over,
});

describe("the terms", () => {
  it("are 50% with a 15-day hold", () => {
    expect(CREATOR_COMMISSION_PCT).toBe(50);
    expect(CREATOR_HOLD_DAYS).toBe(15);
  });
});

describe("one sale", () => {
  it("pays the creator's share of what is left after Razorpay's fee", () => {
    const line = saleLine(sale(), terms, asOf);
    expect(line.state).toBe("cleared");
    expect(line.netPaise).toBe(24410);
    expect(line.commissionPaise).toBe(12205);
  });

  it("rounds a half paisa down, never up", () => {
    expect(saleLine(sale({ amountPaise: 25001, feePaise: 0 }), terms, asOf).commissionPaise).toBe(12500);
  });

  it("uses the creator's own percentage", () => {
    expect(saleLine(sale({ feePaise: 0 }), { ...terms, pct: 30 }, asOf).commissionPaise).toBe(7500);
  });

  it("counts an ebook like a pass", () => {
    expect(saleLine(sale({ kind: "ebook", amountPaise: 9900, feePaise: 0 }), terms, asOf).commissionPaise).toBe(4950);
  });

  it("holds a sale for 15 days, then clears it", () => {
    expect(saleLine(sale({ paidAt: daysAgo(14) }), terms, asOf).state).toBe("held");
    expect(saleLine(sale({ paidAt: daysAgo(14) }), terms, asOf).commissionPaise).toBe(12205);
    expect(saleLine(sale({ paidAt: daysAgo(15) }), terms, asOf).state).toBe("cleared");
  });

  it("pays nothing on a refunded sale", () => {
    const line = saleLine(sale({ refunded: true }), terms, asOf);
    expect(line.state).toBe("refunded");
    expect(line.commissionPaise).toBe(0);
  });

  it("pays nothing before the start or from the end date on", () => {
    expect(saleLine(sale({ paidAt: "2026-11-30T23:59:59Z" }), terms, asOf).state).toBe("outside");
    const ended = { ...terms, endedAt: "2026-12-10T00:00:00Z" };
    expect(saleLine(sale({ paidAt: "2026-12-09T23:59:59Z" }), ended, asOf).state).toBe("cleared");
    const after = saleLine(sale({ paidAt: "2026-12-10T00:00:00Z" }), ended, asOf);
    expect(after.state).toBe("outside");
    expect(after.commissionPaise).toBe(0);
  });

  it("lists a sale it cannot price for the owner, and pays nothing on it", () => {
    for (const odd of [
      sale({ provider: "paddle" }),
      sale({ currency: "USD" }),
      sale({ feePaise: null }),
      sale({ amountPaise: null }),
    ]) {
      const line = saleLine(odd, terms, asOf);
      expect(line.state).toBe("check");
      expect(line.reason).toBeTruthy();
      expect(line.commissionPaise).toBe(0);
    }
  });

  it("never pays a negative share when the fee is larger than the sale", () => {
    expect(saleLine(sale({ amountPaise: 100, feePaise: 300 }), terms, asOf).commissionPaise).toBe(0);
  });
});

describe("a creator's statement", () => {
  const sales = [
    sale({ paymentId: "a", paidAt: daysAgo(25) }), // cleared 12205
    sale({ paymentId: "b", paidAt: daysAgo(3) }), // held 12205
    sale({ paymentId: "c", refunded: true }), // 0
    sale({ paymentId: "d", provider: "paddle" }), // check
  ];

  it("adds up cleared and held, and owes cleared less what was paid", () => {
    const s = creatorStatement(sales, terms, 5000, asOf);
    expect(s.clearedPaise).toBe(12205);
    expect(s.heldPaise).toBe(12205);
    expect(s.paidPaise).toBe(5000);
    expect(s.owedPaise).toBe(7205);
    expect(s.toCheck.map((l) => l.paymentId)).toEqual(["d"]);
    expect(s.lines).toHaveLength(4);
  });

  it("carries a refund after a payout into the next one as a negative balance", () => {
    const refundedLater = [sale({ paymentId: "a", paidAt: daysAgo(25), refunded: true })];
    expect(creatorStatement(refundedLater, terms, 12205, asOf).owedPaise).toBe(-12205);
  });

  it("lists sales newest first", () => {
    const s = creatorStatement(sales, terms, 0, asOf);
    expect(s.lines[0].paymentId).toBe("b");
  });
});

describe("rupees", () => {
  it("shows paise as rupees with Indian grouping", () => {
    expect(rupees(12205)).toBe("₹122.05");
    expect(rupees(12345600)).toBe("₹1,23,456.00");
    expect(rupees(-500)).toBe("-₹5.00");
  });
});
