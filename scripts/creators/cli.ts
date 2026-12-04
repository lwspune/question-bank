/**
 * npm run creators: the creator programme, by hand (migration 0316).
 * Every write is a DRY RUN until --apply. Run from the main checkout (it
 * reads production through .env.local; Razorpay keys for the report).
 *
 *   npm run creators                                         # list creators and seats used
 *   npm run creators -- add --email=a@b.com --handle=study.with.a [--pct=50] [--apply]
 *   npm run creators -- end --handle=study.with.a [--apply]
 *   npm run creators -- payout --handle=study.with.a --amount=1250.50 --ref=<UPI ref> [--date=2026-12-31] [--apply]
 *   npm run creators -- report [--handle=study.with.a] [--lines]
 *
 * The report reads every pass and ebook bought by students who joined through
 * each creator, reads Razorpay's fee for each payment, and prints cleared
 * (older than 15 days), held, paid so far and OWED NOW = cleared - paid
 * (negative when a refund landed after a payout). Rules:
 * src/lib/creators/commission.ts. A sale it cannot price is listed under
 * "to check" and counts nothing until settled by hand.
 *
 * Pay a creator what "owed now" says, then record it with `payout`, so the
 * next report subtracts it. The UPI reference is unique: a payout cannot be
 * recorded twice.
 */
import { config } from "dotenv";
config({ path: ".env.local" });
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { CREATOR_HOLD_DAYS, creatorStatement, rupees } from "../../src/lib/creators/commission";
import {
  addCreator,
  endCreator,
  readCreatorSales,
  readCreators,
  readPaidTotal,
  recordPayout,
  type Creator,
} from "../../src/lib/creators/service";
import { fetchPaymentFee } from "../../src/lib/billing/razorpay";
import { getOrCreateReferralCode } from "../../src/lib/referrals/service";
import { referralLink } from "../../src/lib/referrals/referral";

const APPLY = process.argv.includes("--apply");

function arg(name: string): string | undefined {
  const p = `--${name}=`;
  return process.argv.find((a) => a.startsWith(p))?.slice(p.length);
}

function need(name: string): string {
  const v = arg(name);
  if (!v) throw new Error(`--${name}= is required`);
  return v;
}

async function userIdForEmail(admin: SupabaseClient, email: string): Promise<string> {
  const want = email.trim().toLowerCase();
  for (let page = 1; ; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw new Error(`user lookup: ${error.message}`);
    const hit = data.users.find((u) => (u.email ?? "").toLowerCase() === want);
    if (hit) return hit.id;
    if (data.users.length < 1000) throw new Error(`no account with the email ${email}`);
  }
}

async function creatorByHandle(admin: SupabaseClient, handle: string): Promise<Creator> {
  const c = (await readCreators(admin)).find((x) => x.handle === handle.toLowerCase());
  if (!c) throw new Error(`no creator with the handle ${handle}`);
  return c;
}

async function seats(admin: SupabaseClient): Promise<number> {
  const { data, error } = await admin.from("creator_settings").select("seat_cap").single();
  if (error) throw new Error(`seats read: ${error.message}`);
  return (data as { seat_cap: number }).seat_cap;
}

function status(c: Creator): string {
  return c.endedAt ? `ended ${c.endedAt.slice(0, 10)}` : `since ${c.startedAt.slice(0, 10)}`;
}

async function list(admin: SupabaseClient) {
  const all = await readCreators(admin);
  console.log(`Creators: ${all.length} of ${await seats(admin)} seats used (ended creators keep their seat)`);
  for (const c of all) console.log(`  ${c.handle.padEnd(30)} ${c.pct}%  ${status(c)}`);
}

async function add(admin: SupabaseClient) {
  const email = need("email");
  const handle = need("handle").toLowerCase();
  if (!/^[a-z0-9._]{2,40}$/.test(handle)) throw new Error("handle: 2-40 of a-z 0-9 . _");
  const pct = Number(arg("pct") ?? 50);
  if (!Number.isInteger(pct) || pct < 1 || pct > 100) throw new Error("--pct must be a whole number 1-100");
  const userId = await userIdForEmail(admin, email);
  console.log(`Add ${handle} (${email}) at ${pct}%, starting now.`);
  if (!APPLY) return console.log("DRY RUN: nothing written. Add --apply.");
  await addCreator(admin, { userId, handle, pct });
  const code = await getOrCreateReferralCode(admin, userId);
  console.log(`Added. Their link: ${referralLink(code)}`);
  console.log(`  To open a page: ${referralLink(code)}?to=/questions/<exam>/<subject>/<chapter>`);
}

