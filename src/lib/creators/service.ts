/**
 * The creator programme's database reads and writes (migration 0316). All
 * service role: the creators tables have no student grant.
 *
 * - isActiveCreatorCode: does this referral code belong to a creator now
 *   (/r tags the click as the creator channel).
 * - readCreatorCard: a creator's /me card counts, null for everyone else.
 * - readCreatorSales: every pass and ebook bought by the friends who joined
 *   through the creator (referrals.via_creator), fee not yet read.
 * - addCreator / endCreator / recordPayout / readPaidTotal / readCreators:
 *   the owner's CLI (scripts/creators/cli.ts).
 *
 * Friend lists go through readAllPages / readInChunks: the `.in()` filter
 * rides in the URL and the result stops at 1,000 rows (CLAUDE.md, the
 * 1000-row pitfall).
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { readInChunks } from "@/lib/supabase/readInChunks";
import { CREATOR_COMMISSION_PCT, type CreatorSale } from "./commission";

export type Creator = {
  userId: string;
  handle: string;
  pct: number;
  startedAt: string;
  endedAt: string | null;
  note: string | null;
};

type CreatorRow = {
  user_id: string;
  handle: string;
  commission_pct: number;
  started_at: string;
  ended_at: string | null;
  note: string | null;
};

const toCreator = (r: CreatorRow): Creator => ({
  userId: r.user_id,
  handle: r.handle,
  pct: r.commission_pct,
  startedAt: r.started_at,
  endedAt: r.ended_at,
  note: r.note,
});

const COLS = "user_id, handle, commission_pct, started_at, ended_at, note";

/**
 * Is this account a creator now? Asked of the database (creator_is_active,
 * 0316), the same function the referral trigger uses, so the two share one
 * clock and can never disagree.
 */
export async function creatorIsActive(admin: SupabaseClient, userId: string): Promise<boolean> {
  const { data, error } = await admin.rpc("creator_is_active", { p_user: userId });
  if (error) throw new Error(`creator active read: ${error.message}`);
  return data === true;
}

export async function readCreators(admin: SupabaseClient): Promise<Creator[]> {
  // At most the seat cap (100) rows: under PostgREST's 1,000-row page.
  const { data, error } = await admin.from("creators").select(COLS).order("started_at");
  if (error) throw new Error(`creators read: ${error.message}`);
  return ((data ?? []) as CreatorRow[]).map(toCreator);
}

export async function readCreator(admin: SupabaseClient, userId: string): Promise<Creator | null> {
  const { data, error } = await admin.from("creators").select(COLS).eq("user_id", userId).maybeSingle();
  if (error) throw new Error(`creator read: ${error.message}`);
  return data ? toCreator(data as CreatorRow) : null;
}

/** True when the referral code belongs to a creator who is active now. Throws on a failed read. */
export async function isActiveCreatorCode(admin: SupabaseClient, code: string): Promise<boolean> {
  const { data, error } = await admin.from("referral_codes").select("user_id").eq("code", code).maybeSingle();
  if (error) throw new Error(`creator code read: ${error.message}`);
  if (!data) return false;
  return creatorIsActive(admin, (data as { user_id: string }).user_id);
}

/** The students who joined through a creator, with when (the owner's page charts it). */
export async function readCreatorFriendJoins(
  admin: SupabaseClient,
  creatorId: string
): Promise<{ friendId: string; joinedAt: string }[]> {
  const rows = await readAllPages<{ friend_id: string; created_at: string }>((from, to) =>
    admin
      .from("referrals")
      .select("friend_id, created_at")
      .eq("referrer_id", creatorId)
      .eq("via_creator", true)
      .order("friend_id")
      .range(from, to)
  );
  return rows.map((r) => ({ friendId: r.friend_id, joinedAt: r.created_at }));
}

async function readCreatorFriends(admin: SupabaseClient, creatorId: string): Promise<string[]> {
  const rows = await readAllPages<{ friend_id: string }>((from, to) =>
    admin
      .from("referrals")
      .select("friend_id")
      .eq("referrer_id", creatorId)
      .eq("via_creator", true)
      .order("friend_id")
      .range(from, to)
  );
  return rows.map((r) => r.friend_id);
}

type PassRow = {
  user_id: string;
  provider_ref: string | null;
  granted_at: string;
  amount_paise: number | null;
  currency: string | null;
  payment_provider: string | null;
  status: string;
};
type BookRow = { user_id: string; payment_id: string; created_at: string; amount_paise: number; status: string };

