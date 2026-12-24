"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { resolveExportAccess } from "@/lib/export/access";
import { filenameFromDisposition } from "@/lib/export/fileType";
import { useMobilePrompt } from "@/lib/profile/MobilePromptProvider";
import { trackFunnel, trackFunnelOnce } from "@/lib/analytics/trackFunnel";
import { sendActivityOnce } from "@/lib/activity/clientBeacon";
import { pricingHref } from "@/lib/billing/checkoutReturn";
import { gatePriceLine } from "@/lib/billing/gateCopy";
import { offerLine, offerTitle } from "@/lib/billing/offerCopy";
import type { ExportViewerAccess } from "@/lib/export/viewerAccess";
import PassOffer from "@/app/browse/PassOffer";
import { useWelcomeAfterBox } from "@/components/auth/useWelcomeAfterBox";
import RoleQuestion from "@/components/profile/RoleQuestion";
import type { CheckoutSurface } from "@/components/billing/useCheckout";
import StudyMomentPrompt from "@/components/feedback/StudyMomentPrompt";
import { downloadRef } from "@/lib/feedback/studyMoments";

/**
 * A chapter sheet's PDF download box: the /notes formula sheet (2026-10-10)
 * and the /board revision sheet (2026-11-03) are the same box with their own
 * words, endpoint and gate kind.
 *
 * The same gate as the past-paper box: pass holders and institute staff get
 * the file at once; on a formula sheet a signed-in account gets ONE free
 * sheet; everyone else meets the pass offer, sold in place. The pages are
 * cached, so the box cannot be told who is looking: it asks
 * /api/export/access when opened, and again after a sign-in or a payment.
 */
export type SheetDownloadProps = {
  /** The gate kind, the download box and the pass offer's mode. */
  kind: "formula" | "revision";
  /** Query string for /api/export/access ("?formula=<route>/<chapter>"), or "" for none. */
  accessQuery: string;
  endpoint: string;
  body: Record<string, string>;
  fallbackFilename: string;
  buttonLabel: string;
  icon: LucideIcon;
  /** "<chapter> formula sheet": the title once the file can be had. */
  readyTitle: string;
  /** The title when no pass is on sale to a signed-in viewer. */
  lockedTitle: string;
  /** "Downloading formula sheets needs a pass." */
  noPassLine: string;
  /** What the sheet holds, before the box knows who is looking. */
  summary: string;
  /** "One A4 PDF: ...": the line once the file can be had. */
  readyLine: string;
  /** What the file is, above the download button. */
  note: string;
  /** "formula sheet": names the free first copy (formula sheets only). */
  noun: string;
  successToast: string;
  surface: CheckoutSurface;
  /** The button's look. Default the blue outline the board and formula pages
   *  use; the notes chapter page asks for the plain outline (2026-12-24). */
  buttonVariant?: "brandOutline" | "outline";
  /** Extra classes for the button (the notes chapter page sizes it to its row). */
  buttonClassName?: string;
};

