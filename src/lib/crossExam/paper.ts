/**
 * Name an exam twin's paper the way students know it ("NDA 2 2023",
 * "MHT-CET 10 May 2025 S2"), with the homework plans' sitting labels, so a
 * paper is named the same on /homework and under a board question. An exam
 * with no labeller of its own, or a row its labeller cannot read, falls back
 * to exam, month and year: a label must never break a page.
 */
import { getExamByName } from "@/lib/exam/examContext";
import { cdsSittingLabel, cetSittingLabel, jeeSittingLabel, ndaSittingLabel } from "@/lib/homework/sittings";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function monthIndex(month: string | null): number {
  if (!month) return 0;
  const i = MONTHS.findIndex((m) => month.startsWith(m));
  return i + 1;
}

const LABELLERS: Record<string, (year: number, month: string | null, note: string | null) => string> = {
  NDA: (y, m) => ndaSittingLabel(y, m),
  CDS: (y, m) => cdsSittingLabel(y, m),
  "MHT-CET": (y, m, n) => `MHT-CET ${cetSittingLabel(y, m, n)}`,
  "JEE Mains": (y, _m, n) => `JEE Mains ${jeeSittingLabel(y, n)}`,
};

/**
 * JEE Mains rows carry no pyq_month (2026-12-03): the day lives in the label
 * ("JEE Mains 29 Jan 2024"), so "newest first" reads it from there, the day as
 * a fraction of the month. A 2021 numbered paper has no date: month 0.
 */
function orderFromLabel(year: number, paper: string): number | null {
  const m = / (\d{1,2}) ([A-Z][a-z]{2}) \d{4}/.exec(paper);
  if (!m) return null;
  const mi = monthIndex(m[2]);
  // One division, so 29 Jan 2024 is exactly 202401.29 (no float drift from adding).
  return mi > 0 ? (year * 10000 + mi * 100 + Number(m[1])) / 100 : null;
}

export function twinPaper(
  examName: string,
  year: number,
  month: string | null,
  note: string | null
): { examLabel: string; paper: string; paperOrder: number } {
  const examLabel = getExamByName(examName)?.displayName ?? examName;
  const mi = monthIndex(month);
  const fallback = mi > 0 ? `${examLabel} ${MONTHS[mi - 1]} ${year}` : `${examLabel} ${year}`;
  let paper = fallback;
  let paperOrder = year * 100 + mi;
  const labeller = LABELLERS[examName];
  if (labeller) {
    try {
      paper = labeller(year, month, note);
      if (mi === 0) paperOrder = orderFromLabel(year, paper) ?? paperOrder;
    } catch {
      paper = fallback;
    }
  }
  return { examLabel, paper, paperOrder };
}
