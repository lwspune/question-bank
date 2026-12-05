/**
 * Pass catalogue: the pure half. Plans live in `public.plans` (migration 0121)
 * and are edited at /dashboard/pricing; this module holds the type, the
 * validation the admin write runs, expiry math, and the order contract.
 *
 * WHAT STAYS IN CODE: the scopes. A scope is only worth selling if something
 * in code enforces it (the export route checks `teacher`, the mock trigger
 * checks `mocks`), so SELLABLE_SCOPES is a fixed list and the DB CHECK mirrors
 * it. Neither may include "all" — it satisfies every scope, so a ₹99 student
 * pass carrying it would unlock the teacher's Word downloads.
 *
 * THE ORDER IS THE CONTRACT: /api/billing/order stamps price, scope and
 * duration into the Razorpay order notes; verify and the webhook grant from
 * those notes and never re-read the plan. So a price edit, or deactivating a
 * plan, cannot reject a checkout that was open at the time.
 */
import {
  isEntitlementActive,
  SCOPE_ALL,
  SCOPE_DOWNLOAD_PASS,
  SCOPE_IMAT,
  SCOPE_MCAT,
  SCOPE_MOCKS,
  SCOPE_PRACTICE,
  SCOPE_TEACHER,
  scopeCovers,
  scopeIncludes,
  type Entitlement,
} from "@/lib/entitlements/access";
import { PERK_PLACEHOLDERS, unknownPerkPlaceholders } from "./perkLimits";
import { countryName } from "@/lib/acquisition/country";

export const SELLABLE_SCOPES: readonly string[] = [SCOPE_MOCKS, SCOPE_PRACTICE, SCOPE_TEACHER, SCOPE_IMAT, SCOPE_MCAT, SCOPE_DOWNLOAD_PASS];

/**
 * Passes sold only as a second offer (2026-11-30): the Download Pass, shown
 * after a student says no at a download box. Never a wall's first offer
 * (offerForNeed) and never a /pricing card (plansForBuyer), so it cannot take
 * a sale from the Premium Pass; an order naming it still sells it.
 */
export const SECOND_OFFER_SCOPES: readonly string[] = [SCOPE_DOWNLOAD_PASS];

/**
 * Passes sold only on the teacher site, createquestionpaper.pyqvault.com
 * (TEACHER_SITE_SPEC.md, 2026-12-05): the ₹1,999 Teacher Plan reuses the
 * retired Teacher Pass scope. www never offers it, though `teacher` covers
 * everything Premium does: a student would be sold a teacher's plan.
 */
export const TEACHER_SITE_SCOPES: readonly string[] = [SCOPE_TEACHER];

/** A pass www may offer on /pricing and at its walls. */
function firstOffer(plan: Pick<Plan, "scope">): boolean {
  return !SECOND_OFFER_SCOPES.includes(plan.scope) && !TEACHER_SITE_SCOPES.includes(plan.scope);
}

/**
 * The plan the teacher site sells to a buyer in `country`: the active
 * teacher-scope plan, at that country's price where one is set (as
 * passForBuyer), or null while it is switched off. The order route charges by
 * country, so the page must show the same plan.
 */
export function teacherSitePlan(plans: readonly Plan[], country: string | null): Plan | null {
  const eligible = plans.filter(
    (p) => p.active && p.site === "pyqvault" && TEACHER_SITE_SCOPES.includes(p.scope) && soldTo(p, country)
  );
  return eligible.find((p) => p.countries != null) ?? eligible[0] ?? null;
}

/**
 * What V tells students about paying (2026-11-27): asked "Is the 199 rs one
 * time payment", V said it had no details on renewal. Every pass is one
 * Razorpay or Paddle order; nothing here charges again.
 */
export const PASS_RENEWAL_V_FACT =
  "Paying for a pass: it is paid once, for its length, and does not renew or charge again on its own. When it ends, the student can buy a pass again on /pricing.";

/** Which site sells a plan (migration 0203): www in INR, intl.pyqvault.com in USD. */
export type PlanSite = "pyqvault" | "intl";
export type PlanCurrency = "INR" | "USD";

