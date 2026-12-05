/**
 * Selling one answer-sheet check (migration 0317). Pure.
 *
 * The price is today's `paywall_settings.answer_check_price_paise`, read by
 * the order route and stamped into the order (lib/answerSheets/checkOrder.ts).
 */
import { canSendWithoutPaying, type CheckState } from "./checkState";

export type AnswerCheckOrderTerms = { ok: true; amountPaise: number } | { ok: false; status: 409; error: string };

export function answerCheckOrderTerms(state: CheckState, pricePaise: number): AnswerCheckOrderTerms {
  if (canSendWithoutPaying(state)) {
    return { ok: false, status: 409, error: "You already have a check ready. Send your answer sheet with it." };
  }
  return { ok: true, amountPaise: pricePaise };
}

/** The database's ceiling (migration 0317's CHECK), in rupees. */
export const MAX_ANSWER_CHECK_RUPEES = 10000;

/** The owner's price in whole rupees, as paise, or why it is refused. */
export function parseAnswerCheckPrice(input: unknown): { ok: true; paise: number } | { ok: false; message: string } {
  const rupees = typeof input === "string" && input.trim() !== "" ? Number(input) : input;
  if (typeof rupees !== "number" || !Number.isInteger(rupees) || rupees < 1 || rupees > MAX_ANSWER_CHECK_RUPEES) {
    return { ok: false, message: `The price must be whole rupees, from 1 to ${MAX_ANSWER_CHECK_RUPEES}.` };
  }
  return { ok: true, paise: rupees * 100 };
}
