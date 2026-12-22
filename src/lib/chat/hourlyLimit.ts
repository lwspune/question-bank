/**
 * V's hourly limit by pass. Everyone may type `perPersonPerHour` messages an
 * hour (5); a student holding a pass that lifts the online limits may go on to
 * `premiumPerPersonPerHour` (50; the column keeps its name from when only
 * Premium had it): the Practice Pass, paid or trial, since 2026-12-22, and the
 * Premium Pass, the old teacher pass, `all` and intl's passes as before.
 *
 * At the limit only a signed-in student with no such pass is offered one: on
 * www the Practice Pass, the cheapest that lifts it (owner, 2026-12-22: "make
 * V a reason to buy the Practice Pass"). From 2026-11-07 only Premium lifted
 * it and the card sold Premium (89 free students shown it to 12-22, 3 opened
 * checkout, none paid), and from 12-15 Practice holders were offered the
 * Premium upgrade (29 hit the limit, none upgraded within a week).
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

/** "premium" and "pass" (Practice) both lift V's limit since 2026-12-22; "none" keeps the free one. */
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
 * The pass V offers at the hourly limit: www's Practice Pass on www (2026-12-22;
 * Premium until then); on intl the pass of the exam on the page, else intl's
 * one pass while it sells one (2026-11-19). Null when there is nothing to sell
 * (a free exam such as ENEM).
 */
export function vOfferScope(site: PlanSite, pagePath: string | null): string | null {
  if (site === "pyqvault") return SCOPE_PRACTICE;
  const exam = pagePath ? intlExamOfPath(pagePath.split(/[?#]/)[0]) : null;
  if (exam) {
    const scope = passScopeForExam(exam);
    return scope === SCOPE_FREE ? null : scope;
  }
  const sold = [...new Set(LIVE_INTL_EXAMS.map((e) => passScopeForExam(e.slug)).filter((s) => s !== SCOPE_FREE))];
  return sold.length === 1 ? sold[0] : null;
}

export type HourlyOutcome = { allowed: true } | { allowed: false; limit: number; offerPass: boolean };

/** `used` counts this message: the rate limiter increments before it answers. */
export function hourlyOutcome(input: {
  used: number;
  freeLimit: number;
  premiumLimit: number;
  tier: VPassTier;
  signedIn: boolean;
}): HourlyOutcome {
  const { used, freeLimit, tier, signedIn } = input;
  // A pass limit set below the free one never shrinks a holder's allowance.
  const passLimit = Math.max(input.premiumLimit, freeLimit);
  const lifted = tier !== "none";
  const limit = lifted ? passLimit : freeLimit;
  if (used <= limit) return { allowed: true };
  // Premium gives no more of V than Practice, so a holder of either is offered nothing.
  return { allowed: false, limit, offerPass: signedIn && !lifted };
}

/**
 * What V is told about its own hourly limit (2026-12-15), from the live
 * settings (chat_settings, 0226), so it can say what a pass changes about V.
 * Since 2026-12-22 the Practice Pass lifts it as Premium does.
 */
export function vHourlyLimitFact(freeLimit: number, premiumLimit: number): string {
  const pass = Math.max(premiumLimit, freeLimit);
  return `V's hourly limit: a student can send V ${freeLimit} messages an hour on a free account, and up to ${pass} an hour with the Practice Pass or the Premium Pass (a Practice Pass trial counts). At the limit V says when they can ask again and offers the Practice Pass to a student without a pass.`;
}

/** What V says at the limit. Whole minutes, never "0 minutes". */
export function hourlyLimitLine(limit: number, retryAfterSec: number): string {
  const minutes = Math.max(1, Math.ceil(retryAfterSec / 60));
  return `You've asked ${limit} questions this hour. You can ask again in ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`;
}

export type HourlyLimitReply = { line: string; pass: PassCta | null; premiumLimit: number | null };

/**
 * The `hourlyLimit` part of a 429 from /api/chat/typed, as the chat window
 * reads it: the wait line, and the Premium Pass to offer (only when the server
 * offered one, and only a well-formed one).
 */
export function parseHourlyLimit(raw: unknown): HourlyLimitReply | null {
  const o = raw as { line?: unknown; offer?: unknown; pass?: unknown; premiumLimit?: unknown } | null | undefined;
  if (!o || typeof o !== "object" || typeof o.line !== "string" || o.line.trim() === "") return null;
  const premiumLimit = typeof o.premiumLimit === "number" && Number.isInteger(o.premiumLimit) && o.premiumLimit > 0 ? o.premiumLimit : null;
  const pass = o.offer === true ? (parseVPassOffer({ limit: premiumLimit ?? 1, pass: o.pass })?.pass ?? null) : null;
  return { line: o.line, pass, premiumLimit };
}