const CURRENCY_OF_SITE: Record<PlanSite, PlanCurrency> = { pyqvault: "INR", intl: "USD" };

/** The site that sells in a currency; the pair is one rule (0203's CHECK). */
export function siteForCurrency(currency: PlanCurrency): PlanSite {
  return currency === "USD" ? "intl" : "pyqvault";
}

export type Plan = {
  /** Stable slug, stamped into Razorpay order notes. Never reused. */
  id: string;
  /** Shown on /pricing and in the Terms. */
  label: string;
  /** One-line value prop for the pricing card. */
  blurb: string;
  /** Bullet points on the pricing card. */
  perks: string[];
  /** The `/pricing?plan=<urlKey>` value CTAs link by. Fixed at creation. */
  urlKey: string;
  /** Price in the currency's smallest unit: paise for INR (₹999 = 99900), cents for USD. Razorpay works in it. */
  amountPaise: number;
  currency: PlanCurrency;
  /** The site that sells it; fixes the currency (www INR, intl USD). */
  site: PlanSite;
  /** Access length in days from purchase; null = lifetime. */
  durationDays: number | null;
  /** Entitlement scope granted (one of SELLABLE_SCOPES). */
  scope: string;
  /** Inactive plans are not shown or sold; kept because orders reference the id. */
  active: boolean;
  sortOrder: number;
  /**
   * Sold only to buyers in these countries (ISO two-letter codes, from Vercel's
   * location header at checkout); null or absent = everywhere. Migration 0204.
   * The IMAT pass in rupees for India is the first: Indian cards often fail on
   * dollar payments and UPI is rupees only.
   */
  countries?: string[] | null;
  /**
   * A fixed last day (YYYY-MM-DD, India), migration 0256: every pass sold ends
   * then, not `durationDays` from purchase (the IMAT pass ends after IMAT 2027).
   * Once it has passed, a sale falls back to `durationDays`. Null or absent = none.
   */
  endsOn?: string | null;
  /**
   * The gateway that sells it (migration 0271): Razorpay, or Paddle as
   * Merchant of Record for the intl USD passes. Absent = Razorpay. Set by SQL,
   * not the pricing form (OPERATIONS.md "Paddle").
   */
  paymentProvider?: "razorpay" | "paddle";
  /** The Paddle product a Paddle plan sells as; its price is sent per transaction. */
  paddleProductId?: string | null;
};

export type PlanInput = Omit<Plan, "active">;

export type PlanValidation =
  | { ok: true }
  | { ok: false; field: keyof PlanInput; message: string };

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const MAX_PERKS = 6;

const COUNTRY_RE = /^[A-Z]{2}$/;

/**
 * The site/currency rule (0203, widened by 0204): www sells in INR; intl in
 * USD, or in INR for a plan sold to buyers in India only. Mirrored by the
 * plans_site_currency_check CHECK.
 */
function currencyAllowed(site: PlanSite, currency: PlanCurrency, countries: readonly string[] | null): boolean {
  if (CURRENCY_OF_SITE[site] === undefined) return false;
  if (CURRENCY_OF_SITE[site] === currency) return true;
  return site === "intl" && currency === "INR" && countries?.length === 1 && countries[0] === "IN";
}

/** The currency a plan is priced in, from where and to whom it is sold (the admin form's rule). */
export function planCurrencyFor(site: PlanSite, countries: readonly string[] | null): PlanCurrency {
  return currencyAllowed(site, "INR", countries) ? "INR" : CURRENCY_OF_SITE[site];
}

/** The admin form's "sold to" text: codes split on commas or spaces, upper-cased; blank = everywhere (null). */
export function parseCountries(text: string): string[] | null {
  const codes = text.split(/[\s,]+/).map((c) => c.trim().toUpperCase()).filter(Boolean);
  return codes.length > 0 ? codes : null;
}

