/**
 * What V says about answer-sheet checking (2026-12-04). The price is today's
 * paywall_settings.answer_check_price_paise, read with the free limits, so a
 * price edited at /dashboard/pricing is what V quotes next message.
 */
import { describe, it, expect } from "vitest";
import { answerCheckPriceFromRow, answerCheckVFact } from "@/lib/answerSheets/vFact";

describe("answerCheckVFact", () => {
  it("names where it lives, the turnaround, the first free sheet and today's price", () => {
    const fact = answerCheckVFact(9900);
    expect(fact).toContain("/question-papers");
    expect(fact).toContain("48 hours");
    expect(fact).toContain("/me/answer-sheets");
    expect(fact).toMatch(/first sheet is checked free/i);
    expect(fact).toContain("₹99");
  });

  it("says the report shows marks chapter by chapter", () => {
    expect(answerCheckVFact(9900)).toMatch(/chapter by chapter/i);
  });

  it("says no pass includes it, so a Premium Pass holder pays too", () => {
    expect(answerCheckVFact(9900)).toMatch(/not part of any pass/i);
  });

  it("says a paid check is never refunded, and an unreadable sheet goes again free", () => {
    const fact = answerCheckVFact(9900);
    expect(fact).toMatch(/upload again free/i);
    expect(fact).toMatch(/not refundable, used or not/i);
  });

  it("quotes no price it could not read", () => {
    const fact = answerCheckVFact(null);
    expect(fact).not.toMatch(/₹/);
    expect(fact).toMatch(/price shows in the upload box/i);
  });

  it("has no em dash", () => {
    expect(answerCheckVFact(9900)).not.toMatch(/—|–/);
  });
});

describe("answerCheckPriceFromRow", () => {
  it("reads the price from free_limits(), or null", () => {
    expect(answerCheckPriceFromRow({ answerCheckPricePaise: 14900 })).toBe(14900);
    expect(answerCheckPriceFromRow({ answerCheckPricePaise: "x" })).toBeNull();
    expect(answerCheckPriceFromRow({})).toBeNull();
    expect(answerCheckPriceFromRow(null)).toBeNull();
  });
});
