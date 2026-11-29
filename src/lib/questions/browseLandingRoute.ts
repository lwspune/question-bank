import { hasSupabaseAuthCookie } from "@/lib/auth-identity";
import { getExamBySlug, isExamSlug } from "@/lib/exam/examContext";

/** The country segment of a copy built for a request that carries no country. */
export const NO_COUNTRY = "none";

/**
 * Which cached copy of the bare /browse landing a request may be served
 * (2026-11-07), or null for the live page. Pure; the middleware applies it.
 *
 * The landing is the same for every signed-out visitor except for two things,
 * so /browse-start/<country>/<exam> holds one cached copy per pair:
 *
 * - the visitor's country, because the pass price is per country. One copy per
 *   COUNTRY since 2026-11-28 (it was India only, the rest went live): prices
 *   are DATA in `plans` (the Gulf rows, edited at /dashboard/pricing), so a
 *   region list here would go stale the day a price is added, while a copy
 *   rendered with the visitor's own country is always what the live page would
 *   show. India only had sent every crawler from abroad to the live render.
 *   `country` arrives already checked by readCountry (two capital letters).
 * - the chosen exam (qb_exam), shown first; `all` when none is chosen.
 *
 * Everything that makes the live page differ stays live:
 *
 * - a query string: a filtered view, never the landing;
 * - a sign-in cookie: the dialog and the pass offer depend on the account;
 * - a practice-only exam cookie: the page scopes itself to that exam;
 * - the intl host: it opens its own exam instead of the landing.
 */
export function browseLandingRewrite(req: {
  search: string;
  cookieNames: readonly string[];
  qbExam: string | undefined;
  country: string | null;
  intlHost: boolean;
}): string | null {
  if (req.search !== "" || req.intlHost) return null;
  if (hasSupabaseAuthCookie(req.cookieNames)) return null;
  const country = req.country ?? NO_COUNTRY;
  if (!isExamSlug(req.qbExam)) return `/browse-start/${country}/all`;
  if (getExamBySlug(req.qbExam)?.practiceOnly) return null;
  return `/browse-start/${country}/${req.qbExam}`;
}

/**
 * The country a copy is rendered for, from its address: a two-letter code,
 * null for `none`, undefined for anything else (the page answers 404).
 *
 * Shape only, the same shape readCountry admits, so every address the
 * middleware can produce is one the page accepts. Copies are made on first
 * request, so the shape check is what bounds them: at most 677 country
 * segments (676 codes and `none`), each rebuilt at most once an hour, which is no more work than the live page
 * any typed /browse?x=1 already costs.
 */
export function landingCountryOf(segment: string): string | null | undefined {
  if (segment === NO_COUNTRY) return null;
  return /^[A-Z]{2}$/.test(segment) ? segment : undefined;
}

/** The fixed host the cached copies are built for. */
export const LANDING_HOST = "www.pyqvault.com";