/** Field-level validation for an admin write, in form order. */
export function validatePlan(input: PlanInput): PlanValidation {
  if (!SLUG_RE.test(input.id)) {
    return { ok: false, field: "id", message: "Id must be a slug, e.g. mock-pass-6m." };
  }
  if (!input.label.trim()) return { ok: false, field: "label", message: "Label is required." };
  if (!input.blurb.trim()) return { ok: false, field: "blurb", message: "Blurb is required." };
  if (input.perks.length > MAX_PERKS || input.perks.some((p) => !p.trim())) {
    return { ok: false, field: "perks", message: `Up to ${MAX_PERKS} perks, none blank.` };
  }
  const unknown = input.perks.flatMap(unknownPerkPlaceholders);
  if (unknown.length > 0) {
    return {
      ok: false,
      field: "perks",
      message: `Unknown placeholder ${unknown.map((n) => `{${n}}`).join(", ")}. Use one of: ${PERK_PLACEHOLDERS.map((n) => `{${n}}`).join(", ")}.`,
    };
  }
  if (!SLUG_RE.test(input.urlKey)) {
    return { ok: false, field: "urlKey", message: "URL key must be a slug, e.g. teacher." };
  }
  if (!Number.isInteger(input.amountPaise) || input.amountPaise <= 0) {
    return { ok: false, field: "amountPaise", message: "Price must be a positive whole number of paise." };
  }
  const countries = input.countries ?? null;
  if (countries !== null && (countries.length === 0 || countries.some((c) => !COUNTRY_RE.test(c)))) {
    return { ok: false, field: "countries", message: "Countries are two-letter codes such as IN, or blank for everywhere." };
  }
  if (!currencyAllowed(input.site, input.currency, countries)) {
    return {
      ok: false,
      field: "currency",
      message: "www plans are priced in INR; intl plans in USD, or in INR when sold to India only.",
    };
  }
  if (input.durationDays !== null && (!Number.isInteger(input.durationDays) || input.durationDays <= 0)) {
    return { ok: false, field: "durationDays", message: "Duration is blank (lifetime) or a positive number of days." };
  }
  if (input.endsOn != null && dayStartUtcMs(input.endsOn) === null) {
    return { ok: false, field: "endsOn", message: "End date is blank or a date such as 2027-10-31." };
  }
  if (input.scope === SCOPE_ALL || !SELLABLE_SCOPES.includes(input.scope)) {
    return { ok: false, field: "scope", message: `Scope must be one of: ${SELLABLE_SCOPES.join(", ")}.` };
  }
  if (!Number.isInteger(input.sortOrder)) {
    return { ok: false, field: "sortOrder", message: "Sort order must be a whole number." };
  }
  return { ok: true };
}

/** ISO expiry `durationDays` from `nowMs`; null for a lifetime plan. */
export function computeExpiry(nowMs: number, durationDays: number | null): string | null {
  if (durationDays === null) return null;
  return new Date(nowMs + durationDays * 86_400_000).toISOString();
}

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const IST_OFFSET_MS = 5.5 * 3_600_000;

/** UTC ms of a real YYYY-MM-DD's midnight, or null when it is not one. */
function dayStartUtcMs(dateIso: string): number | null {
  const m = DATE_RE.exec(dateIso);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const utc = Date.UTC(y, mo - 1, d);
  const back = new Date(utc);
  return back.getUTCFullYear() === y && back.getUTCMonth() === mo - 1 && back.getUTCDate() === d ? utc : null;
}

/**
 * When a pass sold now ends under the plan's fixed date (0256): the last second
 * of that day in India. Null when the plan has no date, or the date is under a
 * day away (a sale then uses `durationDays`, so it never sells a pass that is over).
 */
export function planEndsAt(plan: Pick<Plan, "endsOn">, nowMs: number): string | null {
  if (!plan.endsOn) return null;
  const start = dayStartUtcMs(plan.endsOn);
  if (start === null) return null;
  const end = start + 86_400_000 - IST_OFFSET_MS - 1000;
  return end - nowMs < 86_400_000 ? null : new Date(end).toISOString();
}

