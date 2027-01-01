/**
 * What V tells a student about answer-sheet checking (migration 0317). Pure.
 *
 * Kept beside the feature's code (CLAUDE.md "V is told about everything a
 * student can see or pay for"), so a rule changed here changes what V says.
 * The price is read with the free limits (public.free_limits(), one call that
 * V already makes), so V quotes what the pricing page says today.
 */
import { formatPrice } from "@/lib/billing/plans";

export function answerCheckVFact(pricePaise: number | null): string {
  const price =
    pricePaise === null
      ? "every sheet after that is paid for once, and the price shows in the upload box"
      : `every sheet after that costs ${formatPrice(pricePaise, "INR")}, paid once in the upload box`;
  return [
    "Answer-sheet checking: on a board past paper at /question-papers, a student writes the paper on paper, then uploads photos of their answers in the paper's \"Get your answers checked\" box.",
    "Every question is marked, with what earned the marks and what was missing, within 48 hours; the report is at /me/answer-sheets, with the marks added up chapter by chapter, weakest first, each with a practice link, and a PDF to download.",
    `A student's first sheet is checked free; ${price}.`,
    "It is not part of any pass, so a Premium Pass holder pays for a sheet too.",
    "A paid check is not refundable, used or not; if we cannot read a sheet, they can upload again free.",
    "Mention the price or the free first sheet only when asked about cost.",
  ].join(" ");
}

/** The price free_limits() returns, or null if it is missing or unreadable. */
export function answerCheckPriceFromRow(row: Record<string, unknown> | null): number | null {
  const v = row?.answerCheckPricePaise;
  return typeof v === "number" ? v : null;
}
