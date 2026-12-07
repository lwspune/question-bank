import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createOrder } from "@/lib/billing/razorpay";
import { stampDeviceNotes } from "@/lib/billing/checkoutDevice";
import { createPaddleTransaction, isPaddleConfigured, transactionBody } from "@/lib/billing/paddle";
import { resolveOrderPlan, stampOrderNotes } from "@/lib/billing/plans";
import { listActivePlans } from "@/lib/billing/plansQuery";
import { logActivity } from "@/lib/activity/service";
import { bookCheckoutEvent, checkoutBox, checkoutGate, paywallEvent } from "@/lib/activity/clientEvents";
import { readCountry, withCountry } from "@/lib/acquisition/country";
import { ebookOrderTerms } from "@/lib/ebooks/checkout";
import { stampEbookOrderNotes } from "@/lib/ebooks/order";
import { planTakesDiscount, stampDiscountNotes } from "@/lib/billing/fixPoints";
import { readFixPoints } from "@/lib/billing/fixPointsService";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { readReferralDiscount } from "@/lib/referrals/service";
import { loadEntitlements } from "@/lib/entitlements/query";
import { stampUpgradeNotes, upgradeFor, type Upgrade } from "@/lib/billing/upgrade";
import { getOwnMobile } from "@/lib/profile/service";
import { razorpayContact } from "@/lib/profile/mobile";
import { readPaywallSettings } from "@/lib/billing/admin";
import { readCheckState } from "@/lib/answerSheets/credits";
import { answerCheckOrderTerms } from "@/lib/answerSheets/checkout";
import { stampAnswerCheckOrderNotes } from "@/lib/answerSheets/checkOrder";
import { SCORE_REPORTS, stampScoreReportOrderNotes } from "@/lib/scoreCalc/reportOrder";
import { readReportPurchase } from "@/lib/scoreCalc/reportPurchases";

export const maxDuration = 30;

/**
 * Creates a Razorpay order for the signed-in user. The order's `notes` carry
 * the buyer, the plan id, and the price/scope/duration as sold — the ORDER is
 * the contract. verify and the webhook grant from these notes and never
 * re-read the plan, so a later price edit cannot reject this checkout.
 */
