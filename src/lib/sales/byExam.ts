/**
 * /dashboard/sales "Sales by exam" (2026-12-16): places each sale under an exam
 * and adds them up. Pure; the rows come from public.sales_by_exam (0359).
 *
 * A pass covers every exam and records none, so its exam is worked out:
 *  1. the exam the buyer practised most before paying (picked in SQL: the 7
 *     days before the purchase, then 30);
 *  2. else the profile: the focus exam, or the only chosen exam;
 *  3. else "Not known".
 * Measured on 2026-12-16: practice placed 110 of 130 passes, one exam making
 * up 80%+ of the practice in 101 of them. The profile is TODAY's, not the one
 * at purchase, which is why it only comes second.
 * A book's exam is the start of its slug, the longest registry slug winning.
 */
import { EXAM_REGISTRY, getExamByName, getExamBySlug, type ExamEntry } from "@/lib/exam/examContext";
import { sanitizeTargetExams } from "@/lib/profile/onboarding";

/** One sale, as public.sales_by_exam returns it. */
export type ExamSaleRow = {
  kind: "pass" | "book";
  refunded: boolean;
  /** Paise for INR, cents for USD. */
  amount: number;
  currency: string;
  /** The pass's scope ('practice', 'mocks', ...); null for a book. */
  scope: string | null;
  ebookSlug: string | null;
  /** The `exams` name the buyer practised most before paying; null with no practice. */
  practisedExam: string | null;
  focusExam: string | null;
  targetExams: unknown;
};

export type ExamRule = "practised" | "profile" | "book" | "unknown";
export const EXAM_RULES: readonly ExamRule[] = ["practised", "profile", "book", "unknown"];
export const NOT_KNOWN_KEY = "not-known";

export type SaleExam = { key: string; label: string; rule: ExamRule };

const NOT_KNOWN: SaleExam = { key: NOT_KNOWN_KEY, label: "Not known", rule: "unknown" };

const fromEntry = (e: ExamEntry, rule: ExamRule): SaleExam => ({ key: e.slug, label: e.examName, rule });

/** Registry slugs, longest first, so `ssc-cgl-tier-2` is tried before `ssc-cgl`. */
const SLUGS_LONGEST_FIRST: readonly ExamEntry[] = [...EXAM_REGISTRY].sort((a, b) => b.slug.length - a.slug.length);

function bookExam(slug: string): ExamEntry | null {
  return SLUGS_LONGEST_FIRST.find((e) => slug === e.slug || slug.startsWith(`${e.slug}-`)) ?? null;
}

export function examForSale(row: ExamSaleRow): SaleExam {
  if (row.kind === "book") {
    const e = row.ebookSlug ? bookExam(row.ebookSlug) : null;
    return e ? fromEntry(e, "book") : NOT_KNOWN;
  }
  if (row.practisedExam) {
    const e = getExamByName(row.practisedExam);
    return e ? fromEntry(e, "practised") : { key: row.practisedExam, label: row.practisedExam, rule: "practised" };
  }
  const focus = getExamBySlug(row.focusExam);
  if (focus) return fromEntry(focus, "profile");
  const targets = sanitizeTargetExams(row.targetExams);
  const only = targets.length === 1 ? getExamBySlug(targets[0]) : null;
  return only ? fromEntry(only, "profile") : NOT_KNOWN;
}

export type ExamSalesTotals = {
  passesSold: number;
  /** Of passesSold, the Practice Passes. */
  practiceSold: number;
  booksSold: number;
  /** Passes and books refunded: counted as sold, their money not kept. */
  refunded: number;
  passPaise: number;
  /** USD passes (intl), never added to the rupee figures. */
  passUsdCents: number;
  bookPaise: number;
  /** Rupees kept, passes and books, in paise. */
  totalPaise: number;
};

export type ExamSalesLine = ExamSalesTotals & {
  key: string;
  label: string;
  /** Whole percent of all rupees kept; null when nothing was kept at all. */
  share: number | null;
  /** How this exam's sales were placed. */
  rules: Record<ExamRule, number>;
};

export type ExamSalesSummary = {
  lines: ExamSalesLine[];
  totals: ExamSalesTotals;
  rules: Record<ExamRule, number>;
};

const zeroTotals = (): ExamSalesTotals => ({
  passesSold: 0,
  practiceSold: 0,
  booksSold: 0,
  refunded: 0,
  passPaise: 0,
  passUsdCents: 0,
  bookPaise: 0,
  totalPaise: 0,
});

const zeroRules = (): Record<ExamRule, number> => ({ practised: 0, profile: 0, book: 0, unknown: 0 });

function add(t: ExamSalesTotals, row: ExamSaleRow): void {
  const kept = row.refunded ? 0 : row.amount;
  if (row.refunded) t.refunded += 1;
  if (row.kind === "book") {
    t.booksSold += 1;
    t.bookPaise += kept;
    t.totalPaise += kept;
    return;
  }
  t.passesSold += 1;
  if (row.scope === "practice") t.practiceSold += 1;
  if (row.currency === "USD") {
    t.passUsdCents += kept;
  } else {
    t.passPaise += kept;
    t.totalPaise += kept;
  }
}

/** Every sale under its exam, most rupees kept first, "Not known" last. */
export function summariseSalesByExam(rows: readonly ExamSaleRow[]): ExamSalesSummary {
  const lines = new Map<string, ExamSalesLine>();
  const totals = zeroTotals();
  const rules = zeroRules();
  for (const row of rows) {
    const exam = examForSale(row);
    let line = lines.get(exam.key);
    if (!line) {
      line = { key: exam.key, label: exam.label, share: null, rules: zeroRules(), ...zeroTotals() };
      lines.set(exam.key, line);
    }
    add(line, row);
    add(totals, row);
    line.rules[exam.rule] += 1;
    rules[exam.rule] += 1;
  }
  const sold = (l: ExamSalesTotals) => l.passesSold + l.booksSold;
  const out = [...lines.values()]
    .map((l) => ({
      ...l,
      share: totals.totalPaise > 0 ? Math.round((l.totalPaise / totals.totalPaise) * 100) : null,
    }))
    .sort(
      (a, b) =>
        Number(a.key === NOT_KNOWN_KEY) - Number(b.key === NOT_KNOWN_KEY) ||
        b.totalPaise - a.totalPaise ||
        b.passUsdCents - a.passUsdCents ||
        sold(b) - sold(a) ||
        a.label.localeCompare(b.label)
    );
  return { lines: out, totals, rules };
}
