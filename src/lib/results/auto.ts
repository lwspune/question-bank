/**
 * The daily results job (migration 0375, 2026-12-23): opens the "Did you clear
 * it?" card on /me for each exam sitting once its result is out, so no one has
 * to remember `npm run results:announce`. Until then it had been run once
 * (NDA 2 2026), and seven sittings our students sat went unasked.
 *
 * When is a result out? A result date recorded on the sitting (exam_sittings.
 * result_on, written by `npm run calendar`) wins. Otherwise the exam's usual
 * wait below, which is how long its LAST result took (each with its source),
 * plus RESULT_BUFFER_DAYS: asking a few days late costs nothing, asking early
 * is what "Result not out yet" is for. A recorded date later than an auto card
 * moves that card (never one staff opened).
 *
 * Score exams (boards, CET, JEE, CLAT...) ask about a line the OWNER sets
 * ("90% or more"). A score rule with no line is never opened: the job reports
 * it instead, so no line we guessed reaches a student or the results wall.
 *
 * Pure. Spec: tests/results-auto.test.ts. Runner: scripts/results/auto.ts.
 */
import type { ExamSlug } from "@/lib/exam/examContext";
import type { ResultStage } from "./summary";

export type ResultRule = {
  stage: Extract<ResultStage, "written" | "cleared" | "score">;
  /** Days from the sitting's first day to its result, last time. */
  days: number;
  /** A different wait for a sitting, by the part of its key after the year: "Apr" in "2027-Apr". */
  bySitting?: Record<string, number>;
  /** score only: the line the card asks about, set by the owner. null = not set, never opened. */
  scoreLine?: string | null;
  /** Where the wait was measured. */
  source: string;
};

export const RESULT_BUFFER_DAYS = 2;
/** How long an auto card asks. Longer than a staff one (21): its start is a guess. */
export const AUTO_ASK_DAYS = 35;

/**
 * Measured 2026-12-23 from the last result of each exam (secondary news sites
 * unless an official page is named; dates are the first exam day to the
 * result). Re-measure when a wait proves wrong: the review page's "Not out
 * yet" count is the signal.
 */
