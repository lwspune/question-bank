"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import GoogleSignInButton from "@/components/GoogleSignInButton";
import { googleButtonAvailable, renderGoogleButton } from "@/components/auth/useGoogleOneTap";
import { markBoxSignIn } from "@/components/auth/useWelcomeAfterBox";
import { GATE, useCheckout, type CheckoutOutcome, type CheckoutSurface } from "@/components/billing/useCheckout";
import WhyNotNow from "@/components/billing/WhyNotNow";
import DownloadPassOffer from "@/components/billing/DownloadPassOffer";
import { useAskWhyOnClose } from "@/components/billing/WhyNotNowToast";
import { trackFunnel, trackFunnelOnce } from "@/lib/analytics/trackFunnel";
import { offerPriceLine, perMonthLine, splitOfferPerks } from "@/lib/billing/offerCopy";
import { alsoIncludedPerks, type PassOfferLead } from "@/lib/billing/passOfferLead";
import type { PassCta } from "@/lib/billing/plans";
import type { DownloadBox } from "@/lib/activity/clientEvents";
import { UpgradeLead, useDiscountedPass, VaultPointsOfferNote } from "@/components/billing/useFixPoints";

/**
 * The download box's offer to a visitor without the pass, sold IN PLACE
 * (2026-10-04). In the week before, 52 signed-out visitors tapped "Get pass"
 * with the price in front of them and every one was lost on /pricing, whose
 * first step was "Sign in to buy". Here a signed-out visitor signs in with
 * Google over the page, and a signed-in one pays without leaving it.
 *
 * Both steps end in router.refresh(): /browse reads the session on the server,
 * so the refreshed props (signed in; then holding the pass) flip the dialog to
 * the next step while its own state, including "open", survives.
 */
export default function PassOffer({
  pass: offered,
  isSignedIn,
  freeAfterSignIn = false,
  returnTo,
  mode,
  surface = "download_box",
  box,
  lead,
  onCancel,
  onBought,
  onSignedIn,
}: {
  pass: PassCta;
  isSignedIn: boolean;
  /** Signed out: signing in gets the one free download, so the pass is the second offer. */
  freeAfterSignIn?: boolean;
  /** This page with its filters: the fallback sign-in comes back here. */
  returnTo?: string;
  /** "mock" = a past paper's box on /mock pages (2026-10-07); "homework" = a day's box on /homework (2026-10-09); "formula" = a chapter's formula-sheet box on /notes (2026-10-10); "revision" = a /board chapter's revision-sheet box (2026-11-03). */
  mode: "filters" | "cart" | "mock" | "homework" | "formula" | "revision";
  /** Which box the checkout started from, for the checkout events. */
  surface?: CheckoutSurface;
  /** Which download box this is, for the paywall_event rows (2026-10-14). */
  box: DownloadBox;
  /**
   * What this page's student is missing, above the rest of the pass (board
   * past papers and homework, 2026-10-14). Without it, the full perk list.
   */
  lead?: PassOfferLead | null;
  onCancel: () => void;
  /** Payment cleared: the parent shows its download view with a "pass active" line. */
  onBought: () => void;
  /**
   * After a sign-in over the page. Default: re-render the server page, which is
   * how /browse learns the session. A box on a CACHED page cannot learn it that
   * way (a refresh re-serves the same copy), so it passes its own re-check.
   */
  onSignedIn?: () => void;
}) {
  // Fix Points (0245) lower the price shown; the order route charges it.
  const pass = useDiscountedPass(offered);
  // Every box that renders this is a download gate: lead with downloads. With
  // a lead, the lead says what downloading gets you and the rest follow it.
  // Without one (2026-10-25), three perks and the rest on one line, without
  // the free plan's limits, which read as what the student is losing.
  const split = splitOfferPerks(pass.perks);
  const perks = lead ? alsoIncludedPerks(pass.perks) : split.main;
  const perMonth = perMonthLine(pass);
  const router = useRouter();
  // Set when the checkout reports a payment, so the ask-on-close below never fires for a buyer.
  const bought = useRef(false);
  // A reason was tapped under the offer: the Download Pass follows (2026-11-30, lib/billing/downloadPass).
  const [declined, setDeclined] = useState(false);

  const onDone = useCallback(
    (outcome: CheckoutOutcome) => {
      bought.current = true;
      if (outcome === "paid") {
        onBought();
        router.refresh();
      } else {
        router.push("/account");
      }
    },
    [onBought, router]
  );
  const { start, busy, dismissed } = useCheckout({ planId: pass.planId, surface, box, onDone });
  // Closed without a sale: ask once more, in a toast (2026-11-06).
  useAskWhyOnClose({ gate: GATE[surface], box, planId: pass.planId, isSignedIn, busy, dismissed, bought });
  // Stable, so Google's button is drawn once rather than on every render.
  const refresh = useCallback(() => (onSignedIn ? onSignedIn() : router.refresh()), [onSignedIn, router]);

  const onPay = () => {
    // Kept for continuity: since 2026-10-04 this is the in-box Pay tap, which
    // only a signed-in visitor sees (before: the link to /pricing, for anyone).
    trackFunnelOnce("teacher_gate_cta_click", mode, { signedIn: true, mode });
    void start();
  };

  return (
    <>
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-4 text-sm">
        {freeAfterSignIn ? (
          // Signed out: one line, nothing to sell. With the pass's list and
          // price first, no signed-out visitor who opened the box tapped sign-in
          // (Clarity, 7-9 Oct 2026); the owner asked for the plainest message.
          <p className="text-base font-medium text-foreground">Sign in to download.</p>
        ) : (
          <>
            <UpgradeLead planId={pass.planId} />
            {lead && (
              <div className="space-y-1 rounded-md border border-brand-accent/30 bg-brand-accent/5 p-3">
                <p className="font-semibold text-foreground">{lead.lead}</p>
                <p className="text-muted-foreground">{lead.body}</p>
              </div>
            )}
            {lead && perks.length > 0 && <p className="font-medium text-foreground">Also included:</p>}
            {perks.length > 0 && (
              <ul className="space-y-2">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            )}
            {!lead && split.also && <p className="text-muted-foreground">{split.also}</p>}
            <p>
              <span className="text-lg font-semibold tracking-tight">{offerPriceLine(pass)}</span>
              {perMonth && <span className="text-muted-foreground"> ({perMonth})</span>}
              <span className="block text-xs text-muted-foreground">
                One-time payment, no auto-renewal. Pay by UPI, card or netbanking.
              </span>
            </p>
            <VaultPointsOfferNote planId={pass.planId} className="text-xs font-medium text-emerald-700 dark:text-emerald-400" />
            {isSignedIn && (
              <WhyNotNow
                gate={GATE[surface]}
                box={box}
                planId={pass.planId}
                busy={busy}
                dismissed={dismissed}
                parentLink={pass.parentLink}
                onDeclined={() => setDeclined(true)}
                className="border-t pt-3"
              />
            )}
            {isSignedIn && declined && <DownloadPassOffer surface={surface} box={box} onDone={onDone} />}
          </>
        )}
      </div>

      <DialogFooter className="shrink-0 flex-col gap-2 border-t bg-background px-6 py-4">
        {isSignedIn ? (
          <Button variant="brand" className="w-full" onClick={onPay} disabled={busy}>
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {busy ? "Opening checkout…" : `Pay ${pass.price} and download`}
          </Button>
        ) : (
          <SignInStep returnTo={returnTo} onSignedIn={refresh} freeAfterSignIn={freeAfterSignIn} />
        )}
        <Button variant="ghost" className="w-full" onClick={onCancel} disabled={busy}>
          Not now
        </Button>
      </DialogFooter>
    </>
  );
}