/** "31 Oct 2027" from a YYYY-MM-DD. */
function shortDate(dateIso: string): string {
  const [y, mo, d] = dateIso.split("-").map(Number);
  return `${d} ${MONTHS[mo - 1]} ${y}`;
}

/**
 * Display helper: how long a plan lasts, e.g. "6 months", "1 year". A plan
 * with a fixed end (0256) reads "11 months, until 31 Oct 2027" while it holds.
 */
export function planLengthLabel(plan: Pick<Plan, "durationDays" | "endsOn">, nowMs: number = Date.now()): string {
  const fixedEnd = planEndsAt(plan, nowMs);
  if (fixedEnd && plan.endsOn) {
    const days = Math.ceil((Date.parse(fixedEnd) - nowMs) / 86_400_000);
    const left = days < 60 ? `${days} days` : `${Math.floor(days / 30.44)} months`;
    return `${left}, until ${shortDate(plan.endsOn)}`;
  }
  if (plan.durationDays === null) return "lifetime";
  if (plan.durationDays === 365) return "1 year";
  if (plan.durationDays === 182) return "6 months";
  if (plan.durationDays === 90) return "3 months";
  return `${plan.durationDays} days`;
}

/** Display helper: paise → "₹999". */
export function formatRupees(amountPaise: number): string {
  return `₹${(amountPaise / 100).toLocaleString("en-IN")}`;
}