/** Every pass and ebook the creator's friends bought, refunded ones marked. Fees are null until read. */
export async function readCreatorSales(admin: SupabaseClient, creatorId: string): Promise<CreatorSale[]> {
  const friends = await readCreatorFriends(admin, creatorId);
  const [passes, books] = await Promise.all([
    readInChunks<PassRow>(friends, (ids, from, to) =>
      admin
        .from("entitlements")
        .select("user_id, provider_ref, granted_at, amount_paise, currency, payment_provider, status")
        .in("user_id", ids)
        .eq("source", "razorpay")
        .not("provider_ref", "is", null)
        .order("id")
        .range(from, to)
    ),
    readInChunks<BookRow>(friends, (ids, from, to) =>
      admin
        .from("ebook_purchases")
        .select("user_id, payment_id, created_at, amount_paise, status")
        .in("user_id", ids)
        .order("id")
        .range(from, to)
    ),
  ]);
  const sales: CreatorSale[] = [];
  for (const p of passes) {
    sales.push({
      paymentId: p.provider_ref as string,
      kind: "pass",
      paidAt: p.granted_at,
      amountPaise: p.amount_paise,
      currency: p.currency ?? "INR",
      provider: p.payment_provider === "paddle" ? "paddle" : "razorpay",
      refunded: p.status === "revoked",
      feePaise: null,
      buyerId: p.user_id,
    });
  }
  for (const b of books) {
    sales.push({
      paymentId: b.payment_id,
      kind: "ebook",
      paidAt: b.created_at,
      amountPaise: b.amount_paise,
      currency: "INR",
      provider: "razorpay",
      refunded: b.status === "revoked",
      feePaise: null,
      buyerId: b.user_id,
    });
  }
  return sales;
}

/**
 * A creator's /me card: their commission %, friends who joined through them
 * and friends who bought anything. Null if not an active creator.
 */
export async function readCreatorCard(
  admin: SupabaseClient,
  userId: string
): Promise<{ pct: number; joined: number; buyers: number } | null> {
  if (!(await creatorIsActive(admin, userId))) return null;
  const creator = await readCreator(admin, userId);
  if (!creator) return null;
  const friends = await readCreatorFriends(admin, userId);
  const [passes, books] = await Promise.all([
    readInChunks<{ user_id: string }>(friends, (ids, from, to) =>
      admin
        .from("entitlements")
        .select("user_id")
        .in("user_id", ids)
        .eq("source", "razorpay")
        .neq("status", "revoked")
        .order("id")
        .range(from, to)
    ),
    readInChunks<{ user_id: string }>(friends, (ids, from, to) =>
      admin.from("ebook_purchases").select("user_id").in("user_id", ids).eq("status", "active").order("id").range(from, to)
    ),
  ]);
  const buyers = new Set([...passes, ...books].map((r) => r.user_id));
  return { pct: creator.pct, joined: friends.length, buyers: buyers.size };
}

export async function addCreator(
  admin: SupabaseClient,
  input: { userId: string; handle: string; pct?: number; startedAt?: Date; note?: string | null }
): Promise<Creator> {
  const { data, error } = await admin
    .from("creators")
    .insert({
      user_id: input.userId,
      handle: input.handle,
      commission_pct: input.pct ?? CREATOR_COMMISSION_PCT,
      // No start given: the database's now (the column default), not this machine's clock.
      ...(input.startedAt ? { started_at: input.startedAt.toISOString() } : {}),
      note: input.note ?? null,
    })
    .select(COLS)
    .single();
  if (error) throw new Error(`creator add: ${error.message}`);
  return toCreator(data as CreatorRow);
}

/** Ends a creator, at `endedAt` or the database's now. False when there is no running creator to end. */
export async function endCreator(admin: SupabaseClient, userId: string, endedAt?: Date): Promise<boolean> {
  const { data, error } = await admin.rpc("end_creator", {
    p_user: userId,
    p_at: endedAt ? endedAt.toISOString() : null,
  });
  if (error) throw new Error(`creator end: ${error.message}`);
  return data === true;
}

export async function recordPayout(
  admin: SupabaseClient,
  input: { creatorId: string; amountPaise: number; reference: string; paidAt?: Date; note?: string | null }
): Promise<void> {
  const creator = await readCreator(admin, input.creatorId);
  if (!creator) throw new Error("payout: not a creator");
  const { error } = await admin.from("creator_payouts").insert({
    creator_id: input.creatorId,
    handle: creator.handle,
    amount_paise: input.amountPaise,
    reference: input.reference,
    paid_at: (input.paidAt ?? new Date()).toISOString(),
    note: input.note ?? null,
  });
  if (error) throw new Error(`payout: ${error.message}`);
}

export async function readPaidTotal(admin: SupabaseClient, creatorId: string): Promise<number> {
  // One row a month per creator at most: far under 1,000.
  const { data, error } = await admin.from("creator_payouts").select("amount_paise").eq("creator_id", creatorId);
  if (error) throw new Error(`payouts read: ${error.message}`);
  return ((data ?? []) as { amount_paise: number }[]).reduce((t, r) => t + r.amount_paise, 0);
}
