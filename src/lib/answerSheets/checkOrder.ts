/**
 * The order contract for one answer-sheet check (migration 0317). Pure.
 *
 * Same rule as the pass and the ebook (lib/billing/plans.ts,
 * lib/ebooks/order.ts): /api/billing/order stamps the buyer and the price
 * charged into the Razorpay order notes, and every grant path reads them back,
 * never the request or today's price. So a price edited while a checkout is
 * open cannot reject it, and a client cannot pick its own price.
 *
 * `kind: "answer_check"` is the switch. planForPaidOrder refuses this order
 * (its notes carry no sellable scope) and ebookForPaidOrder refuses it (its
 * kind is not "ebook"), so no grant path can hand out another product for it.
 */
import type { PaidOrder } from "@/lib/billing/plans";

export const ANSWER_CHECK_ORDER_KIND = "answer_check";

export function stampAnswerCheckOrderNotes(amountPaise: number, userId: string): Record<string, string> {
  return { kind: ANSWER_CHECK_ORDER_KIND, userId, amountPaise: String(amountPaise), currency: "INR" };
}

export function isAnswerCheckOrder(notes: Record<string, string> | null | undefined): boolean {
  return notes?.kind === ANSWER_CHECK_ORDER_KIND;
}

export type AnswerCheckGrant = { amountPaise: number };

export function answerCheckForPaidOrder(
  order: PaidOrder,
  sessionUserId: string
): { ok: true; grant: AnswerCheckGrant } | { ok: false; reason: string } {
  if (order.status !== "paid") return { ok: false, reason: "order not paid" };
  const notes = order.notes ?? {};
  if (!isAnswerCheckOrder(notes)) return { ok: false, reason: "not an answer-check order" };
  if (!notes.userId || notes.userId !== sessionUserId) {
    return { ok: false, reason: "order belongs to another account" };
  }
  const amount = Number(notes.amountPaise);
  if (!Number.isInteger(amount) || amount <= 0 || notes.currency !== "INR") {
    return { ok: false, reason: "order notes incomplete" };
  }
  if (order.amount_paid !== amount || order.currency !== notes.currency) {
    return { ok: false, reason: "amount does not match order" };
  }
  return { ok: true, grant: { amountPaise: amount } };
}
