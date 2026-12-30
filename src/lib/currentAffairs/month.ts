/**
 * One month of current affairs (/current-affairs/<month>, 2026-12-30).
 *
 * A month is one list of facts, each written once and marked with the exams it suits, plus the
 * questions of its test. While the month runs, facts and questions carry a week; when it ends the
 * same address shows them by topic. The source is content/current-affairs/<month>.json, published
 * to `current_affairs_months` (migration 0399) by `npm run ca:publish`. Pure: no database here.
 */
import { z } from "zod";

export type CaLang = "en" | "mr";

export const CA_TOPICS = ["national", "maharashtra", "states", "international", "economy", "people", "sports", "science", "days"] as const;
export type CaTopic = (typeof CA_TOPICS)[number];

/** Exams a fact can suit. An exam gets its own page only once it is in caExams.ts. */
export const CA_EXAM_KEYS = ["mpsc", "ssc", "rrb", "cds", "nda", "afcat", "capf", "upsc", "ras", "bpsc", "clat", "ailet", "cuet"] as const;
export type CaExamKey = (typeof CA_EXAM_KEYS)[number];

const MONTH = z.string().regex(/^20\d{2}-(0[1-9]|1[0-2])$/);
const DAY = z.string().regex(/^20\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);
const ID = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80);
const TEXT = z.string().trim().min(1).max(600);
const WEEK = z.number().int().min(1).max(6);
const OPTIONS = z.array(TEXT).length(4);

const FactSchema = z.object({
  id: ID,
  topic: z.enum(CA_TOPICS),
  title: TEXT.max(140),
  body: TEXT,
  /** The fact in Marathi; required when it suits MPSC. */
  mr: z.object({ title: TEXT.max(160), body: TEXT }).nullable(),
  /** The day it happened, or the month when no one day fits. */
  date: z.union([DAY, MONTH]),
  week: WEEK.optional(),
  exams: z.array(z.enum(CA_EXAM_KEYS)).min(1),
  /** Where it was checked. Kept in the file; never sent to a page. */
  source: z.object({ name: TEXT, url: z.string().url().startsWith("https://") }),
  /** Papers that already asked it, with the page that has the question. */
  asked: z.array(z.object({ label: TEXT, mr: TEXT, href: z.string().startsWith("/") })).optional(),
});

const QuestionSchema = z.object({
  id: ID,
  factId: ID,
  week: WEEK.optional(),
  q: TEXT,
  options: OPTIONS,
  answer: z.number().int().min(0).max(3),
  why: TEXT,
  mr: z.object({ q: TEXT, options: OPTIONS, why: TEXT }).nullable(),
});

const MonthSchema = z.object({
  month: MONTH,
  status: z.enum(["running", "complete"]),
  updatedOn: DAY,
  weeks: z.array(z.object({ n: WEEK, from: DAY, to: DAY })).optional(),
  facts: z.array(FactSchema).min(1).max(400),
  questions: z.array(QuestionSchema).max(200),
});

export type CaMonth = z.infer<typeof MonthSchema>;
export type CaFact = CaMonth["facts"][number];
export type CaQuestion = CaMonth["questions"][number];

export const parseMonth = (raw: unknown): CaMonth => MonthSchema.parse(raw);

export const hasEmDash = (s: string): boolean => /[\u2014\u2013]/.test(s);

/** What the schema cannot see. An empty list means the month may be published. */
export function monthIssues(m: CaMonth): string[] {
  const out: string[] = [];
  const facts = new Map<string, CaFact>();
  const weeks = new Set((m.weeks ?? []).map((w) => w.n));
  const needsWeek = (what: string, week: number | undefined) => {
    if (m.status === "running" && (week === undefined || !weeks.has(week))) out.push(`${what}: a running month needs a listed week`);
  };
  for (const f of m.facts) {
    if (facts.has(f.id)) out.push(`fact ${f.id} is there twice`);
    facts.set(f.id, f);
    if (f.date.slice(0, 7) !== m.month) out.push(`fact ${f.id}: ${f.date} is outside ${m.month}`);
    if (f.exams.includes("mpsc") && !f.mr) out.push(`fact ${f.id} suits MPSC but has no Marathi`);
    needsWeek(`fact ${f.id}`, f.week);
  }
  const seen = new Set<string>();
  for (const q of m.questions) {
    if (seen.has(q.id)) out.push(`question ${q.id} is there twice`);
    seen.add(q.id);
    const f = facts.get(q.factId);
    if (!f) out.push(`question ${q.id}: no fact ${q.factId}`);
    if (f?.mr && !q.mr) out.push(`question ${q.id} has no Marathi`);
    for (const o of [q.options, ...(q.mr ? [q.mr.options] : [])]) if (new Set(o).size < 4) out.push(`question ${q.id}: the same option twice`);
    needsWeek(`question ${q.id}`, q.week);
  }
  if (hasEmDash(JSON.stringify([m.facts.map(({ source: _s, ...f }) => f), m.questions]))) out.push("a long dash in the text: use a full stop, colon, comma or brackets");
  return out;
}

export type CaSummary = { facts: number; questions: number; byExam: Partial<Record<CaExamKey, { facts: number; questions: number }>> };

export function summarise(m: CaMonth): CaSummary {
  const byExam: CaSummary["byExam"] = {};
  const examsOf = new Map(m.facts.map((f) => [f.id, f.exams]));
  const at = (e: CaExamKey) => (byExam[e] ??= { facts: 0, questions: 0 });
  for (const f of m.facts) for (const e of new Set(f.exams)) at(e).facts++;
  for (const q of m.questions) for (const e of new Set(examsOf.get(q.factId) ?? [])) at(e).questions++;
  return { facts: m.facts.length, questions: m.questions.length, byExam };
}

const EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MR = ["जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून", "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"];

export function monthName(month: string, lang: CaLang = "en"): string {
  return (lang === "mr" ? MR : EN)[Number(month.slice(5, 7)) - 1];
}
export const monthLabel = (month: string, lang: CaLang = "en"): string => `${monthName(month, lang)} ${month.slice(0, 4)}`;
export const monthSlug = (month: string): string => `${EN[Number(month.slice(5, 7)) - 1].toLowerCase()}-${month.slice(0, 4)}`;

export function monthFromSlug(slug: string): string | null {
  const m = /^([a-z]+)-(20\d{2})$/.exec(slug);
  const i = m ? EN.findIndex((n) => n.toLowerCase() === m[1]) : -1;
  return m && i >= 0 ? `${m[2]}-${String(i + 1).padStart(2, "0")}` : null;
}

/** "5 October" from a day, "October" from a month. */
export function factDay(date: string, lang: CaLang): string {
  return date.length === 7 ? monthName(date, lang) : `${Number(date.slice(8, 10))} ${monthName(date, lang)}`;
}
