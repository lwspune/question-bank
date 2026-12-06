/**
 * What the Razorpay webhook does with an event, decided from the payload alone.
 * Pure — the route verifies the signature, then dispatches on this.
 *
 * order.paid runs the same rule as /api/billing/verify (planForPaidOrder): the
 * grant comes from the notes our server stamped on the order, so the two grant
 * paths cannot disagree, and a plan edited after the order was created cannot
 * reject it. refund.processed revokes on a FULL refund only: the refund policy
 * says the pass ends when the refund is made, and a partial refund is a discount.
 */
import { planForPaidOrder, type OrderGrant, type PaidOrder } from "./plans";
import { orderGrantNote } from "./upgrade";
import { orderCarriesReferral } from "@/lib/referrals/referral";
import { ebookForPaidOrder, isEbookOrder, type EbookGrant } from "@/lib/ebooks/order";
import { answerCheckForPaidOrder, isAnswerCheckOrder, type AnswerCheckGrant } from "@/lib/answerSheets/checkOrder";
import { isScoreReportOrder, scoreReportForPaidOrder, type ScoreReportGrant } from "@/lib/scoreCalc/reportOrder";

export type WebhookDecision =
  /**
   * `note` marks a pass paid through a parent link (2026-11-09) or with points,
   * else null. `referral`: sold at a friend's referral price (0249), so the
   * inviter's reward is completed after the grant.
   */
  | {
      action: "grant";
      userId: string;
      paymentId: string;
      grant: OrderGrant;
      note: string | null;
      referral: boolean;
      /** The gateway that took the money (0271); absent = Razorpay. */
      provider?: "razorpay" | "paddle";
    }
  | { action: "grant_ebook"; userId: string; paymentId: string; grant: EbookGrant }
  /** One answer-sheet check (migration 0317): spent on one sheet, never a pass. */
  | { action: "grant_answer_check"; userId: string; paymentId: string; grant: AnswerCheckGrant }
  /** A score calculator's full report (migration 0325): one sitting's PDF, never a pass. */
  | { action: "grant_score_report"; userId: string; paymentId: string; grant: ScoreReportGrant }
  | { action: "revoke"; paymentId: string }
  | { action: "skip"; reason: string }
  | { action: "ignore"; event: string | undefined };

/** A decision that grants something: a pass, an ebook, an answer-sheet check or a score report. */
export type GrantDecision = Extract<WebhookDecision, { action: "grant" | "grant_ebook" | "grant_answer_check" | "grant_score_report" }>;

/** Does this decision grant something? */
export function isGrantDecision(decision: WebhookDecision): decision is GrantDecision {
  return (
    decision.action === "grant" ||
    decision.action === "grant_ebook" ||
    decision.action === "grant_answer_check" ||
    decision.action === "grant_score_report"
  );
}

type RefundPayment = {
  id?: string;
  amount?: number;
  amount_refunded?: number;
  refund_status?: string | null;
};

export type WebhookBody = {
  event?: string;
  payload?: {
    order?: { entity?: PaidOrder };
    payment?: { entity?: { id?: string } & RefundPayment };
    refund?: { entity?: { payment_id?: string } };
  };
};

export function decideWebhook(body: WebhookBody): WebhookDecision {
  const payload = body.payload ?? {};

  if (body.event === "order.paid") {
    const order = payload.order?.entity ?? {};
    const userId = order.notes?.userId;
    const paymentId = payload.payment?.entity?.id;
    if (!userId) return { action: "skip", reason: "no buyer in order notes" };
    if (!paymentId) return { action: "skip", reason: "no payment id" };
    // An ebook (2026-10-20) is bought once and kept: it never reaches the pass grant.
    if (isEbookOrder(order.notes)) {
      const book = ebookForPaidOrder(order, userId);
      if (!book.ok) return { action: "skip", reason: book.reason };
      return { action: "grant_ebook", userId, paymentId, grant: book.grant };
    }
    // An answer-sheet check (2026-12-04) pays for one sheet: it never reaches the pass grant either.
    if (isAnswerCheckOrder(order.notes)) {
      const check = answerCheckForPaidOrder(order, userId);
      if (!check.ok) return { action: "skip", reason: check.reason };
      return { action: "grant_answer_check", userId, paymentId, grant: check.grant };
    }
    // A score report (2026-12-06) is one sitting's PDF: it never reaches the pass grant either.
    if (isScoreReportOrder(order.notes)) {
      const report = scoreReportForPaidOrder(order, userId);
      if (!report.ok) return { action: "skip", reason: report.reason };
      return { action: "grant_score_report", userId, paymentId, grant: report.grant };
    }
    const decided = planForPaidOrder(order, userId);
    if (!decided.ok) return { action: "skip", reason: decided.reason };
    return {
      action: "grant",
      userId,
      paymentId,
      grant: decided.grant,
      note: orderGrantNote(order.notes),
      referral: orderCarriesReferral(order.notes),
    };
  }

  if (body.event === "refund.processed") {
    const payment = payload.payment?.entity ?? {};
    const paymentId = payment.id || payload.refund?.entity?.payment_id;
    if (!paymentId) return { action: "skip", reason: "no payment id" };
    const full =
      payment.refund_status === "full" ||
      (typeof payment.amount === "number" &&
        typeof payment.amount_refunded === "number" &&
        payment.amount_refunded >= payment.amount);
    if (!full) return { action: "skip", reason: "partial refund" };
    return { action: "revoke", paymentId };
  }

  return { action: "ignore", event: body.event };
}