export default function SheetDownload({
  kind,
  accessQuery,
  endpoint,
  body,
  fallbackFilename,
  buttonLabel,
  icon: Icon,
  readyTitle,
  lockedTitle,
  noPassLine,
  summary,
  readyLine,
  note,
  noun,
  successToast,
  surface,
  buttonVariant = "brandOutline",
  buttonClassName,
}: SheetDownloadProps) {
  const [open, setOpen] = useState(false);
  useWelcomeAfterBox(open);
  const [access, setAccess] = useState<ExportViewerAccess | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [wantPass, setWantPass] = useState(false);
  // A file was saved in this dialog: "How was this sheet?" may show (0314).
  const [downloaded, setDownloaded] = useState(false);
  const [justBought, setJustBought] = useState(false);
  const [busy, setBusy] = useState(false);
  const [here, setHere] = useState<string | undefined>(undefined);
  const mobilePrompt = useMobilePrompt();

  const loadAccess = useCallback(async () => {
    setLoadFailed(false);
    try {
      const res = await fetch(`/api/export/access${accessQuery}`, { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      setAccess((await res.json()) as ExportViewerAccess);
    } catch {
      setLoadFailed(true);
    }
  }, [accessQuery]);

  useEffect(() => {
    if (!open) return;
    setHere(window.location.pathname);
    void loadAccess();
  }, [open, loadAccess]);

  const signedIn = access?.signedIn ?? false;
  const sheetAccess = access
    ? resolveExportAccess({
        kind,
        isSignedIn: access.signedIn,
        isStaff: access.isStaff,
        hasDownloadPass: access.hasDownloadPass,
        freeDownloadLeft: access.signedIn ? access.freeDownloadLeft : undefined,
      })
    : null;
  const canDownload = sheetAccess?.allowed === true;
  const onFree = sheetAccess?.allowed === true && sheetAccess.free === true;
  const showDownloadView = canDownload && !wantPass;
  const pass = access?.pass ?? null;

  // The download gate was seen: the denominator for pass sales from this box.
  useEffect(() => {
    if (!open || !access || canDownload) return;
    trackFunnelOnce("teacher_gate_shown", kind, { signedIn, mode: kind });
    if (signedIn)
      sendActivityOnce(`teacher_gate:${kind}`, { kind: "paywall_event", step: "shown", gate: "teacher", box: kind });
  }, [open, access, canDownload, signedIn, kind]);

  const onBought = useCallback(() => {
    setJustBought(true);
    setWantPass(false);
    void loadAccess();
  }, [loadAccess]);

  async function onDownload() {
    setBusy(true);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        toast.error(json.error ?? `Download failed (${res.status})`);
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filenameFromDisposition(res.headers.get("Content-Disposition"), fallbackFilename);
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success(successToast);
      setDownloaded(true);
      if (onFree) {
        trackFunnel("free_download_used", { kind });
        void loadAccess();
      }
      mobilePrompt.requestPrompt("download");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Download failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) {
          setWantPass(false);
          setJustBought(false);
        }
      }}
    >
      <DialogTrigger asChild>
        {/* Literal variants, so the design ratchet still counts the retired blue
            outline the board and formula pages keep (scripts/lib/designRatchet.ts). */}
        {buttonVariant === "outline" ? (
          <Button variant="outline" className={buttonClassName}>
            <Icon className="h-4 w-4" aria-hidden />
            {buttonLabel}
          </Button>
        ) : (
          <Button variant="brandOutline" className={buttonClassName}>
            <Icon className="h-4 w-4" aria-hidden />
            {buttonLabel}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="flex max-h-[90dvh] flex-col gap-0 p-0 sm:max-w-lg">
        <DialogHeader className="px-6 pt-6">
          <DialogTitle>
            {showDownloadView || !access
              ? readyTitle
              : signedIn && pass
                ? offerTitle(kind)
                : lockedTitle}
          </DialogTitle>
          <DialogDescription>
            {!access
              ? summary
              : showDownloadView
                ? readyLine
                : pass
                  ? !signedIn
                    ? summary
                    : offerLine(kind)
                  : noPassLine}
          </DialogDescription>
        </DialogHeader>

        {!access ? (
          <div className="flex min-h-[120px] items-center justify-center px-6 py-4 text-sm text-muted-foreground">
            {loadFailed ? (
              <div className="space-y-3 text-center">
                <p>Couldn&apos;t load your download options.</p>
                <Button variant="outline" size="sm" onClick={() => void loadAccess()}>
                  Try again
                </Button>
              </div>
            ) : (
              <Loader2 className="h-5 w-5 animate-spin" aria-label="Loading" />
            )}
          </div>
        ) : showDownloadView ? (
          <>
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-4 text-sm">
              {justBought && (
                <p role="status" className="rounded-md border border-brand-accent/30 bg-brand-accent/5 p-3">
                  Pass active. Your sheet is ready below.
                </p>
              )}
              {onFree && pass && (
                <div className="space-y-2 rounded-md border border-brand-accent/30 bg-brand-accent/5 p-3">
                  <p>
                    <strong>Your first {noun} is free.</strong> This chapter&apos;s sheet stays yours to
                    download again.
                  </p>
                  <p className="text-muted-foreground">
                    After that, every chapter&apos;s sheet comes with {pass.label}: {gatePriceLine(pass)}.
                  </p>
                </div>
              )}
              <p className="text-muted-foreground">{note}</p>
            </div>
            <DialogFooter className="shrink-0 flex-col gap-2 border-t bg-background px-6 py-4 sm:flex-row">
              <Button variant="outline" onClick={() => setOpen(false)} disabled={busy} className="w-full sm:w-auto">
                {busy ? "Working…" : "Done"}
              </Button>
              <Button variant="brand" onClick={onDownload} disabled={busy} className="w-full sm:w-auto">
                <Icon className="h-4 w-4" aria-hidden />
                {busy ? "Preparing…" : "Download PDF"}
              </Button>
            </DialogFooter>
            {/* Under the buttons, in the download view only (lib/profile/userRole). */}
            <RoleQuestion box={kind} enabled={signedIn && !access?.isStaff} className="shrink-0" />
            {/* "How was this?" (0314): after a file is saved, one prompt a day at most. */}
            {downloaded && (
              <StudyMomentPrompt
                moment="download"
                item={downloadRef("sheet", fallbackFilename)}
                question="How was this sheet?"
                className="mx-6 mb-4 shrink-0"
              />
            )}
          </>
        ) : pass ? (
          <PassOffer
            pass={pass}
            isSignedIn={signedIn}
            freeAfterSignIn={!signedIn}
            returnTo={here}
            mode={kind}
            surface={surface}
            box={kind}
            onCancel={() => setOpen(false)}
            onBought={onBought}
            onSignedIn={loadAccess}
          />
        ) : (
          <div className="flex-1 space-y-3 overflow-y-auto px-6 py-4 text-sm text-muted-foreground">
            <p>
              See{" "}
              <Link href={pricingHref(null, here)} className="font-medium text-foreground underline">
                pricing
              </Link>{" "}
              for what is on sale.
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
