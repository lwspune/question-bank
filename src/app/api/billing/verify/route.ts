import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { fetchOrder, verifyPaymentSignature } from "@/lib/billing/razorpay";
import { grantExpiry, planForPaidOrder } from "@/lib/billing/plans";
import { grantRazorpayEntitlement } from "@/lib/billing/grant";
import { orderGrantNote } from "@/lib/billing/upgrade";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logActivity } from "@/lib/activity/service";
import { paywallEvent } from "@/lib/activity/clientEvents";
import { readCountry, withCountry } from "@/lib/acquisition/country";
import { ebookForPaidOrder, isEbookOrder } from "@/lib/ebooks/order";
import { grantEbookPurchase } from "@/lib/ebooks/grant";
import { answerCheckForPaidOrder, isAnswerCheckOrder } from "@/lib/answerSheets/checkOrder";
import { grantAnswerCheck } from "@/lib/answerSheets/credits";
import { isScoreReportOrder, scoreReportForPaidOrder } from "@/lib/scoreCalc/reportOrder";
import { grantScoreReport } from "@/lib/scoreCalc/reportPurchases";
import { orderCarriesReferral } from "@/lib/referrals/referral";
import { completeReferral } from "@/lib/referrals/service";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const maxDuration = 30;

/**
 * Client success-callback verification (instant-access path). Verifies the
 * Razorpay Checkout signature, then grants the entitlement. Idempotent with the
 * webhook (same payment id → unique-index conflict → "already_granted").
 *
 * The grant is read from the ORDER Razorpay holds, not the request body: the
 * signature proves an order was paid, not which plan. With two prices, trusting
 * the body let a ₹99 payment claim the ₹499 pass (fixed 2026-09-26). The notes
 * our server stamped at order time ARE the contract, so the plan is not
 * re-read — a price edited after checkout opened cannot reject the payment.
 */
export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in to complete purchase" }, { status: 401 });
  }
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Payments not configured" }, { status: 503 });
  }

  const body = (await request.json().catch(() => null)) as {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  } | null;
  if (!body?.razorpay_order_id || !body.razorpay_payment_id || !body.razorpay_signature) {
    return NextResponse.json({ error: "Missing payment fields" }, { status: 400 });
  }
  const verifyFailed = withCountry(paywallEvent("verify_failed", "pricing"), readCountry(request.headers));

  const valid = verifyPaymentSignature(
    body.razorpay_order_id,
    body.razorpay_payment_id,
    body.razorpay_signature,
    secret
  );
  if (!valid) {
    await logActivity(createSupabaseServerClient(), user.id, verifyFailed);
    return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
  }

  const fetched = await fetchOrder(body.razorpay_order_id);
  if (!fetched.ok) {
    // The webhook still grants from the order's own notes, so the buyer is not stranded.
    console.error("verify: could not read order", fetched.error);
    return NextResponse.json(
      { error: "Payment received — access will activate shortly." },
      { status: 502 }
    );
  }
  if (isEbookOrder(fetched.order.notes)) {
    const book = ebookForPaidOrder(fetched.order, user.id);
    if (!book.ok && book.reason === "order not paid") {
      return NextResponse.json({ error: "Payment received. Your book will be ready shortly." }, { status: 202 });
    }
    if (!book.ok) {
      console.error("verify: ebook order refused", book.reason);
      return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
    }
    const granted = await grantEbookPurchase({
      userId: user.id,
      paymentId: body.razorpay_payment_id,
      ebookSlug: book.grant.ebookSlug,
      amountPaise: book.grant.amountPaise,
    });
    if (granted.kind === "error") {
      console.error("ebook grant after verify failed:", granted.message);
      return NextResponse.json({ error: "Could not activate your book" }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  }

  // One answer-sheet check (migration 0317): the box sends the sheet once this answers ok.
  if (isAnswerCheckOrder(fetched.order.notes)) {
    const check = answerCheckForPaidOrder(fetched.order, user.id);
    if (!check.ok && check.reason === "order not paid") {
      return NextResponse.json({ error: "Payment received. Your check will be ready shortly." }, { status: 202 });
    }
    if (!check.ok) {
      console.error("verify: answer check order refused", check.reason);
      return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
    }
    const granted = await grantAnswerCheck({
      userId: user.id,
      paymentId: body.razorpay_payment_id,
      amountPaise: check.grant.amountPaise,
    });
    if (granted.kind === "error") {
      console.error("answer check grant after verify failed:", granted.message);
      return NextResponse.json({ error: "Could not record your payment. It will be ready shortly." }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  }

  // A score calculator's full report (migration 0325): the box makes the PDF once this answers ok.
  if (isScoreReportOrder(fetched.order.notes)) {
    const report = scoreReportForPaidOrder(fetched.order, user.id);
    if (!report.ok && report.reason === "order not paid") {
      return NextResponse.json({ error: "Payment received. Your report will be ready shortly." }, { status: 202 });
    }
    if (!report.ok) {
      console.error("verify: score report order refused", report.reason);
      return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
    }
    const granted = await grantScoreReport({ userId: user.id, paymentId: body.razorpay_payment_id, ...report.grant });
    if (granted.kind === "error") {
      console.error("score report grant after verify failed:", granted.message);
      return NextResponse.json({ error: "Could not record your payment. It will be ready shortly." }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  }

  const decided = planForPaidOrder(fetched.order, user.id);
  if (!decided.ok && decided.reason === "order not paid") {
    // Captured a moment later; the order.paid webhook grants it then.
    return NextResponse.json(
      { error: "Payment received — access will activate shortly." },
      { status: 202 }
    );
  }
  if (!decided.ok) {
    console.error("verify: order refused", decided.reason);
    await logActivity(createSupabaseServerClient(), user.id, verifyFailed);
    return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
  }
  const result = await grantRazorpayEntitlement({
    userId: user.id,
    paymentId: body.razorpay_payment_id,
    scope: decided.grant.scope,
    expiresAt: grantExpiry(decided.grant, Date.now()),
    amountPaise: decided.grant.amountPaise,
    currency: decided.grant.currency,
    // Points (0245) and an upgrade's credit (2026-11-11), marked as the webhook marks them.
    note: orderGrantNote(fetched.order.notes),
  });
  if (result.kind === "error") {
    console.error("grant after verify failed:", result.message);
    return NextResponse.json({ error: "Could not activate access" }, { status: 500 });
  }
  // A friend's referral price (0249): reward the inviter. The buyer's pass is
  // already theirs, so a failure here is logged, not shown: the order.paid
  // webhook completes it (idempotent in the database).
  if (orderCarriesReferral(fetched.order.notes)) {
    try {
      await completeReferral(createSupabaseAdminClient(), user.id, body.razorpay_payment_id);
    } catch (e) {
      console.error("verify: referral reward failed", e instanceof Error ? e.message : e);
    }
  }
  return NextResponse.json({ ok: true });
}
