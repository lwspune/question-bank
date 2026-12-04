/**
 * Pure core of `npm run ingest:touchpoints` (PYQ_TOUCHPOINTS.md, 2026-12-02).
 * Spec: tests/ingest-touchpoints.test.ts.
 *
 * Each check is for a touchpoint no daily prod-contract test watches: a sitting
 * no mock or paper carries, a stored build older than the exam's newest
 * question, a year the question pages pilot leaves out, and counts or year
 * ranges written into prose. A hit is a question to look at, never a verdict:
 * a sitting can be left out of mocks on purpose (held, short) and a build can
 * be older than a question that does not belong in it.
 */

export type SourceRow = { id: string; sourceFile: string };
export type UncoveredSource = { sourceFile: string; total: number; missing: number };

/** Below this many rows a source is not a sitting (a stray row or two). */
export const MIN_SITTING_ROWS = 10;
/** A sitting counts as carried once MORE than this share of its rows is in a mock or paper. */
export const MIN_COVERED_SHARE = 0.5;

/** Sittings (source files) most of whose rows sit in no published mock or paper. */
export function uncoveredSources(rows: readonly SourceRow[], covered: ReadonlySet<string>): UncoveredSource[] {
  const bySource = new Map<string, { total: number; missing: number }>();
  for (const r of rows) {
    const s = bySource.get(r.sourceFile) ?? { total: 0, missing: 0 };
    s.total++;
    if (!covered.has(r.id)) s.missing++;
    bySource.set(r.sourceFile, s);
  }
  return [...bySource.entries()]
    .filter(([, s]) => s.total >= MIN_SITTING_ROWS && (s.total - s.missing) / s.total <= MIN_COVERED_SHARE)
    .map(([sourceFile, s]) => ({ sourceFile, ...s }))
    .sort((a, b) => a.sourceFile.localeCompare(b.sourceFile));
}

/** Stored builds made before the exam's latest question (or never built). */
export function staleBuilds<T extends { builtAt: string | null }>(items: readonly T[], latestChange: string | null): T[] {
  if (!latestChange) return [];
  const latest = Date.parse(latestChange);
  return items.filter((i) => i.builtAt === null || Date.parse(i.builtAt) < latest);
}

/**
 * Bank years newer than a one-year pilot slice. Older years are a deliberate
 * choice (the owner picked one year), a newer one is a sitting nobody decided on.
 */
export function pilotYearsMissing(pilot: { inPilot: boolean; year: number | null }, bankYears: readonly number[]): number[] {
  if (!pilot.inPilot || pilot.year === null) return [];
  const y = pilot.year;
  return [...new Set(bankYears)].filter((b) => b > y).sort((a, b) => a - b);
}

export type YearRange = { from: number; to: number; text: string };

const COUNT_RE = /\b\d{1,3}(?:,\d{3})*\+?\s+(?:past[- ]year\s+|previous[- ]year\s+)?(?:questions?|PYQs?)\b/gi;
const RANGE_RE = /\b(20[12]\d)\s?(?:-|–|to)\s?(20[12]\d)\b/g;

/** Question counts and year ranges stated in a piece of prose. */
export function textClaims(text: string): { counts: string[]; yearRanges: YearRange[] } {
  const counts = [...text.matchAll(COUNT_RE)].map((m) => m[0]);
  const yearRanges = [...text.matchAll(RANGE_RE)].map((m) => ({ from: Number(m[1]), to: Number(m[2]), text: m[0] }));
  return { counts, yearRanges };
}

/** Year ranges that end before the newest sitting in the bank. */
export function staleYearRanges(text: string, newestYear: number): YearRange[] {
  return textClaims(text).yearRanges.filter((r) => r.to < newestYear);
}

/** The part of an exam-twin plan (scripts/cross-exam/pairs/*.json) these checks read. */
export type TwinPlanInfo = { file: string; exam: string; subject: string; boardExams: Record<string, string | undefined> };
export type TwinPlanHit<P> = { side: "exam" | "board"; plan: P };

/**
 * The twin plans an ingest into this exam leaves work for: those whose exam side
 * is this exam (new past questions to compare) and those whose board side is
 * (new board questions to compare). Sorted by file.
 */
export function twinPlansFor<P extends TwinPlanInfo>(plans: readonly P[], examName: string): TwinPlanHit<P>[] {
  const hits: TwinPlanHit<P>[] = [];
  for (const plan of plans) {
    if (plan.exam === examName) hits.push({ side: "exam", plan });
    else if (Object.values(plan.boardExams).includes(examName)) hits.push({ side: "board", plan });
  }
  return hits.sort((a, b) => a.plan.file.localeCompare(b.plan.file));
}

/** This exam's subjects that no exam-side twin plan names: no twin check reaches them. */
export function subjectsWithoutTwinPlan(subjects: readonly string[], plans: readonly TwinPlanInfo[], examName: string): string[] {
  const planned = new Set(plans.filter((p) => p.exam === examName).map((p) => p.subject));
  return [...new Set(subjects)].filter((s) => !planned.has(s)).sort((a, b) => a.localeCompare(b));
}
