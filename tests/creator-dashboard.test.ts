/**
 * /dashboard/creators' pure numbers (migration 0319): sign-ups by IST day, the
 * applicant's profile line, and a creator's buyers, purchases and sales counted
 * only from sales that earn commission (refunds and out-of-window ones left out).
 */
import { describe, it, expect } from "vitest";
import { applicantProfileLine, saleCounts, signupsByDay, signupsSince } from "@/lib/creators/dashboard";
import type { SaleLine } from "@/lib/creators/commission";

describe("signupsByDay", () => {
  it("counts joins per IST day, oldest first, zeros included", () => {
    const asOf = new Date("2026-12-05T06:00:00Z"); // 11:30 IST, 5 Dec
    const joins = [
      "2026-12-04T19:00:00Z", // 00:30 IST 5 Dec
      "2026-12-04T10:00:00Z", // 15:30 IST 4 Dec
      "2026-12-04T11:00:00Z",
      "2026-11-01T00:00:00Z", // outside the window
    ];
    expect(signupsByDay(joins, asOf, 3)).toEqual([
      { day: "2026-12-03", n: 0 },
      { day: "2026-12-04", n: 2 },
      { day: "2026-12-05", n: 1 },
    ]);
  });

  it("counts joins in the last N days", () => {
    const asOf = new Date("2026-12-05T06:00:00Z");
    expect(signupsSince(["2026-12-04T00:00:00Z", "2026-11-20T00:00:00Z"], asOf, 7)).toBe(1);
  });
});

describe("applicantProfileLine", () => {
  it("names the stage and the exams they prepare for", () => {
    expect(applicantProfileLine("college", ["ssc-cgl"])).toBe("College, SSC CGL");
    expect(applicantProfileLine(null, ["not-an-exam", "ssc-cgl", "cds"])).toBe("SSC CGL");
    expect(applicantProfileLine("class-12", [])).toBe("Class 12");
    expect(applicantProfileLine(null, [])).toBe("No profile yet");
    expect(applicantProfileLine("college", ["ssc-cgl", "ssc-cgl"])).toBe("College, SSC CGL");
  });
});

describe("saleCounts", () => {
  const line = (buyerId: string, state: SaleLine["state"], amountPaise: number): SaleLine => ({
    paymentId: "pay_" + Math.random().toString(36).slice(2),
    kind: "pass",
    paidAt: "2026-12-01T00:00:00Z",
    amountPaise,
    currency: "INR",
    provider: "razorpay",
    refunded: state === "refunded",
    feePaise: 1000,
    buyerId,
    state,
    netPaise: amountPaise - 1000,
    commissionPaise: 0,
  });

  it("counts buyers, purchases and sales from earning sales only", () => {
    expect(
      saleCounts([
        line("a", "cleared", 44900),
        line("a", "held", 14900),
        line("b", "check", 19900),
        line("c", "refunded", 44900),
        line("d", "outside", 44900),
      ])
    ).toEqual({ buyers: 2, purchases: 3, salesPaise: 79700 });
  });
});