export const RESULT_RULES: Partial<Record<ExamSlug, ResultRule>> = {
  // Defence and government: pass/fail.
  nda: { stage: "written", days: 26, source: "NDA (I) 2026: exam 12 Apr, written result 8 May (upsc.gov.in roll list dated 08/05/2026)" },
  cds: { stage: "written", days: 35, source: "CDS (II) 2026: exam 14 Sep, written result 19 Oct" },
  "capf-ac": { stage: "written", days: 37, source: "CAPF (AC) 2026: exam 19 Jul, written result 25 Aug (upsc.gov.in)" },
  "upsc-cse": { stage: "cleared", days: 22, source: "CSE Prelims 2026: exam 24 May, result 15 Jun" },
  "mpsc-group-b-c": { stage: "cleared", days: 113, source: "Group C Prelims (Advt 014/2026): exam 11 Jan 2026, result 4 May 2026" },
  "ugc-net": { stage: "cleared", days: 35, source: "UGC NET Dec 2025: exam from 31 Dec, result 4 Feb 2026" },
  // School-level selection exams: pass/fail.
  "homi-bhabha-6": {
    stage: "cleared",
    days: 42,
    bySitting: { Practical: 34 },
    source: "2025-26: written 8 Nov, result 20 Dec; Class 6 practical from 4 Jan, result 7 Feb (coaching-site schedules)",
  },
  "homi-bhabha-9": {
    stage: "cleared",
    days: 42,
    bySitting: { Practical: 20 },
    source: "2025-26: written 8 Nov, result 20 Dec; Class 9 practical 18 Jan, result 7 Feb (coaching-site schedules)",
  },
  "rms-cet-6": { stage: "cleared", days: 50, source: "RMS CET 2024-25: exam 8 Dec 2024, result 27 Jan 2025" },
  "rms-cet-9": { stage: "cleared", days: 50, source: "RMS CET 2024-25: exam 8 Dec 2024, result 27 Jan 2025" },
  "aissee-6": { stage: "cleared", days: 40, source: "AISSEE 2026: exam 18 Jan, result 27 Feb" },
  "aissee-9": { stage: "cleared", days: 40, source: "AISSEE 2026: exam 18 Jan, result 27 Feb" },
  rimc: { stage: "written", days: 74, source: "RIMC June 2026: exam 7 Jun, written result about 20 Aug (the December wait was not found)" },
  spi: { stage: "cleared", days: 14, source: "SPI 2026: exam 5 Apr, result before the interviews from 20 Apr" },
  "mh-scholarship-4": { stage: "cleared", days: 85, source: "MSCE scholarship 2026: exam 22 Feb, interim result 18 May" },
  "mh-scholarship-7": { stage: "cleared", days: 85, source: "MSCE scholarship 2026: exam 22 Feb, interim result 18 May" },
  // Ranked: the owner sets each line.
  clat: { stage: "score", days: 12, scoreLine: null, source: "CLAT 2027: exam 6 Dec 2026, result 18 Dec" },
  "mh-hsc-12": { stage: "score", days: 81, scoreLine: null, source: "HSC 2026: exams from 10 Feb, result 2 May" },
  "mh-ssc-10": { stage: "score", days: 77, scoreLine: null, source: "SSC 2026: exams from 20 Feb, result 8 May" },
  "cbse-10": { stage: "score", days: 57, scoreLine: null, source: "CBSE 10 2026: exams from 17 Feb, result 15 Apr" },
  "cbse-12": { stage: "score", days: 85, scoreLine: null, source: "CBSE 12 2026: exams from 17 Feb, result 13 May" },
  "isc-12": { stage: "score", days: 77, scoreLine: null, source: "ISC 2026: exams from 12 Feb, result 30 Apr" },
  "icse-10": { stage: "score", days: 77, scoreLine: null, source: "ICSE 2026: result 30 Apr, same day as ISC (ICSE's own start date not confirmed, so ISC's wait)" },
  "mht-cet": {
    stage: "score",
    days: 65,
    bySitting: { May: 38 },
    scoreLine: null,
    source: "MHT-CET PCM 2026: first attempt from 11 Apr, result 15 Jun; second from 12 May, result 19 Jun",
  },
  "jee-mains": {
    stage: "score",
    days: 26,
    bySitting: { Apr: 18 },
    scoreLine: null,
    source: "JEE Main 2026: session 1 from 21 Jan, result 16 Feb; session 2 from 2 Apr, result 20 Apr",
  },
  "jee-advanced": { stage: "score", days: 15, scoreLine: null, source: "JEE Advanced 2026: exam 17 May, result 1 Jun (jeeadv.ac.in press release)" },
  neet: { stage: "score", days: 41, scoreLine: null, source: "NEET 2025: exam 4 May, result 14 Jun (2026 had a re-exam, so not used)" },
  uceed: { stage: "score", days: 47, scoreLine: null, source: "UCEED 2026: exam 18 Jan, result 6 Mar" },
  "ipmat-indore": { stage: "score", days: 22, scoreLine: null, source: "IPMAT Indore 2026: exam 4 May, result 26 May" },
  "ipmat-rohtak": { stage: "score", days: 10, scoreLine: null, source: "IPMAT Rohtak 2026: exam 10 May, result 20 May" },
  jipmat: { stage: "score", days: 18, scoreLine: null, source: "JIPMAT 2026: exam 7 Jun, result 25 Jun" },
  "iiser-iat": { stage: "score", days: 22, scoreLine: null, source: "IISER IAT 2026: exam 7 Jun, result 29 Jun" },
};

export type SittingForResults = {
  exam: ExamSlug;
  /** The calendar's key, "2027-I". */
  sitting: string;
  /** What students read, "NDA 2027 (I)": the card's sitting text. */
  label: string;
  /** First exam day, YYYY-MM-DD. */
  date: string;
  /** A recorded result date, or null. */
  resultOn: string | null;
};

export type KnownAnnouncement = {
  id: string;
  exam: ExamSlug;
  /** The calendar key an auto card was opened for; null on a staff-made one. */
  sittingKey: string | null;
  sitting: string;
  stage: ResultStage;
  announcedOn: string;
  askUntil: string;
  openedBy: "staff" | "auto";
};

export type SkipReason = "no rule" | "no score line" | "not due" | "window passed" | "no students" | "already open";

