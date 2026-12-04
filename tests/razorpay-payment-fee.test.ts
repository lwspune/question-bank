/**
 * fetchPaymentFee (creator programme, 2026-12-04): Razorpay's own fee for one
 * payment, read from its Payments API. The creator's 50% is worked out on the
 * amount less this fee, so a fee that cannot be read is an error the report
 * lists, never a zero.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchPaymentFee } from "@/lib/billing/razorpay";

const realFetch = globalThis.fetch;

beforeEach(() => {
  process.env.RAZORPAY_KEY_ID = "rzp_test_x";
  process.env.RAZORPAY_KEY_SECRET = "secret";
});
afterEach(() => {
  globalThis.fetch = realFetch;
  vi.restoreAllMocks();
});

const answer = (status: number, body: unknown) =>
  vi.fn(async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;

describe("fetchPaymentFee", () => {
  it("reads the fee (GST on it included) in paise", async () => {
    globalThis.fetch = answer(200, { id: "pay_A1", amount: 25000, fee: 590, tax: 90, status: "captured" });
    expect(await fetchPaymentFee("pay_A1")).toEqual({ ok: true, feePaise: 590 });
  });

  it("is an error when Razorpay sends no fee", async () => {
    globalThis.fetch = answer(200, { id: "pay_A1", amount: 25000, status: "captured" });
    expect((await fetchPaymentFee("pay_A1")).ok).toBe(false);
  });

  it("is an error on a Razorpay error", async () => {
    globalThis.fetch = answer(400, { error: { description: "The id provided does not exist" } });
    expect(await fetchPaymentFee("pay_A1")).toEqual({ ok: false, error: "The id provided does not exist" });
  });

  it("refuses an id that is not a Razorpay payment id, without calling out", async () => {
    const f = answer(200, {});
    globalThis.fetch = f;
    expect((await fetchPaymentFee("txn_paddle1")).ok).toBe(false);
    expect((await fetchPaymentFee("pay_../orders")).ok).toBe(false);
    expect(f).not.toHaveBeenCalled();
  });
});
