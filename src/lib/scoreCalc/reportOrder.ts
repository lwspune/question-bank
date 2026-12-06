/**
 * The order contract for a score calculator's full report (migration 0325,
 * RIMC December 2026 Phase 3). Pure.
 *
 * Same rule as the pass, the ebook and the answer-sheet check: /api/billing/order
 * stamps the buyer, the calculator, the sitting and the price charged into the
 * Razorpay order notes, and every grant path reads them back, never the request
 * or today's price. `kind: "score_report"` is the switch, so no other grant path
 * can hand out something else for this order, and this one can hand out nothing
 * but a report.
 */
import type { PaidOrder } from "@/lib/billing/plans";

export const SCORE_REPORT_ORDER_KIND = "score_report";

/** The reports on sale: calculator -> sitting. One report per student per sitting. */
export const SCORE_REPORTS: Readonly<Record<string, string>> = { rimc: "rimc-2026-dec" };

export type ScoreReportGrant = { calculator: string; sitting: string; amountPaise: number };

/** What V tells students about the full report (2026-12-06). The price is data, so V points at the page for it. */
export const SCORE_REPORT_V_FACT =
  "RIMC full report: after checking their score on /score-calculator/rimc, a signed-in student can buy a one-time PDF report for that sitting " +
  "(the price is shown on the calculator; no pass includes it, and one report per student per sitting). It lists every question they lost marks on with the full solution, " +
  "where their marks went topic by topic, how their score compares with other students once enough have checked, and what to prepare for the viva-voce. " +
  "It is made from the answers saved on their phone, downloads at once, is emailed the first time, and can be downloaded again from /account.";

export function stampScoreReportOrderNotes(g: ScoreReportGrant, userId: string): Record<string, string> {
  return {
    kind: SCORE_REPORT_ORDER_KIND,
    userId,
    calculator: g.calculator,
    sitting: g.sitting,
    amountPaise: String(g.amountPaise),
    currency: "INR",
  };
}

export function isScoreReportOrder(notes: Record<string, string> | null | undefined): boolean {
  return notes?.kind === SCORE_REPORT_ORDER_KIND;
}

export function scoreReportForPaidOrder(
  order: PaidOrder,
  sessionUserId: string,
): { ok: true; grant: ScoreReportGrant } | { ok: false; reason: string } {
  if (order.status !== "paid") return { ok: false, reason: "order not paid" };
  const notes = order.notes ?? {};
  if (!isScoreReportOrder(notes)) return { ok: false, reason: "not a score report order" };
  if (!notes.userId || notes.userId !== sessionUserId) return { ok: false, reason: "order belongs to another account" };
  if (!notes.calculator || SCORE_REPORTS[notes.calculator] !== notes.sitting) return { ok: false, reason: "no such report" };
  const amount = Number(notes.amountPaise);
  if (!Number.isInteger(amount) || amount <= 0 || notes.currency !== "INR") return { ok: false, reason: "order notes incomplete" };
  if (order.amount_paid !== amount || order.currency !== notes.currency) return { ok: false, reason: "amount does not match order" };
  return { ok: true, grant: { calculator: notes.calculator, sitting: notes.sitting, amountPaise: amount } };
}