async function end(admin: SupabaseClient) {
  const c = await creatorByHandle(admin, need("handle"));
  if (c.endedAt) return console.log(`${c.handle} already ended ${c.endedAt.slice(0, 10)}.`);
  console.log(`End ${c.handle} now: no commission on purchases from now on, and new sign-ups through their link get the ordinary invite.`);
  if (!APPLY) return console.log("DRY RUN: nothing written. Add --apply.");
  console.log((await endCreator(admin, c.userId)) ? "Ended." : "Nothing to end.");
}

async function payout(admin: SupabaseClient) {
  const c = await creatorByHandle(admin, need("handle"));
  const rupeesIn = Number(need("amount"));
  const amountPaise = Math.round(rupeesIn * 100);
  if (!Number.isFinite(rupeesIn) || amountPaise <= 0) throw new Error("--amount must be rupees above 0, e.g. 1250.50");
  const reference = need("ref");
  const date = arg("date");
  const paidAt = date ? new Date(`${date}T12:00:00+05:30`) : undefined;
  if (paidAt && Number.isNaN(paidAt.getTime())) throw new Error("--date must be YYYY-MM-DD");
  console.log(`Record ${rupees(amountPaise)} paid to ${c.handle}, reference ${reference}${date ? `, on ${date}` : ""}.`);
  if (!APPLY) return console.log("DRY RUN: nothing written. Add --apply.");
  await recordPayout(admin, { creatorId: c.userId, amountPaise, reference, paidAt });
  console.log("Recorded.");
}

async function report(admin: SupabaseClient) {
  const only = arg("handle")?.toLowerCase();
  const showLines = process.argv.includes("--lines");
  const creators = (await readCreators(admin)).filter((c) => !only || c.handle === only);
  if (creators.length === 0) return console.log(only ? `No creator ${only}.` : "No creators yet.");
  const asOf = new Date();
  let owedAll = 0;
  console.log(`Creator report, ${asOf.toISOString().slice(0, 10)}. Cleared = paid more than ${CREATOR_HOLD_DAYS} days ago.`);
  for (const c of creators) {
    const sales = await readCreatorSales(admin, c.userId);
    for (const s of sales) {
      if (s.refunded || s.provider !== "razorpay") continue;
      const fee = await fetchPaymentFee(s.paymentId);
      if (fee.ok) s.feePaise = fee.feePaise;
      else console.error(`  fee for ${s.paymentId}: ${fee.error}`);
    }
    const paid = await readPaidTotal(admin, c.userId);
    const st = creatorStatement(sales, { pct: c.pct, startedAt: c.startedAt, endedAt: c.endedAt }, paid, asOf);
    const counted = st.lines.filter((l) => l.state === "cleared" || l.state === "held").length;
    console.log(`\n${c.handle} (${c.pct}%, ${status(c)})`);
    console.log(`  sales counted ${counted} · cleared ${rupees(st.clearedPaise)} · held ${rupees(st.heldPaise)} · paid ${rupees(st.paidPaise)}`);
    console.log(`  OWED NOW ${rupees(st.owedPaise)}`);
    for (const l of st.toCheck) console.log(`  to check: ${l.paymentId} ${l.kind} ${l.paidAt.slice(0, 10)}: ${l.reason}`);
    if (showLines) {
      for (const l of st.lines) {
        console.log(
          `    ${l.paidAt.slice(0, 10)} ${l.kind.padEnd(5)} ${l.paymentId.padEnd(22)} ${l.state.padEnd(8)} ` +
            `paid ${l.amountPaise === null ? "?" : rupees(l.amountPaise)} fee ${l.feePaise === null ? "?" : rupees(l.feePaise)} -> ${rupees(l.commissionPaise)}`
        );
      }
    }
    if (st.owedPaise > 0) owedAll += st.owedPaise;
  }
  console.log(`\nOwed to all creators now: ${rupees(owedAll)}`);
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be in .env.local");
  const admin = createClient(url, key, { auth: { persistSession: false } });
  const cmd = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "list";
  const run = { list, add, end, payout, report }[cmd];
  if (!run) throw new Error(`unknown command ${cmd}: list, add, end, payout or report`);
  await run(admin);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
