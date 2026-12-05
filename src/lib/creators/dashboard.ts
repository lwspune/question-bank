/**
 * The pure numbers on /dashboard/creators (migration 0319): sign-ups by IST
 * day, who an applicant says they are, and a creator's buyers, purchases and
 * sales, counted from the sales that earn commission (cleared, waiting, or to
 * check), never refunds or sales outside their creator dates.
 */
import { getExamBySlug } from "@/lib/exam/examContext";
import { STAGE_LABELS, type Stage } from "@/lib/profile/onboarding";
import type { SaleLine } from "./commission";

const DAY_MS = 24 * 60 * 60 * 1000;
const IST_MS = 330 * 60 * 1000;

const istDay = (ms: number) => new Date(ms + IST_MS).toISOString().slice(0, 10);

/** Joins per IST day for the last `days` days up to asOf's day, oldest first. */
export function signupsByDay(joins: readonly string[], asOf: Date, days: number): { day: string; n: number }[] {
  const out = Array.from({ length: days }, (_, i) => ({ day: istDay(asOf.getTime() - (days - 1 - i) * DAY_MS), n: 0 }));
  const at = new Map(out.map((d, i) => [d.day, i]));
  for (const j of joins) {
    const i = at.get(istDay(Date.parse(j)));
    if (i !== undefined) out[i].n += 1;
  }
  return out;
}

/** Joins in the last `days` x 24 hours. */
export function signupsSince(joins: readonly string[], asOf: Date, days: number): number {
  const from = asOf.getTime() - days * DAY_MS;
  return joins.filter((j) => Date.parse(j) >= from).length;
}

/** "College, SSC CGL": the stage they gave and the first exam they prepare for. */
export function applicantProfileLine(stage: string | null, exams: readonly string[]): string {
  const parts: string[] = [];
  if (stage === "college") parts.push("College");
  else if (stage && stage in STAGE_LABELS) parts.push(STAGE_LABELS[stage as Stage]);
  const exam = [...new Set(exams)].map((s) => getExamBySlug(s)?.displayName).find(Boolean);
  if (exam) parts.push(exam);
  return parts.length ? parts.join(", ") : "No profile yet";
}

const EARNING: ReadonlySet<SaleLine["state"]> = new Set(["cleared", "held", "check"]);

export function saleCounts(lines: readonly SaleLine[]): { buyers: number; purchases: number; salesPaise: number } {
  const earning = lines.filter((l) => EARNING.has(l.state));
  return {
    buyers: new Set(earning.map((l) => l.buyerId).filter(Boolean)).size,
    purchases: earning.length,
    salesPaise: earning.reduce((t, l) => t + (l.amountPaise ?? 0), 0),
  };
}
