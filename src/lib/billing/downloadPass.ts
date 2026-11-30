/**
 * The Download Pass (owner, 2026-11-30, migration 0303): PDF downloads only,
 * for a short time, offered ONLY after a student says no at a download box.
 *
 * WHY: from 3 Nov to 30 Nov, 417 students met the download wall and 22 bought
 * (5.3%); the ₹499 Premium Pass was the only way to download. Download buyers
 * come for one paper before a test (median 1 answer revealed before paying and
 * 2 after), so a short, cheap pass fits how they study. It must not take sales
 * from Premium, so it is a SECOND offer (plans SECOND_OFFER_SCOPES): never a
 * wall's first offer, never a /pricing card.
 *
 * Its price and length are DATA (/dashboard/pricing, scope `download_pass`).
 * The daily paper limit (0137/0299) holds for it as for every account.
 *
 * Pure.
 */
import { SCOPE_DOWNLOAD_PASS } from "@/lib/entitlements/access";
import { formatPrice, passForBuyer, planLengthLabel, type Plan, type PlanSite } from "./plans";

export function isDownloadPassPlan(plan: Pick<Plan, "scope">): boolean {
  return plan.scope === SCOPE_DOWNLOAD_PASS;
}

/** The Download Pass a buyer in `country` may be offered on `site`, or null (none on sale; intl sells none). */
export function downloadPassFor(plans: readonly Plan[], site: PlanSite, country: string | null): Plan | null {
  return passForBuyer(plans, SCOPE_DOWNLOAD_PASS, site, country);
}

/**
 * What V is told (owner rule: V knows everything a student can pay for). Not in
 * PASSES ON SALE, which V treats as the complete /pricing list: this pass is
 * not on /pricing, and a student who met it may ask about it.
 */
export function downloadPassVFact(plan: Plan | null): string | null {
  if (!plan) return null;
  return `The ${plan.label}: ${formatPrice(plan.amountPaise, plan.currency)} for ${planLengthLabel(plan)}, question paper, answer key and sheet PDF downloads only; it lifts no online limit (answers, drill, mocks and V stay free-account). It is not on /pricing: it is offered only in a download box, after a student taps a reason for not buying the Premium Pass. A student who wants it opens any download box (a paper on /browse, a past paper or a formula sheet), taps a reason under the offer, then buys it there.`;
}