/**
 * Google's own button, drawn by its script so sign-in happens over the page.
 * Where it cannot be drawn (no client id, script blocked) the redirect-style
 * Google button stands in and returns to these filters afterwards.
 */
function SignInStep({
  returnTo,
  onSignedIn,
  freeAfterSignIn,
}: {
  returnTo?: string;
  onSignedIn: () => void;
  freeAfterSignIn: boolean;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState<boolean | null>(googleButtonAvailable ? null : false);
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    if (!googleButtonAvailable || !slot.current) return;
    let live = true;
    void renderGoogleButton(slot.current, {
      onSignedIn: (userId) => {
        trackFunnel("download_box_signin");
        // A new account goes through /welcome when the box closes (useWelcomeAfterBox).
        markBoxSignIn(userId);
        setSigningIn(true);
        toast.success("Signed in.");
        onSignedIn();
      },
      onError: () => toast.error("Google sign-in didn't complete. Try again, or use another way to sign in."),
    }).then((ok) => {
      if (live) setDrawn(ok);
    });
    return () => {
      live = false;
    };
  }, [onSignedIn]);

  const loginHref = `/login?next=${encodeURIComponent(returnTo ?? "/browse")}`;

  return (
    <div className="w-full space-y-2">
      {!freeAfterSignIn && (
        <p className="text-center text-xs text-muted-foreground">Sign in, then pay. It takes a minute.</p>
      )}
      {signingIn ? (
        <Button variant="brand" className="w-full" disabled>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          Signing you in…
        </Button>
      ) : drawn === false ? (
        <GoogleSignInButton next={returnTo ?? "/browse"} signupSource="download_box" />
      ) : (
        // min-h keeps the footer from jumping while Google draws its button.
        <div ref={slot} className="flex min-h-[44px] w-full justify-center" />
      )}
      <p className="text-center text-xs">
        <Link href={loginHref} className="text-muted-foreground underline hover:text-foreground">
          Other ways to sign in
        </Link>
      </p>
    </div>
  );
}
