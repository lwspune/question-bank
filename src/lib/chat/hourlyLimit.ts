/**
 * V's hourly limit by pass (owner, 2026-11-07). Everyone may type
 * `perPersonPerHour` messages an hour (5); Premium Pass holders, the downloads
 * scope (Premium, the old teacher pass, `all`), may go on to
 * `premiumPerPersonPerHour` (50). Free answers were never the felt limit for a
 * paying student: 5 of the 33 students who sent 5 messages inside an hour
 * (19 Oct to 7 Nov) held a pass.
 *
 * At the limit every signed-in student without Premium is offered it (owner,
 * 2026-12-15). A paid Practice holder sees their own upgrade price (billing/
 * upgrade, 2026-11-11: the days left on their pass come off) and a trial
 * holder, who paid nothing, the list price; the order route charges the same.
 * From 2026-11-07 to 12-15 a Practice holder got only the wait line, because
 * there was no upgrade price yet and a full-price card read as a second charge.
 *
 * Pure. Spec: tests/chat-hourly-limit.test.ts. Used by /api/chat/typed.
 */
import {
  hasActiveScope,
  isEntitlementActive,
  scopeCovers,
  SCOPE_DOWNLOADS,
  SCOPE_FREE,
  SCOPE_MOCKS,
  SCOPE_PRACTICE,
  type Entitlement,
} from "@/lib/entitlements/access";
import { passScopeForExam, sitePassScopes } from "@/lib/billing/passScope";
import { intlExamOfPath, LIVE_INTL_EXAMS } from "@/lib/sites/intl";
import type { PlanSite } from "@/lib/billing/plans";
import type { PassCta } from "@/lib/billing/plans";
import { parseVPassOffer } from "./passOffer";

export type VPassTier = "premium" | "pass" | "none";

export function vPassTier(rows: readonly Entitlement[], nowMs: number): VPassTier {
  const list = [...rows];
  // One grant covering downloads AND the online limits: the Download Pass
  // (2026-11-30) covers downloads alone, so it, or it beside a Practice Pass,
  // is not Premium's V allowance.
  if (list.some((r) => isEntitlementActive(r, nowMs) && scopeCovers(r.scope, SCOPE_DOWNLOADS) && scopeCovers(r.scope, SCOPE_MOCKS))) {
    return "premium";
  }
  // An international exam's pass gives what www's Premium does, downloads included (2026-11-19).
  if (sitePassScopes("intl").some((s) => hasActiveScope(list, s, nowMs))) return "premium";
  if (hasActiveScope(list, SCOPE_PRACTICE, nowMs)) return "pass";
  return "none";
}

/**
 * The pass V offers at the hourly limit (2026-11-19): www's Premium on www; on
 * intl the pass of the exam on the page, else intl's one pass while it sells
 * one. Null when there is nothing to sell (a free exam such as ENEM).
 */
export function vOfferScope(site: PlanSite, pagePath: string | null): string | null {
  if (site === "pyqvault") return SCOPE_DOWNLOADS;
  const exam = pagePath ? intlExamOfPath(pagePath.split(/[?#]/)[0]) : null;
  if (exam) {
    const scope = passScopeForExam(exam);
    return scope === SCOPE_FREE ? null : scope;
  }
  const sold = [...new Set(LIVE_INTL_EXAMS.map((e) => passScopeForExam(e.slug)).filter((s) => s !== SCOPE_FREE))];
  return sold.length === 1 ? sold[0] : null;
}

/**
 * `fromPass`: the offer goes to a Practice Pass holder (paid or trial), so the
 * window counts it apart from free students, whose figures the
 * `v-premium-hourly` experiment reads (2026-12-15).
 */
export type HourlyOutcome = { allowed: true } | { allowed: false; limit: number; offerPremium: boolean; fromPass: boolean };

/** `used` counts this message: the rate limiter increments before it answers. */
export function hourlyOutcome(input: {
  used: number;
  freeLimit: number;
  premiumLimit: number;
  tier: VPassTier;
  signedIn: boolean;
}): HourlyOutcome {
  const { used, freeLimit, tier, signedIn } = input;
  // A Premium limit set below the free one never shrinks a holder's allowance.
  const premiumLimit = Math.max(input.premiumLimit, freeLimit);
  const limit = tier === "premium" ? premiumLimit : freeLimit;
  if (used <= limit) return { allowed: true };
  const offerPremium = signedIn && tier !== "premium";
  return { allowed: false, limit, offerPremium, fromPass: offerPremium && tier === "pass" };
}

/**
 * What V is told about its own hourly limit (2026-12-15), from the live
 * settings (chat_settings, 0226). Before, V knew nothing of it, so it could
 * not say what the Premium Pass changes about V.
 */
export function vHourlyLimitFact(freeLimit: number, premiumLimit: number): string {
  const premium = Math.max(premiumLimit, freeLimit);
  return `V's hourly limit: a student can send V ${freeLimit} messages an hour on a free account or with the Practice Pass, and up to ${premium} an hour with the Premium Pass. At the limit V says when they can ask again and offers the Premium Pass. A student with a paid Practice Pass pays only an upgrade price for the days left on it.`;
}

/** What V says at the limit. Whole minutes, never "0 minutes". */
export function hourlyLimitLine(limit: number, retryAfterSec: number): string {
  const minutes = Math.max(1, Math.ceil(retryAfterSec / 60));
  return `You've asked ${limit} questions this hour. You can ask again in ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`;
}

export type HourlyLimitReply = { line: string; pass: PassCta | null; premiumLimit: number | null; fromPass: boolean };

/**
 * The `hourlyLimit` part of a 429 from /api/chat/typed, as the chat window
 * reads it: the wait line, and the Premium Pass to offer (only when the server
 * offered one, and only a well-formed one).
 */
export function parseHourlyLimit(raw: unknown): HourlyLimitReply | null {
  const o = raw as { line?: unknown; offer?: unknown; pass?: unknown; premiumLimit?: unknown; fromPass?: unknown } | null | undefined;
  if (!o || typeof o !== "object" || typeof o.line !== "string" || o.line.trim() === "") return null;
  const premiumLimit = typeof o.premiumLimit === "number" && Number.isInteger(o.premiumLimit) && o.premiumLimit > 0 ? o.premiumLimit : null;
  const pass = o.offer === true ? (parseVPassOffer({ limit: premiumLimit ?? 1, pass: o.pass })?.pass ?? null) : null;
  return { line: o.line, pass, premiumLimit, fromPass: o.offer === true && o.fromPass === true };
}
