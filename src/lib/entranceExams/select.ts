/**
 * Pure helpers for /entrance-exams-after-12th: when is an exam's form open,
 * how is that said in words, and how are exams grouped by deadline.
 *
 * Dates are compared as strings ("YYYY-MM-DD" sorts as a date) against today's
 * IST date, passed in so every helper is testable without a clock.
 *
 * The one rule a student relies on: an exam is "open" only on a date the body
 * itself gave. An expected window (last year's, carried forward) is a guess,
 * so it is never shown as open, and no day count is given for it.
 */
import type { EntranceExam, Registration } from "./catalog";

export const ENTRANCE_EXAMS_PATH = "/entrance-exams-after-12th";

/** Today's date in India, "YYYY-MM-DD". */
export function todayIst(now: Date = new Date()): string {
  return new Date(now.getTime() + 5.5 * 3600_000).toISOString().slice(0, 10);
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const isFullDate = (d: string) => d.length === 10;

/** A month ("YYYY-MM") becomes its last day; a full date is left alone. */
export function monthEnd(d: string): string {
  if (isFullDate(d)) return d;
  const [y, m] = d.split("-").map(Number);
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return `${d}-${String(last).padStart(2, "0")}`;
}

function monthWords(d: string): string {
  const [y, m] = d.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/** "22 December 2026" for a full date, "December 2026" for a month. */
export function dateWords(d: string): string {
  if (!isFullDate(d)) return monthWords(d);
  const day = Number(d.slice(8, 10));
  return `${day} ${monthWords(d.slice(0, 7))}`;
}

function rangeWords(from: string, to: string): string {
  if (from.slice(0, 7) === to.slice(0, 7) && !isFullDate(from) && !isFullDate(to)) return monthWords(from);
  if (from.slice(0, 4) === to.slice(0, 4)) {
    const left = isFullDate(from) ? `${Number(from.slice(8, 10))} ${MONTHS[Number(from.slice(5, 7)) - 1]}` : MONTHS[Number(from.slice(5, 7)) - 1];
    return `${left} to ${dateWords(to)}`;
  }
  return `${dateWords(from)} to ${dateWords(to)}`;
}

export type RegistrationState = "open" | "upcoming" | "closed" | "unknown";

export function registrationState(r: Registration, today: string): RegistrationState {
  if (!r.opens && !r.closes) return "unknown";
  if (r.closes && today > monthEnd(r.closes)) return "closed";
  if (r.status !== "expected" && r.opens) {
    // A month-only opening has certainly started only once that month is over.
    const started = isFullDate(r.opens) ? r.opens <= today : monthEnd(r.opens) < today;
    if (started) return "open";
  }
  return "upcoming";
}

function daysBetween(from: string, to: string): number {
  const a = Date.UTC(+from.slice(0, 4), +from.slice(5, 7) - 1, +from.slice(8, 10));
  const b = Date.UTC(+to.slice(0, 4), +to.slice(5, 7) - 1, +to.slice(8, 10));
  return Math.round((b - a) / 86_400_000);
}

/** Days left to a real closing date; null for a month-only or expected close. */
export function closesInDays(r: Registration, today: string): number | null {
  if (r.status === "expected" || !r.closes || !isFullDate(r.closes)) return null;
  return daysBetween(today, r.closes);
}

/** The registration window in one line, as the card's headline. */
export function registrationLine(r: Registration, today: string): string {
  const state = registrationState(r, today);
  if (state === "unknown") return "Dates not announced yet";
  if (state === "closed") {
    const c = r.closes!;
    return isFullDate(c) ? `Closed on ${dateWords(c)}` : `Closed in ${monthWords(c)}`;
  }
  if (state === "open") {
    if (!r.closes) return "Open now";
    return isFullDate(r.closes) ? `Open now: apply by ${dateWords(r.closes)}` : `Open now: closes in ${monthWords(r.closes)}`;
  }
  // Upcoming.
  if (r.status === "expected") {
    if (r.opens && r.closes) return `Expected: ${rangeWords(r.opens, r.closes)}`;
    if (r.opens) return `Expected to open in ${dateWords(r.opens)}`;
    return `Expected to close in ${dateWords(r.closes!)}`;
  }
  if (r.opens && r.closes) return `Opens ${dateWords(r.opens)}, apply by ${dateWords(r.closes)}`;
  if (r.opens) return `Opens ${dateWords(r.opens)}`;
  return `Apply by ${dateWords(r.closes!)}`;
}

export type DeadlineGroup = {
  /** "open", "YYYY-MM", "no-dates" or "closed". */
  key: string;
  title: string;
  exams: EntranceExam[];
};

/** The date an exam sorts on: its close, or its opening when no close is known. */
function sortDate(r: Registration): string | null {
  const d = r.closes ?? r.opens;
  return d ? monthEnd(d) : null;
}

/**
 * Soonest deadline first (owner, 2026-12-11): every form open today, soonest
 * close first; then one group per closing month for forms not open yet (an
 * exam whose close is not known sorts on its opening month); then exams with
 * no dates at all; then this year's closed exams, most recently closed first.
 */
export function groupByDeadline(exams: readonly EntranceExam[], today: string): DeadlineGroup[] {
  const open: EntranceExam[] = [];
  const months = new Map<string, EntranceExam[]>();
  const noDates: EntranceExam[] = [];
  const closed: EntranceExam[] = [];

  for (const e of exams) {
    const state = registrationState(e.registration, today);
    if (state === "open") open.push(e);
    else if (state === "closed") closed.push(e);
    else if (state === "unknown") noDates.push(e);
    else {
      const key = sortDate(e.registration)!.slice(0, 7);
      months.set(key, [...(months.get(key) ?? []), e]);
    }
  }

  const byDate = (a: EntranceExam, b: EntranceExam) =>
    sortDate(a.registration)!.localeCompare(sortDate(b.registration)!) || a.name.localeCompare(b.name);

  const groups: DeadlineGroup[] = [];
  if (open.length > 0) {
    // An open form with no closing date known goes last among the open ones.
    const openOrder = (a: EntranceExam, b: EntranceExam) =>
      (sortDate({ ...a.registration, opens: null }) ?? "9999").localeCompare(sortDate({ ...b.registration, opens: null }) ?? "9999") ||
      a.name.localeCompare(b.name);
    groups.push({ key: "open", title: "Open now", exams: open.sort(openOrder) });
  }
  groups.push(...[...months.keys()].sort().map((key) => ({
    key,
    title: `Registration closes in ${monthWords(key)}`,
    exams: months.get(key)!.sort(byDate),
  })));
  if (noDates.length > 0) {
    groups.push({ key: "no-dates", title: "Dates not announced yet", exams: noDates.sort((a, b) => a.name.localeCompare(b.name)) });
  }
  if (closed.length > 0) {
    groups.push({ key: "closed", title: "Registration closed for this year", exams: closed.sort((a, b) => byDate(b, a)) });
  }
  return groups;
}