export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in to purchase" }, { status: 401 });
  }
  // Razorpay's key is checked where Razorpay is used: a Paddle plan (0271) sells without it.
  const keyId = process.env.RAZORPAY_KEY_ID;
  const notConfigured = () => NextResponse.json({ error: "Payments are not configured yet" }, { status: 503 });

  const body = (await request.json().catch(() => null)) as {
    planId?: string;
    ebookSlug?: string;
    /** One answer-sheet check (migration 0317); the server prices it. */
    answerCheck?: unknown;
    /** A score calculator's full report (migration 0325): the calculator slug; the server prices it. */
    scoreReport?: unknown;
    gate?: unknown;
    box?: unknown;
  } | null;
  const db = createSupabaseServerClient();
  // The saved mobile, read beside the order so it costs no extra wait.
  const contactRead = readContact(db, user.id);

  // An ebook (2026-10-20): the price is this buyer's, decided here.
  if (typeof body?.ebookSlug === "string" && body.ebookSlug) {
    if (!keyId) return notConfigured();
    const terms = await ebookOrderTerms(db, user.id, body.ebookSlug);
    if (!terms.ok) return NextResponse.json({ error: terms.error }, { status: terms.status });
    const result = await createOrder({
      amountPaise: terms.amountPaise,
      currency: "INR",
      receipt: `qb_ebook_${user.id.slice(0, 8)}`,
      notes: stampDeviceNotes(
        stampEbookOrderNotes({ slug: terms.slug, listPaise: terms.listPaise, amountPaise: terms.amountPaise }, user.id),
        request.headers.get("user-agent")
      ),
    });
    if (!result.ok) {
      console.error("razorpay createOrder (ebook) failed:", result.error);
      return NextResponse.json({ error: "Could not start checkout" }, { status: 502 });
    }
    await logActivity(db, user.id, withCountry(bookCheckoutEvent(terms.slug), readCountry(request.headers)));
    const contact = await contactRead;
    return NextResponse.json({
      provider: "razorpay",
      orderId: result.orderId,
      amount: result.amount,
      currency: result.currency,
      keyId,
      planLabel: terms.title,
      email: user.email,
      ...(contact ? { contact } : {}),
    });
  }

  // A score calculator's full report (2026-12-06): today's price, one per
  // student per sitting, so a student who has it is never charged again.
  if (typeof body?.scoreReport === "string" && SCORE_REPORTS[body.scoreReport]) {
    if (!keyId) return notConfigured();
    const calculator = body.scoreReport;
    const sitting = SCORE_REPORTS[calculator];
    const admin = createSupabaseAdminClient();
    const [settings, owned] = await Promise.all([readPaywallSettings(), readReportPurchase(admin, user.id, calculator, sitting)]);
    if (owned) return NextResponse.json({ error: "You already have this report.", alreadyOwned: true }, { status: 409 });
    if (settings.kind === "error") {
      console.error("order: score report price read failed", settings.message);
      return NextResponse.json({ error: "Could not start checkout" }, { status: 502 });
    }
    const amountPaise = settings.settings.scoreReportPricePaise;
    const result = await createOrder({
      amountPaise,
      currency: "INR",
      receipt: `qb_report_${user.id.slice(0, 8)}`,
      notes: stampDeviceNotes(stampScoreReportOrderNotes({ calculator, sitting, amountPaise }, user.id), request.headers.get("user-agent")),
    });
    if (!result.ok) {
      console.error("razorpay createOrder (score report) failed:", result.error);
      return NextResponse.json({ error: "Could not start checkout" }, { status: 502 });
    }
    const contact = await contactRead;
    return NextResponse.json({
      provider: "razorpay",
      orderId: result.orderId,
      amount: result.amount,
      currency: result.currency,
      keyId,
      planLabel: "Full score report",
      email: user.email,
      ...(contact ? { contact } : {}),
    });
  }

  // One answer-sheet check (2026-12-04): today's price, sold only to a
  // student with no check left to send with.
  if (body?.answerCheck === true) {
    if (!keyId) return notConfigured();
    const admin = createSupabaseAdminClient();
    const [settings, state] = await Promise.all([readPaywallSettings(), readCheckState(admin, user.id)]);
    if (settings.kind === "error") {
      console.error("order: answer check price read failed", settings.message);
      return NextResponse.json({ error: "Could not start checkout" }, { status: 502 });
    }
    const terms = answerCheckOrderTerms(state, settings.settings.answerCheckPricePaise);
    if (!terms.ok) return NextResponse.json({ error: terms.error }, { status: terms.status });
    const result = await createOrder({
      amountPaise: terms.amountPaise,
      currency: "INR",
      receipt: `qb_check_${user.id.slice(0, 8)}`,
      notes: stampDeviceNotes(stampAnswerCheckOrderNotes(terms.amountPaise, user.id), request.headers.get("user-agent")),
    });
    if (!result.ok) {
      console.error("razorpay createOrder (answer check) failed:", result.error);
      return NextResponse.json({ error: "Could not start checkout" }, { status: 502 });
    }
    const contact = await contactRead;
    return NextResponse.json({
      provider: "razorpay",
      orderId: result.orderId,
      amount: result.amount,
      currency: result.currency,
      keyId,
      planLabel: "Answer sheet check",
      email: user.email,
      ...(contact ? { contact } : {}),
    });
  }

  // The button names the pass; the buyer's country picks the price (0206): a
  // buyer in India gets the rupee IMAT plan whichever price they tapped, and a
  // rupee plan id sent from elsewhere sells the plan sold everywhere.
  const country = readCountry(request.headers);
  const plans = body?.planId ? await listActivePlans(db) : [];
  const plan = body?.planId ? resolveOrderPlan(plans, body.planId, country) : null;
  if (!plan) {
    return NextResponse.json({ error: "Unknown plan" }, { status: 400 });
  }

  // An upgrade (2026-11-11), Fix Points (0245) and a friend's referral (0249):
  // the server reads all three NOW and the order carries the price they make
  // (and an upgrade's end date), so the payment is held to it. Each failed read
  // counts as none: never a discount nobody earned. The upgrade price first,
  // then the points off it (owner).
  let points = 0;
  let referralPct = 0;
  let upgrade: Upgrade | null = null;
  if (planTakesDiscount(plan)) {
    const admin = createSupabaseAdminClient();
    const [p, r, e] = await Promise.allSettled([
      readFixPoints(admin, user.id, new Date()),
      readReferralDiscount(admin, user.id),
      loadEntitlements(admin, user.id),
    ]);
    if (p.status === "fulfilled") points = p.value.points;
    else console.error("order: fix points read failed", p.reason);
    if (r.status === "fulfilled") referralPct = r.value;
    else console.error("order: referral read failed", r.reason);
    if (e.status === "fulfilled") upgrade = upgradeFor(e.value, plan, plans, Date.now());
    else console.error("order: pass read for upgrade failed", e.reason);
  }
  const notes = stampDiscountNotes(stampUpgradeNotes(stampOrderNotes(plan, user.id), upgrade), plan, { points, referralPct });
  const opened = paywallEvent("checkout_opened", checkoutGate(body?.gate), plan.id, undefined, checkoutBox(body?.box));

  // Paddle, the Merchant of Record for the intl USD passes (0271): the same
  // notes become the transaction's custom_data, and every grant reads them back.
  if (plan.paymentProvider === "paddle") {
    const clientToken = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
    if (!isPaddleConfigured() || !clientToken || !plan.paddleProductId) {
      if (!plan.paddleProductId) console.error(`order: Paddle plan ${plan.id} has no paddle_product_id`);
      return notConfigured();
    }
    const txn = await createPaddleTransaction(transactionBody(plan, notes));
    if (!txn.ok) {
      console.error("paddle createTransaction failed:", txn.error);
      return NextResponse.json({ error: "Could not start checkout" }, { status: 502 });
    }
    opened.metadata = { ...opened.metadata, provider: "paddle" };
    await logActivity(db, user.id, withCountry(opened, country));
    return NextResponse.json({
      provider: "paddle",
      transactionId: txn.transactionId,
      clientToken,
      planLabel: plan.label,
      email: user.email,
    });
  }

  if (!keyId) return notConfigured();
  const result = await createOrder({
    amountPaise: Number(notes.amountPaise),
    currency: plan.currency,
    receipt: `qb_${plan.id}_${user.id.slice(0, 8)}`,
    // The phone and browser, for reading failed payments (lib/billing/checkoutDevice, 2026-11-27).
    notes: stampDeviceNotes(notes, request.headers.get("user-agent")),
  });
  if (!result.ok) {
    console.error("razorpay createOrder failed:", result.error);
    return NextResponse.json({ error: "Could not start checkout" }, { status: 502 });
  }
  const contact = await contactRead;
  // Whether Razorpay got a mobile, so checkout-to-paid can be read with and without it.
  opened.metadata = { ...opened.metadata, hasContact: contact !== null };
  await logActivity(db, user.id, withCountry(opened, country));

  return NextResponse.json({
    provider: "razorpay",
    orderId: result.orderId,
    amount: result.amount,
    currency: result.currency,
    keyId,
    planLabel: plan.label,
    email: user.email,
    ...(contact ? { contact } : {}),
  });
}

/**
 * The student's saved mobile as Razorpay prefills it, or null. Without it
 * Razorpay opens on a mobile-number form before any way to pay (2026-11-12).
 * Never rejects: a failed read only means Razorpay asks, as it did before.
 */
async function readContact(db: ReturnType<typeof createSupabaseServerClient>, userId: string): Promise<string | null> {
  try {
    return razorpayContact((await getOwnMobile(db, userId)).mobile);
  } catch (err) {
    console.error("order: mobile read failed", err);
    return null;
  }
}
