"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sendActivity } from "@/lib/activity/clientBeacon";
import type { DownloadBox } from "@/lib/activity/clientEvents";
import { isPassCta } from "@/lib/chat/passOffer";
import type { PassCta } from "@/lib/billing/plans";
import { useCheckout, type CheckoutOutcome, type CheckoutSurface } from "./useCheckout";

/**
 * The Download Pass, offered in a download box AFTER the student taps a reason
 * for not buying the Premium Pass (2026-11-30, lib/billing/downloadPass). It
 * is read only then, so the first offer never waits on it, and it renders
 * nothing when none is on sale (intl, or the plan switched off).
 */
export default function DownloadPassOffer({
  surface,
  box,
  onDone,
}: {
  surface: CheckoutSurface;
  box: DownloadBox;
  /** Money taken: the box's own after-payment step (as for the Premium Pass). */
  onDone: (outcome: CheckoutOutcome) => void;
}) {
  const [pass, setPass] = useState<PassCta | null>(null);
  const { start, busy } = useCheckout({ planId: pass?.planId, surface, box, onDone });

  useEffect(() => {
    let live = true;
    fetch("/api/billing/download-pass")
      .then((r) => (r.ok ? r.json() : null))
      .then((body: { pass?: unknown } | null) => {
        if (!live || !body || !isPassCta(body.pass)) return;
        setPass(body.pass);
        sendActivity({ kind: "surface_viewed", surface: "download_pass", action: "shown", box });
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [box]);

  if (!pass) return null;

  const onBuy = () => {
    sendActivity({ kind: "surface_viewed", surface: "download_pass", action: "tap", box });
    void start();
  };

  return (
    <div className="space-y-2 rounded-md border border-brand-accent/30 bg-brand-accent/5 p-3 font-sans text-sm">
      <p className="font-semibold text-foreground">Just need papers for a few days?</p>
      <p className="text-muted-foreground">
        {pass.label}: download papers, answer keys and sheets as PDFs for {pass.length}. {pass.price}, paid once.
      </p>
      <Button variant="outline" className="w-full" onClick={onBuy} disabled={busy}>
        {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        {busy ? "Opening checkout…" : `Get ${pass.length} of downloads for ${pass.price}`}
      </Button>
    </div>
  );
}
