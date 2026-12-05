/**
 * The creator programme's money rules (owner, 2026-12-04; migration 0316).
 *
 * A creator earns CREATOR_COMMISSION_PCT of every purchase made by a student
 * who joined through their link: passes and ebooks, the first and every one
 * after. The base is what the student paid less Razorpay's own fee for that
 * payment (Razorpay reports the fee with its GST included); there is no GST
 * of ours to take off, since PYQ Vault is not registered. Only purchases from
 * the creator's start up to (not including) their end date count.
 *
 * A sale is HELD for CREATOR_HOLD_DAYS so a refund falls out before it is
 * paid. A refund after a payout drops the sale, so the balance goes negative
 * and the next payout is that much smaller: owed = cleared - paid.
 *
 * A sale the rules cannot price is never guessed: a Paddle or non-rupee
 * payment, or one whose amount or fee was not read, is listed as `check` for
 * the owner and pays nothing until settled by hand.
 *
 * Nothing here is stored: the report recomputes it from the purchases each
 * time, so a refund shows the moment it lands. Pure.
 * Spec: tests/creator-commission.test.ts.
 */

export const CREATOR_COMMISSION_PCT = 50;
export const CREATOR_HOLD_DAYS = 15;

const DAY_MS = 24 * 60 * 60 * 1000;

export type CreatorSale = {
  paymentId: string;
  kind: "pass" | "ebook";
  paidAt: string;
  /** What the student paid, in paise; null when the row never recorded it. */
  amountPaise: number | null;
  currency: string;
  provider: "razorpay" | "paddle";
  refunded: boolean;
  /** Razorpay's fee for this payment, GST on it included; null until read. */
  feePaise: number | null;
  /** The student who bought it (the owner's page counts buyers). */
  buyerId?: string;
};

export type CreatorTerms = { pct: number; startedAt: string; endedAt: string | null };

export type SaleState = "cleared" | "held" | "refunded" | "outside" | "check";

export type SaleLine = CreatorSale & {
  state: SaleState;
  /** Amount less fee, when both are known. */
  netPaise: number | null;
  commissionPaise: number;
  /** Why a `check` line could not be priced. */
  reason?: string;
};

export function saleLine(sale: CreatorSale, terms: CreatorTerms, asOf: Date): SaleLine {
  const paid = Date.parse(sale.paidAt);
  const start = Date.parse(terms.startedAt);
  const end = terms.endedAt ? Date.parse(terms.endedAt) : Infinity;
  const base = { ...sale, netPaise: null, commissionPaise: 0 };

  if (!Number.isFinite(paid) || paid < start || paid >= end) return { ...base, state: "outside" };
  if (sale.refunded) return { ...base, state: "refunded" };

  const reason =
    sale.provider !== "razorpay"
      ? "paid through Paddle: settle by hand"
      : sale.currency !== "INR"
        ? `paid in ${sale.currency}: settle by hand`
        : sale.amountPaise === null
          ? "the amount paid was not recorded"
          : sale.feePaise === null
            ? "Razorpay's fee could not be read: run the report again"
            : null;
  if (reason) return { ...base, state: "check", reason };

  const net = Math.max(0, (sale.amountPaise as number) - (sale.feePaise as number));
  const commission = Math.floor((net * terms.pct) / 100);
  const state: SaleState = asOf.getTime() - paid < CREATOR_HOLD_DAYS * DAY_MS ? "held" : "cleared";
  return { ...sale, netPaise: net, commissionPaise: commission, state };
}

export type CreatorStatement = {
  /** Every sale, newest first. */
  lines: SaleLine[];
  clearedPaise: number;
  heldPaise: number;
  paidPaise: number;
  /** cleared - paid; negative when a refund landed after a payout. */
  owedPaise: number;
  toCheck: SaleLine[];
};

export function creatorStatement(
  sales: readonly CreatorSale[],
  terms: CreatorTerms,
  paidPaise: number,
  asOf: Date
): CreatorStatement {
  const lines = sales
    .map((s) => saleLine(s, terms, asOf))
    .sort((a, b) => Date.parse(b.paidAt) - Date.parse(a.paidAt));
  const sum = (state: SaleState) =>
    lines.filter((l) => l.state === state).reduce((t, l) => t + l.commissionPaise, 0);
  const clearedPaise = sum("cleared");
  return {
    lines,
    clearedPaise,
    heldPaise: sum("held"),
    paidPaise,
    owedPaise: clearedPaise - paidPaise,
    toCheck: lines.filter((l) => l.state === "check"),
  };
}

/** Paise as rupees, Indian digit grouping: 12345600 -> "₹1,23,456.00". */
export function rupees(paise: number): string {
  const sign = paise < 0 ? "-" : "";
  const abs = Math.abs(Math.trunc(paise));
  const whole = Math.floor(abs / 100).toString();
  const frac = String(abs % 100).padStart(2, "0");
  const last3 = whole.slice(-3);
  const rest = whole.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${sign}₹${rest ? `${rest},${last3}` : last3}.${frac}`;
}
