/**
 * Paid answer-sheet checks (2026-12-04): the order contract and the webhook.
 *
 * A check is bought once and spent on one sheet, so it is neither a pass (no
 * scope, no expiry) nor an ebook. The order notes carry `kind: "answer_check"`
 * and the price charged, stamped by the server; every grant path (verify, the
 * webhook, the return check, the payment check) reads them and nothing else.
 */
import { describe, it, expect } from "vitest";
import {
  answerCheckForPaidOrder,
  isAnswerCheckOrder,
  stampAnswerCheckOrderNotes,
} from "@/lib/answerSheets/checkOrder";
import { checkStateFromRows } from "@/lib/answerSheets/checkState";
import { decideWebhook } from "@/lib/billing/webhook";
import { planForPaidOrder } from "@/lib/billing/plans";
import { ebookForPaidOrder, isEbookOrder } from "@/lib/ebooks/order";
import { decidePaddleTransaction } from "@/lib/billing/paddle";

const notes = (over: Record<string, string> = {}) => ({ ...stampAnswerCheckOrderNotes(9900, "u1"), ...over });
const paid = (over: Record<string, unknown> = {}) => ({
  status: "paid",
  amount_paid: 9900,
  currency: "INR",
  notes: notes(),
  ...over,
});

describe("stampAnswerCheckOrderNotes", () => {
  it("records the buyer and the price charged", () => {
    expect(notes()).toEqual({ kind: "answer_check", userId: "u1", amountPaise: "9900", currency: "INR" });
  });

  it("is told apart from a pass order and an ebook order", () => {
    expect(isAnswerCheckOrder(notes())).toBe(true);
    expect(isAnswerCheckOrder({ planId: "mock-pass-6m", scope: "mocks" })).toBe(false);
    expect(isAnswerCheckOrder({ kind: "ebook", ebookSlug: "x" })).toBe(false);
    expect(isAnswerCheckOrder(null)).toBe(false);
    expect(isEbookOrder(notes())).toBe(false);
  });
});

describe("answerCheckForPaidOrder", () => {
  it("grants a paid order to the buyer it was stamped for", () => {
    expect(answerCheckForPaidOrder(paid(), "u1")).toEqual({ ok: true, grant: { amountPaise: 9900 } });
  });

  it("refuses an unpaid order, another buyer, a short payment and incomplete notes", () => {
    expect(answerCheckForPaidOrder(paid({ status: "attempted" }), "u1")).toEqual({ ok: false, reason: "order not paid" });
    expect(answerCheckForPaidOrder(paid(), "u2")).toMatchObject({ ok: false, reason: "order belongs to another account" });
    expect(answerCheckForPaidOrder(paid({ amount_paid: 100 }), "u1")).toMatchObject({ ok: false, reason: "amount does not match order" });
    expect(answerCheckForPaidOrder(paid({ currency: "USD" }), "u1")).toMatchObject({ ok: false });
    expect(answerCheckForPaidOrder(paid({ notes: notes({ amountPaise: "0" }) }), "u1")).toMatchObject({ ok: false, reason: "order notes incomplete" });
    expect(answerCheckForPaidOrder(paid({ notes: { planId: "p", scope: "mocks", userId: "u1" } }), "u1")).toMatchObject({
      ok: false,
      reason: "not an answer-check order",
    });
  });

  it("never reaches the pass grant or the ebook grant", () => {
    expect(planForPaidOrder(paid(), "u1").ok).toBe(false);
    expect(ebookForPaidOrder(paid(), "u1").ok).toBe(false);
  });
});

describe("decideWebhook for an answer check", () => {
  const body = (order: Record<string, unknown>) => ({
    event: "order.paid",
    payload: { order: { entity: order }, payment: { entity: { id: "pay_1" } } },
  });

  it("grants one check to the buyer in the notes", () => {
    expect(decideWebhook(body(paid()))).toEqual({
      action: "grant_answer_check",
      userId: "u1",
      paymentId: "pay_1",
      grant: { amountPaise: 9900 },
    });
  });

  it("skips an order that does not add up", () => {
    expect(decideWebhook(body(paid({ amount_paid: 1 })))).toMatchObject({ action: "skip", reason: "amount does not match order" });
  });

  it("is never sold through Paddle", () => {
    const txn = {
      id: "txn_1",
      status: "paid",
      origin: "api",
      currency_code: "INR",
      created_at: "2026-12-04T10:00:00Z",
      custom_data: notes(),
      items: [{ quantity: 1, price: { type: "custom", unit_price: { amount: "9900", currency_code: "INR" } } }],
    };
    expect(decidePaddleTransaction(txn)).toMatchObject({ action: "skip", reason: "answer checks are not sold through Paddle" });
  });
});

describe("checkStateFromRows", () => {
  it("offers the free check to a student who never had one", () => {
    expect(checkStateFromRows([])).toEqual({ freeAvailable: true, ready: 0 });
  });

  it("counts active checks not yet on a queued sheet, including one held by an unfinished upload", () => {
    expect(
      checkStateFromRows([
        { kind: "free", status: "active", submissionStatus: "graded" },
        { kind: "paid", status: "active", submissionStatus: null },
        { kind: "paid", status: "active", submissionStatus: "uploading" },
        { kind: "paid", status: "active", submissionStatus: "submitted" },
        { kind: "paid", status: "revoked", submissionStatus: null },
      ])
    ).toEqual({ freeAvailable: false, ready: 2 });
  });

  it("counts a free check given back by an unreadable sheet as ready, not as a new free one", () => {
    expect(checkStateFromRows([{ kind: "free", status: "active", submissionStatus: null }])).toEqual({
      freeAvailable: false,
      ready: 1,
    });
  });
});