export type ResultPlan =
  | {
      action: "open";
      exam: ExamSlug;
      sittingKey: string;
      sitting: string;
      stage: ResultRule["stage"];
      scoreLine: string | null;
      dueOn: string;
      announcedOn: string;
      askUntil: string;
    }
  | { action: "move"; exam: ExamSlug; sitting: string; announcementId: string; announcedOn: string; askUntil: string }
  | { action: "skip"; exam: ExamSlug; sitting: string; reason: SkipReason; dueOn?: string };

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** The day a sitting's card opens: its recorded result date, else exam day + wait + buffer. */
export function dueOn(s: SittingForResults, rule: ResultRule): string {
  if (s.resultOn) return s.resultOn;
  const suffix = s.sitting.split("-").slice(1).join("-");
  const wait = rule.bySitting?.[suffix] ?? rule.days;
  return addDays(s.date, wait + RESULT_BUFFER_DAYS);
}

export function planResultOpenings(input: {
  sittings: readonly SittingForResults[];
  announcements: readonly KnownAnnouncement[];
  /** Students who chose each exam. */
  studentCounts: ReadonlyMap<string, number>;
  today: string;
  rules?: Partial<Record<ExamSlug, ResultRule>>;
}): ResultPlan[] {
  const rules = input.rules ?? RESULT_RULES;
  const { today } = input;
  return input.sittings.map((s): ResultPlan => {
    const base = { exam: s.exam, sitting: s.label };
    const rule = rules[s.exam];
    if (!rule) return { ...base, action: "skip", reason: "no rule" };
    const due = dueOn(s, rule);

    const existing = input.announcements.find(
      (a) => a.exam === s.exam && (a.sittingKey === s.sitting || (a.sitting === s.label && a.stage === rule.stage))
    );
    if (existing) {
      const later = s.resultOn !== null && s.resultOn > existing.announcedOn && s.resultOn > today;
      if (existing.openedBy === "auto" && later) {
        return {
          ...base,
          action: "move",
          announcementId: existing.id,
          announcedOn: s.resultOn!,
          askUntil: addDays(s.resultOn!, AUTO_ASK_DAYS),
        };
      }
      return { ...base, action: "skip", reason: "already open", dueOn: due };
    }

    if (rule.stage === "score" && !rule.scoreLine) return { ...base, action: "skip", reason: "no score line", dueOn: due };
    if (due > today) return { ...base, action: "skip", reason: "not due", dueOn: due };
    if (addDays(due, AUTO_ASK_DAYS) < today) return { ...base, action: "skip", reason: "window passed", dueOn: due };
    if ((input.studentCounts.get(s.exam) ?? 0) === 0) return { ...base, action: "skip", reason: "no students", dueOn: due };

    return {
      ...base,
      action: "open",
      sittingKey: s.sitting,
      stage: rule.stage,
      scoreLine: rule.stage === "score" ? rule.scoreLine! : null,
      dueOn: due,
      announcedOn: today,
      askUntil: addDays(today, AUTO_ASK_DAYS),
    };
  });
}

export type OutlookRow = { exam: ExamSlug; sitting: string; dueOn: string };

/**
 * What /dashboard/results lists from today's plan: ranked sittings that wait
 * on the owner's score line, the next cards the job will open (soonest first),
 * and sittings of an exam with no rule.
 */
export function jobOutlook(plans: readonly ResultPlan[]): {
  needLine: OutlookRow[];
  comingUp: OutlookRow[];
  noRule: { exam: ExamSlug; sitting: string }[];
} {
  const skips = plans.flatMap((p) => (p.action === "skip" ? [p] : []));
  const row = (p: (typeof skips)[number]): OutlookRow => ({ exam: p.exam, sitting: p.sitting, dueOn: p.dueOn ?? "" });
  const byDue = (a: OutlookRow, b: OutlookRow) => a.dueOn.localeCompare(b.dueOn) || a.sitting.localeCompare(b.sitting);
  return {
    needLine: skips.filter((p) => p.reason === "no score line").map(row).sort(byDue),
    comingUp: skips.filter((p) => p.reason === "not due").map(row).sort(byDue),
    noRule: skips.filter((p) => p.reason === "no rule").map((p) => ({ exam: p.exam, sitting: p.sitting })),
  };
}
