/**
 * Selling one answer-sheet check (2026-12-04): what an order may charge, and
 * the price the owner types at /dashboard/pricing.
 *
 * A student with a check still to use (the free first one, a paid one whose
 * upload never finished, one given back by an unreadable sheet) is never sold
 * another: the box sends their sheet with the one they have.
 */
import { describe, it, expect } from "vitest";
import { answerCheckOrderTerms, parseAnswerCheckPrice } from "@/lib/answerSheets/checkout";

describe("answerCheckOrderTerms", () => {
  it("charges today's price to a student with nothing to send with", () => {
    expect(answerCheckOrderTerms({ freeAvailable: false, ready: 0 }, 9900)).toEqual({ ok: true, amountPaise: 9900 });
  });

  it("refuses to sell a check to a student who still has one", () => {
    expect(answerCheckOrderTerms({ freeAvailable: true, ready: 0 }, 9900)).toMatchObject({ ok: false, status: 409 });
    expect(answerCheckOrderTerms({ freeAvailable: false, ready: 1 }, 9900)).toMatchObject({ ok: false, status: 409 });
  });
});

describe("parseAnswerCheckPrice", () => {
  it("takes whole rupees and stores paise", () => {
    expect(parseAnswerCheckPrice(99)).toEqual({ ok: true, paise: 9900 });
    expect(parseAnswerCheckPrice("149")).toEqual({ ok: true, paise: 14900 });
  });

  it("refuses zero, fractions, nonsense and a price past the database's ceiling", () => {
    expect(parseAnswerCheckPrice(0).ok).toBe(false);
    expect(parseAnswerCheckPrice(99.5).ok).toBe(false);
    expect(parseAnswerCheckPrice("abc").ok).toBe(false);
    expect(parseAnswerCheckPrice(10001).ok).toBe(false);
  });
});
