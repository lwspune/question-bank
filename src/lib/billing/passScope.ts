/**
 * Which pass covers which exam (2026-10-30). Pure.
 *
 * Every pass check asks for the pass of the exam it guards: IMAT for IMAT, the
 * www Premium Pass (`mocks`) for every Indian exam. Before this all passes
 * shared `mocks`, so the Rs 499 www pass unlocked IMAT, and no international
 * price could be higher than it. The database mirrors the registry in
 * `exams.pass_scope` (migration 0204), which its limit triggers read.
 *
 * A check with no exam in hand (the reveal meter on a cached page that did not
 * say its exam) asks for any pass its SITE sells: `sitePassScopes`.
 */
import { INTL_PASS_SCOPES, SCOPE_DOWNLOADS, SCOPE_FREE, SCOPE_MOCKS, scopeCovers } from "@/lib/entitlements/access";
import { EXAM_REGISTRY, getExamByName, getExamBySlug } from "@/lib/exam/examContext";
import type { PlanSite } from "./plans";

/** The pass that covers an exam; the www pass for an Indian, unknown or missing exam. */
export function passScopeForExam(slug: string | null | undefined): string {
  return getExamBySlug(slug)?.passScope ?? SCOPE_MOCKS;
}

/**
 * The passes a site sells: www the Premium Pass, intl one per international exam.
 * A free exam (ENEM, 2026-11-15) sells none: 'free' is held by everyone, so
 * counting it here would lift every intl student's limits on the paid exams.
 */
export function sitePassScopes(site: PlanSite): string[] {
  if (site === "pyqvault") return [SCOPE_MOCKS];
  const sold = EXAM_REGISTRY.filter((e) => e.site === "intl").map((e) => passScopeForExam(e.slug));
  return [...new Set(sold.filter((s) => s !== SCOPE_FREE))];
}

/**
 * True when the exam (by its DB name, as cards and mocks carry it) needs no
 * pass (migration 0210): ENEM alone since 2026-12-16 (migration 0357).
 */
export function isFreeExamName(examName: string | null | undefined): boolean {
  return getExamByName(examName)?.passScope === SCOPE_FREE;
}

/**
 * True when any held scope covers any wanted one (`all` covers everything;
 * teacher covers mocks). A wanted `free` is held by everyone, passes or none.
 */
export function coversAny(held: readonly string[], wanted: readonly string[]): boolean {
  if (wanted.includes(SCOPE_FREE)) return true;
  return held.some((h) => wanted.some((w) => scopeCovers(h, w)));
}

/** The pass part of my_mock_quota / my_premium_limits. `passScopes` arrived with migration 0206. */
export type PassSummary = { hasPass: boolean; passScopes?: readonly string[] | null };

/**
 * True when the student's quota summary shows a pass covering any of `scopes`. Without
 * `passScopes` (a database before 0206) `hasPass` meant the www pass only, so
 * it answers for `mocks` and nothing else.
 */
export function holdsPassFor(summary: PassSummary, scopes: string | readonly string[]): boolean {
  const wanted = typeof scopes === "string" ? [scopes] : scopes;
  if (wanted.includes(SCOPE_FREE)) return true;
  if (summary.passScopes) return coversAny(summary.passScopes, wanted);
  return summary.hasPass && wanted.includes(SCOPE_MOCKS);
}

/**
 * What a download check asks for on a site (2026-11-03): www `downloads` (the
 * Premium Pass, not the Practice Pass); intl its exams' own passes, which
 * include their downloads.
 */
export function downloadScopesFor(site: PlanSite): string[] {
  return sitePassScopes(site).map((s) => (s === SCOPE_MOCKS ? SCOPE_DOWNLOADS : s));
}

/**
 * The daily answer limit a page with these passes' questions shows (null = no
 * limit), the same rule claim_reveal enforces (migration 0274): an intl
 * exam's pass takes the intl limit, every other the www one. A database
 * before 0274 sends no intl field and enforced the www number, so that is
 * what this shows then.
 */
export function revealLimitFor(
  limits: { revealsPerDay: number | null; intlRevealsPerDay?: number | null },
  scopes: readonly string[]
): number | null {
  const intl = scopes.length > 0 && scopes.every((s) => INTL_PASS_SCOPES.includes(s));
  if (intl && limits.intlRevealsPerDay !== undefined) return limits.intlRevealsPerDay;
  return limits.revealsPerDay;
}

/**
 * The passes a check asks for: the exam's own when the check knows its exam,
 * else any pass its site sells (www: the Premium Pass; intl: its exams' passes).
 */
export function passScopesFor(site: PlanSite, examSlug?: string | null): string[] {
  return examSlug && getExamBySlug(examSlug) ? [passScopeForExam(examSlug)] : sitePassScopes(site);
}

/**
 * True when the student holds the pass that lifts THIS site's free limits
 * (2026-11-06): on www the www pass (`hasPass`, as every www limit has always
 * read it), on intl a pass for one of its exams. Without this an IMAT pass
 * holder hit the drill's free limit on intl, because `hasPass` is www's.
 */
export function holdsSitePass(summary: PassSummary, site: PlanSite): boolean {
  return site === "pyqvault" ? summary.hasPass : holdsPassFor(summary, sitePassScopes(site));
}
