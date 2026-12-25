"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { sendActivity } from "@/lib/activity/clientBeacon";
import type { DownloadBox } from "@/lib/activity/clientEvents";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import { checkoutContactOptions } from "@/lib/billing/checkoutOptions";
import { failureKind, studentFailureHint, type FailureKind } from "@/lib/billing/paymentFailure";
import { invalidatePulse } from "@/lib/viewer/usePulse";
import { forgetDailyLimit } from "@/components/reveal/useRevealMeter";
import { closePaddleCheckout, openPaddleCheckout, verifyPaddleTransaction } from "./paddleCheckout";
import { claimOrder, useReturnCheck } from "./useReturnCheck";
import { STUDENT_PENDING_KEY, browserStorage, forgetPendingOrder, rememberPendingOrder } from "@/lib/billing/pendingOrder";

/** Minimal shape of the Razorpay Checkout global we use. */
type RazorpayOptions = {
  key: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description?: string;
  prefill?: { email?: string; contact?: string };
  hidden?: { contact?: boolean; email?: boolean };
  theme?: { color?: string };
  handler: (resp: RazorpaySuccess) => void;
  modal?: { ondismiss?: () => void };
};
type RazorpaySuccess = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};
/** Razorpay's payment.failed payload: only the reason is read (never shown raw). */
export type RazorpayFailure = { error?: { reason?: string | null } };
type RazorpayInstance = {
  open: () => void;
  close?: () => void;
  on?: (event: "payment.failed", cb: (resp: RazorpayFailure) => void) => void;
};

/** How long the failure hint stays: long enough to read it and tap Try again. */
export const FAILURE_TOAST_MS = 20_000;

/**
 * After a checkout closes on a failed payment (2026-11-26): what went wrong in
 * plain words, with a Try again button. A FamPay decline usually clears on the
 * next try (5 of 5 retries paid), and before this nothing told the student so.
 */
export function showPaymentFailedToast(kind: FailureKind, retry: () => void): void {
  toast.error(studentFailureHint(kind), {
    duration: FAILURE_TOAST_MS,
    action: { label: "Try again", onClick: retry },
  });
}
declare global {
  interface Window {
    Razorpay?: new (opts: RazorpayOptions) => RazorpayInstance;
  }
}

/**
 * Where a checkout started. The download box buys in place since 2026-10-04;
 * "paper_download" is the past-paper box on /mock pages (2026-10-07);
 * "formula_sheet" the chapter formula-sheet box on /notes (2026-10-10);
 * "ebook" the buy box on a /store book page (2026-10-20); "reveal_wall" the
 * daily answer limit on the bank, board and guides (2026-10-25); "v_chat" the
 * same limit met inside V (2026-10-28); "revision_sheet" the /board chapter
 * revision-sheet box (2026-11-03); "v_hourly" V's hourly limit, which sells
 * the Premium Pass (2026-11-07, 0226); "checkout_return" the bar that brings
 * back a checkout left on an earlier day (2026-11-12).
 */
export type CheckoutSurface =
  | "download_box"
  | "paper_download"
  | "formula_sheet"
  | "revision_sheet"
  | "pricing"
  | "ebook"
  | "reveal_wall"
  | "v_chat"
  | "v_hourly"
  | "checkout_return"
  | "answer_check"
  | "score_report";

/** The paywall gate the server logs for each surface (see checkoutGate). */
export const GATE: Record<CheckoutSurface, "teacher" | "pricing" | "reveals" | "v_hourly" | "return"> = {
  download_box: "teacher",
  paper_download: "teacher",
  formula_sheet: "teacher",
  revision_sheet: "teacher",
  pricing: "pricing",
  ebook: "pricing",
  reveal_wall: "reveals",
  v_chat: "reveals",
  v_hourly: "v_hourly",
  // "Your checkout didn't complete" on a later day (2026-11-12, lib/billing/leftCheckout).
  checkout_return: "return",
  // One answer-sheet check (2026-12-04): not a pass, so like an ebook it logs no paywall event.
  answer_check: "pricing",
  // A score calculator's full report (0325): one sitting's PDF, logged like an ebook.
  score_report: "pricing",
};

const SCRIPT_SRC = "https://checkout.razorpay.com/v1/checkout.js";
let scriptLoad: Promise<void> | null = null;

/** Loads Razorpay once per page; a failed load can be retried. */
export function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  if (scriptLoad) return scriptLoad;
  scriptLoad = new Promise<void>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = SCRIPT_SRC;
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => {
      scriptLoad = null;
      el.remove();
      reject(new Error("Payment page didn't load. Check your connection and try again."));
    };
    document.head.appendChild(el);
  });
  return scriptLoad;
}

export type CheckoutOutcome = "paid" | "pending";

