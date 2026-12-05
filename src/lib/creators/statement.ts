/**
 * A creator's money, read the same way by the owner's page and by
 * `npm run creators -- report`, so the two can never disagree: their students'
 * purchases (readCreatorSales), Razorpay's fee for each (cached, 0319), what
 * was paid, then creatorStatement (the pure rule in commission.ts).
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { readInChunks } from "@/lib/supabase/readInChunks";
import { creatorStatement, type CreatorStatement } from "./commission";
import { readCreatorSales, readPaidTotal, type Creator } from "./service";

export type FetchFee = (paymentId: string) => Promise<{ ok: true; feePaise: number } | { ok: false; error: string }>;

/**
 * Razorpay's fee for each payment: from the cache, else asked of Razorpay and
 * stored. A captured payment's fee never changes. A fee Razorpay will not give
 * is left out of the map (the sale then shows "check"), and asked again next time.
 */
export async function feesFor(
  admin: SupabaseClient,
  paymentIds: readonly string[],
  fetchFee: FetchFee
): Promise<Map<string, number>> {
  const ids = [...new Set(paymentIds)].filter((id) => /^pay_[A-Za-z0-9]+$/.test(id));
  const cached = await readInChunks<{ payment_id: string; fee_paise: number }>(ids, (part, from, to) =>
    admin.from("creator_payment_fees").select("payment_id, fee_paise").in("payment_id", part).order("payment_id").range(from, to)
  );
  const out = new Map(cached.map((r) => [r.payment_id, r.fee_paise]));
  const fresh: { payment_id: string; fee_paise: number }[] = [];
  for (const id of ids) {
    if (out.has(id)) continue;
    const fee = await fetchFee(id);
    if (!fee.ok) {
      console.error(`creator fee for ${id}: ${fee.error}`);
      continue;
    }
    out.set(id, fee.feePaise);
    fresh.push({ payment_id: id, fee_paise: fee.feePaise });
  }
  if (fresh.length > 0) {
    const { error } = await admin.from("creator_payment_fees").upsert(fresh, { onConflict: "payment_id", ignoreDuplicates: true });
    if (error) console.error(`creator fee cache write: ${error.message}`);
  }
  return out;
}

export async function creatorStatementFor(
  admin: SupabaseClient,
  creator: Creator,
  asOf: Date,
  fetchFee: FetchFee
): Promise<CreatorStatement> {
  const sales = await readCreatorSales(admin, creator.userId);
  const needFee = sales.filter((s) => !s.refunded && s.provider === "razorpay").map((s) => s.paymentId);
  const fees = await feesFor(admin, needFee, fetchFee);
  for (const s of sales) s.feePaise = fees.get(s.paymentId) ?? null;
  const paid = await readPaidTotal(admin, creator.userId);
  return creatorStatement(sales, { pct: creator.pct, startedAt: creator.startedAt, endedAt: creator.endedAt }, paid, asOf);
}