/** A price in its own currency: "₹499", "$19", "$19.99". `amount` is paise or cents. */
export function formatPrice(amount: number, currency: PlanCurrency): string {
  if (currency === "INR") return formatRupees(amount);
  const dollars = amount / 100;
  return `$${dollars.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(dollars) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * The pass a CTA offers for `scope`: active, EXACT scope (the teacher pass
 * covers mocks, but a student at the free-mock limit is offered the mock
 * pass), lowest sort order first. Null when nothing sells that scope.
 */
export function passForScope(plans: readonly Plan[], scope: string, site: PlanSite = "pyqvault"): Plan | null {
  const matches = plans
    .filter((p) => p.active && p.scope === scope && p.site === site)
    .sort((a, b) => a.sortOrder - b.sortOrder || a.amountPaise - b.amountPaise);
  return matches[0] ?? null;
}

/** True when a plan may be sold to a buyer in `country` (null = unknown). */
function soldTo(plan: Plan, country: string | null): boolean {
  const list = plan.countries ?? null;
  return list === null || (country !== null && list.includes(country));
}

/**
 * The pass a buyer in `country` is offered for `scope` on `site`: a plan limited
 * to their country first, else a plan sold everywhere. A country plan is never
 * offered outside its list, nor to a buyer whose country is unknown.
 */
export function passForBuyer(
  plans: readonly Plan[],
  scope: string,
  site: PlanSite,
  country: string | null
): Plan | null {
  const eligible = plans.filter((p) => p.active && p.scope === scope && p.site === site && soldTo(p, country));
  const local = eligible.filter((p) => p.countries != null);
  return passForScope(local.length > 0 ? local : eligible, scope, site);
}

/**
 * The plans /pricing shows a buyer in `country` on `site`, in the given order:
 * each one they may buy, minus a plan sold everywhere when a plan priced for
 * their country sells the same pass.
 */
export function plansForBuyer(plans: readonly Plan[], site: PlanSite, country: string | null): Plan[] {
  const eligible = plans.filter((p) => p.active && p.site === site && soldTo(p, country) && firstOffer(p));
  const localScopes = new Set(eligible.filter((p) => p.countries != null).map((p) => p.scope));
  return eligible.filter((p) => p.countries != null || !localScopes.has(p.scope));
}

/**
 * Who a country price is for, in words ("for buyers in United Arab Emirates
 * and Saudi Arabia"), for the pages that list every pass (Terms, Refunds).
 * Empty for a plan sold everywhere.
 */
export function planBuyersNote(plan: Pick<Plan, "countries">): string {
  const names = (plan.countries ?? []).map(countryName);
  if (names.length === 0) return "";
  const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  return `for buyers in ${list}`;
}

/**
 * The pass a wall offers (2026-11-03): the cheapest active pass on `site`, for
 * a buyer in `country`, that covers `need`, what the student was stopped from.
 * An online wall (need `mocks`) offers the Practice Pass, a download wall
 * (`downloads`) the Premium Pass. Unlike passForBuyer this is "covers", not
 * exact scope, because the two www passes overlap on purpose. A plan priced
 * for the buyer's country beats one sold everywhere, as in passForBuyer. A
 * second-offer pass (the Download Pass) is never picked here.
 */
export function offerForNeed(
  plans: readonly Plan[],
  need: string,
  site: PlanSite,
  country: string | null
): Plan | null {
  const eligible = plans.filter(
    (p) => p.active && p.site === site && soldTo(p, country) && firstOffer(p) && scopeCovers(p.scope, need)
  );
  const local = eligible.filter((p) => p.countries != null);
  const pool = local.length > 0 ? local : eligible;
  return [...pool].sort((a, b) => a.amountPaise - b.amountPaise || a.sortOrder - b.sortOrder)[0] ?? null;
}

/** True when an active grant gives everything `plan` sells: /pricing shows it as yours. */
export function ownsPlan(rows: readonly Entitlement[], plan: Pick<Plan, "scope">, nowMs: number): boolean {
  return rows.some((r) => isEntitlementActive(r, nowMs) && scopeIncludes(r.scope, plan.scope));
}

/**
 * What /api/billing/order sells when a buyer asks for `planId`: the plan for
 * the same pass (scope and site) at the buyer's country price. The button
 * names the pass, the server picks the price, so a rupee plan id sent from
 * outside India still sells the dollar pass, and a buyer in India who tapped
 * the dollar price pays in rupees. Null for an unknown or inactive id.
 */
export function resolveOrderPlan(plans: readonly Plan[], planId: string, country: string | null): Plan | null {
  const asked = plans.find((p) => p.id === planId && p.active);
  if (!asked) return null;
  return passForBuyer(plans, asked.scope, asked.site, country);
}

// ────────────────────────────────────────────────────────────────────
// The order contract
// ────────────────────────────────────────────────────────────────────

/**
 * Razorpay notes are string-valued. Written by /api/billing/order only. A plan
 * with a fixed end (0256) also stamps `endsAt`, so the grant ends then even if
 * the date on /dashboard/pricing changes while the checkout is open.
 */
export function stampOrderNotes(plan: Plan, userId: string, nowMs: number = Date.now()): Record<string, string> {
  const endsAt = planEndsAt(plan, nowMs);
  return {
    userId,
    planId: plan.id,
    amountPaise: String(plan.amountPaise),
    currency: plan.currency,
    scope: plan.scope,
    durationDays: plan.durationDays === null ? "" : String(plan.durationDays),
    ...(endsAt ? { endsAt } : {}),
  };
}

/** The fields of a Razorpay order that decide what it bought. */
export type PaidOrder = {
  /** Razorpay's order id (`order_…`); the webhook alarm files a delivery under it (0283). */
  id?: string;
  status?: string;
  amount_paid?: number;
  currency?: string;
  notes?: Record<string, string> | null;
};

export type OrderGrant = {
  planId: string;
  scope: string;
  durationDays: number | null;
  amountPaise: number;
  currency: PlanCurrency;
  /** An upgrade's fixed end (ISO, lib/billing/upgrade): the pass ends then, not `durationDays` from now. */
  endsAt?: string;
};

const DAY_MS = 86_400_000;

/**
 * When a granted pass ends: an upgrade's stamped end date, else the plan's
 * length from now. An end already past (a checkout left open across it) still
 * gives a day, so a payment never buys a pass that is over.
 */
export function grantExpiry(grant: Pick<OrderGrant, "durationDays" | "endsAt">, nowMs: number): string | null {
  if (grant.endsAt) return new Date(Math.max(Date.parse(grant.endsAt), nowMs + DAY_MS)).toISOString();
  return computeExpiry(nowMs, grant.durationDays);
}

/** How long a granted pass lasts, for the emails ("6 months", "132 days"). */
export function grantLengthLabel(grant: Pick<OrderGrant, "durationDays" | "endsAt">, nowMs: number): string {
  if (!grant.endsAt) return planLengthLabel({ durationDays: grant.durationDays });
  const days = Math.max(1, Math.round((Date.parse(grantExpiry(grant, nowMs) as string) - nowMs) / DAY_MS));
  return planLengthLabel({ durationDays: days });
}

/**
 * What a paid order grants, for the account claiming it — decided from the
 * order Razorpay holds, never from the caller. The plan itself is not
 * consulted: the notes ARE the price and terms the buyer accepted.
 */
export function planForPaidOrder(
  order: PaidOrder,
  sessionUserId: string
): { ok: true; grant: OrderGrant } | { ok: false; reason: string } {
  if (order.status !== "paid") return { ok: false, reason: "order not paid" };
  const notes = order.notes ?? {};
  if (!notes.userId || notes.userId !== sessionUserId) {
    return { ok: false, reason: "order belongs to another account" };
  }
  const amount = Number(notes.amountPaise);
  if (!notes.planId || !Number.isInteger(amount) || amount <= 0 || (notes.currency !== "INR" && notes.currency !== "USD")) {
    return { ok: false, reason: "order notes incomplete" };
  }
  if (!notes.scope || notes.scope === SCOPE_ALL || !SELLABLE_SCOPES.includes(notes.scope)) {
    return { ok: false, reason: "order notes carry an unsellable scope" };
  }
  if (!("durationDays" in notes)) return { ok: false, reason: "order notes incomplete" };
  let durationDays: number | null = null;
  if (notes.durationDays !== "") {
    const d = Number(notes.durationDays);
    if (!Number.isInteger(d) || d <= 0) return { ok: false, reason: "order notes incomplete" };
    durationDays = d;
  }
  // An upgrade's end (it keeps the held pass's end date) wins over a plan's fixed end (0256).
  let endsAt: string | undefined;
  for (const key of ["upgradeEndsAt", "endsAt"] as const) {
    if (endsAt || !(key in notes)) continue;
    const t = Date.parse(notes[key]);
    if (!Number.isFinite(t)) return { ok: false, reason: "order notes incomplete" };
    endsAt = new Date(t).toISOString();
  }
  if (order.amount_paid !== amount || order.currency !== notes.currency) {
    return { ok: false, reason: "amount does not match order" };
  }
  return {
    ok: true,
    grant: {
      planId: notes.planId,
      scope: notes.scope,
      durationDays,
      amountPaise: amount,
      currency: notes.currency,
      ...(endsAt ? { endsAt } : {}),
    },
  };
}

/**
 * What a client component needs to offer a pass: serialisable, no scope or
 * amounts. Built on the server from passForScope; null when nothing sells
 * that scope, and the CTA then falls back to plain /pricing. `planId` and
 * `perks` let the download box sell in place (2026-10-04); the order route
 * re-reads the plan by id, so a client cannot choose its own price.
 */
export type PassCta = {
  planId: string;
  label: string;
  price: string;
  length: string;
  urlKey: string;
  perks: string[];
  /** False for the Practice Pass (no downloads), so an offer never promises a PDF it does not sell. */
  downloads: boolean;
  /** True when a parent can pay for it through a link (a www pass in rupees, 2026-11-09). */
  parentLink?: boolean;
};

/** "Ask a parent to pay" (2026-11-09, migration 0244): www passes in rupees only. Every pass offer and /pricing ask this. */
export function offersParentLink(plan: Pick<Plan, "site" | "currency">): boolean {
  return plan.site === "pyqvault" && plan.currency === "INR";
}

export function passCta(plan: Plan | null): PassCta | null {
  if (!plan) return null;
  return {
    planId: plan.id,
    label: plan.label,
    price: formatPrice(plan.amountPaise, plan.currency),
    length: planLengthLabel(plan),
    urlKey: plan.urlKey,
    perks: [...plan.perks],
    downloads: plan.scope !== SCOPE_PRACTICE,
    parentLink: offersParentLink(plan),
  };
}