/** The thanks after a payment, in the words of what was bought. */
function paidMessage(ebookSlug: string | undefined, answerCheck: boolean | undefined, how: "received" | "successful", scoreReport?: string): string {
  const lead = `Payment ${how}.`;
  if (scoreReport) return `${lead} Making your report.`;
  if (answerCheck) return `${lead} Sending your answer sheet.`;
  if (ebookSlug) return `${lead} Your book is ready to download.`;
  return `${lead} Access unlocked!`;
}

/**
 * Checkout, shared by /pricing and the download box. Creates the order (the
 * ORDER is the contract: the server stamps price, scope and length into it),
 * opens the gateway the server chose (Razorpay, or Paddle for a Paddle plan
 * since 0271), verifies, and reports each step as a funnel event
 * so a lost sale can be placed. `onDone` runs once money has been taken:
 * "paid" when access is granted now, "pending" when the webhook will grant it
 * (including a verify that refused or broke after payment).
 */
export function useCheckout({
  planId,
  ebookSlug,
  answerCheck,
  scoreReport,
  surface,
  box,
  onDone,
}: {
  /** A pass. */
  planId?: string;
  /** Or an ebook (2026-10-20); the server prices it for this buyer. */
  ebookSlug?: string;
  /** Or one answer-sheet check (migration 0317); the server prices it. */
  answerCheck?: boolean;
  /** Or a score calculator's full report (migration 0325): the calculator slug; the server prices it. */
  scoreReport?: string;
  surface: CheckoutSurface;
  /** Which download box the checkout started from, for the paywall_event rows. */
  box?: DownloadBox;
  onDone: (outcome: CheckoutOutcome) => void;
}): { start: () => Promise<void>; busy: boolean; dismissed: boolean } {
  const [busy, setBusy] = useState(false);
  // The buyer closed Razorpay without paying (2026-11-05): the offer's
  // "Tell us why" then also offers "Payment didn't work".
  const [dismissed, setDismissed] = useState(false);

  // Warm the script while the buyer reads the offer, so the tap opens fast.
  useEffect(() => {
    loadRazorpay().catch(() => undefined);
  }, []);

  // Back on the page after paying (a UPI app, a reload) with the success
  // callback never run: the server grants the paid order and we finish here
  // (2026-11-22, lib/billing/confirmOrder.ts).
  const rzpRef = useRef<RazorpayInstance | null>(null);
  // The failure toast's Try again starts a fresh order, through the latest `start`.
  const startRef = useRef<(() => Promise<void>) | null>(null);
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);
  useReturnCheck({
    endpoint: "/api/billing/check-order",
    storageKey: STUDENT_PENDING_KEY,
    onPaid: () => {
      rzpRef.current?.close?.();
      trackFunnel("checkout_paid", { surface, via: "return_check" });
      toast.success(paidMessage(ebookSlug, answerCheck, "received", scoreReport));
      setBusy(false);
      invalidatePulse();
      forgetDailyLimit();
      onDoneRef.current("paid");
    },
  });

  const start = useCallback(async () => {
    setBusy(true);
    // An ebook's checkout events name the book (2026-10-20), so a drop-off can be placed per book.
    const funnelProps: Record<string, string> = ebookSlug ? { surface, slug: ebookSlug } : { surface };
    // Money was taken: refetch the header's pulse at once, so nothing that
    // reads it (the "checkout didn't complete" bar) shows the old state. The
    // daily answer limit is asked for again for the same reason.
    const finish = (outcome: CheckoutOutcome) => {
      invalidatePulse();
      forgetDailyLimit();
      onDone(outcome);
    };
    const fail = (message: string) => {
      trackFunnel("checkout_failed", funnelProps);
      toast.error(message);
      setBusy(false);
    };
    // Money was taken but verify refused or broke: the webhook still grants
    // from the order notes, so send the buyer to their account, as before.
    const paidButUnverified = (message?: string) => {
      trackFunnel("checkout_failed", funnelProps);
      toast.error(message || "Payment received. Access will activate shortly. Check your account.");
      setBusy(false);
      finish("pending");
    };
    try {
      const orderRes = await fetch("/api/billing/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          scoreReport
            ? { scoreReport }
            : answerCheck
              ? { answerCheck: true }
              : ebookSlug
                ? { ebookSlug }
                : { planId, gate: GATE[surface], box }
        ),
      });
      const order = (await orderRes.json()) as {
        /** Which gateway the server chose for this plan and buyer (0271). */
        provider?: "razorpay" | "paddle";
        /** Paddle: the transaction our server created, and the browser token to open it. */
        transactionId?: string;
        clientToken?: string;
        orderId?: string;
        amount?: number;
        currency?: string;
        keyId?: string;
        planLabel?: string;
        email?: string;
        /** The saved mobile, +91 form (2026-11-12): without it Razorpay opens on a mobile-number form. */
        contact?: string;
        error?: string;
      };
      if (!orderRes.ok) return fail(order.error || "Could not start checkout");

      if (order.provider === "paddle") {
        if (!order.transactionId || !order.clientToken) return fail("Could not start checkout");
        const transactionId = order.transactionId;
        // Paddle shows its own success screen; our verify runs behind it, then closes it.
        let completed = false;
        const dismiss = () => {
          setBusy(false);
          setDismissed(true);
          trackFunnel("checkout_dismissed", funnelProps);
          if (planId) sendActivity({ kind: "paywall_event", step: "checkout_dismissed", gate: GATE[surface], planId, box });
        };
        await openPaddleCheckout({
          token: order.clientToken,
          transactionId,
          email: order.email,
          onEvent: (e) => {
            if (e.name === "checkout.completed" && !completed) {
              completed = true;
              void verifyPaddleTransaction(transactionId).then(({ result, error }) => {
                closePaddleCheckout();
                if (result === "paid") {
                  trackFunnel("checkout_paid", funnelProps);
                  toast.success("Payment successful. Access unlocked!");
                  setBusy(false);
                  finish("paid");
                } else if (result === "pending") {
                  trackFunnel("checkout_paid", funnelProps);
                  toast.info(error || "Payment received. Access will activate shortly.");
                  setBusy(false);
                  finish("pending");
                } else {
                  paidButUnverified(error);
                }
              });
            } else if (e.name === "checkout.closed" && !completed) {
              dismiss();
            }
          },
        });
        trackFunnel("checkout_opened", funnelProps);
        return;
      }

      await loadRazorpay();
      const Razorpay = window.Razorpay;
      if (!Razorpay) return fail("Payment page didn't load. Try again in a moment.");
      if (!order.orderId || !order.keyId) return fail(order.error || "Could not start checkout");

      let failedKind: FailureKind | null = null;
      const rzp = new Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount ?? 0,
        currency: order.currency ?? "INR",
        name: "PYQ Vault",
        description: order.planLabel,
        ...checkoutContactOptions({ email: order.email, contact: order.contact }),
        theme: { color: "#1d4ed8" },
        handler: async (resp) => {
          // A return check may have finished this order already.
          if (!claimOrder(resp.razorpay_order_id)) return;
          forgetPendingOrder(browserStorage(), STUDENT_PENDING_KEY);
          try {
            const verifyRes = await fetch("/api/billing/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(resp),
            });
            const verify = (await verifyRes.json()) as { ok?: boolean; error?: string };
            if (verifyRes.ok && verify.ok) {
              trackFunnel("checkout_paid", funnelProps);
              toast.success(paidMessage(ebookSlug, answerCheck, "successful", scoreReport));
              setBusy(false);
              finish("paid");
            } else if (verifyRes.status === 202) {
              // Paid, not yet captured: the order.paid webhook grants it shortly.
              trackFunnel("checkout_paid", funnelProps);
              toast.info(verify.error || "Payment received. Access will activate shortly.");
              setBusy(false);
              finish("pending");
            } else {
              paidButUnverified(verify.error);
            }
          } catch {
            paidButUnverified();
          }
        },
        modal: {
          ondismiss: () => {
            setBusy(false);
            setDismissed(true);
            trackFunnel("checkout_dismissed", funnelProps);
            // The paywall funnel is the pass's; an ebook's dismissals are the Vercel event alone.
            if (planId) sendActivity({ kind: "paywall_event", step: "checkout_dismissed", gate: GATE[surface], planId, box });
            if (failedKind) showPaymentFailedToast(failedKind, () => void startRef.current?.());
          },
        },
      });
      // A payment failed inside Razorpay's checkout (2026-11-26). Razorpay keeps
      // its own screen open with a retry; ours speaks once they close it.
      rzp.on?.("payment.failed", (resp) => {
        failedKind = failureKind(resp?.error?.reason);
        trackFunnel("checkout_payment_failed", { ...funnelProps, kind: failedKind });
        if (planId) {
          sendActivity({ kind: "paywall_event", step: "payment_failed", gate: GATE[surface], planId, box, failKind: failedKind });
        }
      });
      trackFunnel("checkout_opened", funnelProps);
      rzpRef.current = rzp;
      rememberPendingOrder(browserStorage(), STUDENT_PENDING_KEY, order.orderId, Date.now());
      rzp.open();
    } catch (err) {
      fail(err instanceof Error ? err.message : "Checkout failed");
    }
  }, [planId, ebookSlug, answerCheck, scoreReport, surface, onDone]);

  useEffect(() => {
    startRef.current = start;
  }, [start]);

  return { start, busy, dismissed };
}
