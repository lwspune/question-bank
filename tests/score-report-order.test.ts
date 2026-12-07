import { describe, expect, it } from "vitest";
import { isScoreReportOrder, scoreReportForPaidOrder, stampScoreReportOrderNotes } from "@/lib/scoreCalc/reportOrder";
import { planForPaidOrder, type PaidOrder } from "@/lib/billing/plans";
import { decideWebhook } from "@/lib/billing/webhook";
import { ebookForPaidOrder } from "@/lib/ebooks/order";
import { answerCheckForPaidOrder } from "@/lib/answerSheets/checkOrder";
import { decidePaddleTransaction } from "@/lib/billing/paddle";

const USER = "11111111-1111-1111-1111-111111111111";
const order = (over: Partial<PaidOrder> = {}): PaidOrder => ({
  id: "order_1",
  status: "paid",
  amount_paid: 9900,
  currency: "INR",
  notes: stampScoreReportOrderNotes({ calculator: "rimc", sitting: "rimc-2026-dec", amountPaise: 9900 }, USER),
  ...over,
});

describe("decideWebhook for a score report", () => {
  const body = (o: PaidOrder) => ({ event: "order.paid", payload: { order: { entity: o }, payment: { entity: { id: "pay_1" } } } });

  it("grants the report to the buyer in the notes", () => {
    expect(decideWebhook(body(order()))).toEqual({
      action: "grant_score_report",
      userId: USER,
      paymentId: "pay_1",
      grant: { calculator: "rimc", sitting: "rimc-2026-dec", amountPaise: 9900 },
    });
  });

  it("skips an order that does not add up", () => {
    expect(decideWebhook(body(order({ amount_paid: 1 })))).toMatchObject({ action: "skip", reason: "amount does not match order" });
  });

  it("never reaches the pass, ebook or answer-check grants", () => {
    expect(planForPaidOrder(order(), USER).ok).toBe(false);
    expect(ebookForPaidOrder(order(), USER).ok).toBe(false);
    expect(answerCheckForPaidOrder(order(), USER).ok).toBe(false);
  });

  it("is never sold through Paddle", () => {
    const txn = {
      id: "txn_1",
      status: "paid",
      origin: "api",
      currency_code: "INR",
      created_at: "2026-12-06T10:00:00Z",
      custom_data: order().notes!,
      items: [{ quantity: 1, price: { type: "custom", unit_price: { amount: "9900", currency_code: "INR" } } }],
    };
    expect(decidePaddleTransaction(txn)).toMatchObject({ action: "skip", reason: "score reports are not sold through Paddle" });
  });
});

describe("score report order contract", () => {
  it("stamps the buyer, the calculator, the sitting and the price", () => {
    const notes = stampScoreReportOrderNotes({ calculator: "rimc", sitting: "rimc-2026-dec", amountPaise: 9900 }, USER);
    expect(isScoreReportOrder(notes)).toBe(true);
    expect(notes).toMatchObject({ userId: USER, calculator: "rimc", sitting: "rimc-2026-dec", amountPaise: "9900", currency: "INR" });
  });

  it("grants the report a paid order bought", () => {
    expect(scoreReportForPaidOrder(order(), USER)).toEqual({
      ok: true,
      grant: { calculator: "rimc", sitting: "rimc-2026-dec", amountPaise: 9900 },
    });
  });

  it("refuses an unpaid order, another account's, a short payment, or another product", () => {
    expect(scoreReportForPaidOrder(order({ status: "created" }), USER).ok).toBe(false);
    expect(scoreReportForPaidOrder(order(), "22222222-2222-2222-2222-222222222222").ok).toBe(false);
    expect(scoreReportForPaidOrder(order({ amount_paid: 100 }), USER).ok).toBe(false);
    expect(scoreReportForPaidOrder(order({ notes: { kind: "answer_check", userId: USER, amountPaise: "9900", currency: "INR" } }), USER).ok).toBe(false);
    expect(
      scoreReportForPaidOrder(order({ notes: { ...order().notes!, calculator: "jee-main" } }), USER).ok,
    ).toBe(false);
  });
});
