"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Download,
  FileText,
  Key,
  Presentation,
  Table,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { Filters } from "@/lib/questions/filters";
import LanguageSwitch from "@/components/i18n/LanguageSwitch";
import { altLangName, type AltLang } from "@/lib/i18n/bilingual";
import { useQuestionLang } from "@/lib/i18n/useQuestionLang";
import { useCart } from "@/lib/cart/CartProvider";
import type { PassCta } from "@/lib/billing/plans";
import { resolveExportAccess, type PaperFormat } from "@/lib/export/access";
import { paperFormatFor, readStaffFormat, STAFF_FORMAT_KEY } from "@/lib/export/staffFormat";
import { extensionForContentType } from "@/lib/export/fileType";
import { useMobilePrompt } from "@/lib/profile/MobilePromptProvider";
import { trackFunnel, trackFunnelOnce } from "@/lib/analytics/trackFunnel";
import { sendActivityOnce } from "@/lib/activity/clientBeacon";
import { pricingHref } from "@/lib/billing/checkoutReturn";
import { gatePriceLine, selectionTitle } from "@/lib/billing/gateCopy";
import { offerLine, offerTitle } from "@/lib/billing/offerCopy";
import { downloadBoxStep, overCapCopy } from "@/lib/export/downloadBoxStep";
import type { DownloadBox } from "@/lib/activity/clientEvents";
import PassOffer from "./PassOffer";
import { usePaperHeader } from "@/components/papers/usePaperHeader";
import PaperHeaderSwitch from "@/components/papers/PaperHeaderSwitch";
import { useWelcomeAfterBox } from "@/components/auth/useWelcomeAfterBox";
import RoleQuestion from "@/components/profile/RoleQuestion";
import StudyMomentPrompt from "@/components/feedback/StudyMomentPrompt";
import FirstQuestionCard from "@/components/firstQuestion/FirstQuestionCard";
import { downloadRef } from "@/lib/feedback/studyMoments";

type Mode = "filters" | "cart";
type Kind = "paper" | "key" | "tags" | "ppt";

// Per-kind download metadata: filename prefix, extension, success-toast label.
// The paper and key extension here is Word's; a PDF download overrides it.
const KIND_META: Record<Kind, { prefix: string; ext: string; label: string }> = {
  paper: { prefix: "QP", ext: "docx", label: "Question Paper" },
  key: { prefix: "Answers", ext: "docx", label: "Answer Key" },
  tags: { prefix: "Tags", ext: "xlsx", label: "Tagged sheet" },
  ppt: { prefix: "Slides", ext: "pptx", label: "Slides" },
};

export default function DownloadDialog({
  filters,
  totalCount,
  /** When opened from the cart panel, default to cart mode and disable mode-toggle. */
  initialMode,
  /** External open control — used by CartPanel which has its own button. */
  externalOpen,
  onExternalOpenChange,
  hideTrigger,
  /** Signed-in (any account). Alone it unlocks nothing; see resolveExportAccess. */
  isSignedIn = false,
  /** Org staff (ADMIN/TEACHER) — additionally unlocks the tagged sheet. */
  isStaff = false,
  /** Active Premium Pass — unlocks the paper + key (not slides or the sheet). */
  hasDownloadPass = false,
  /** Signed-in account that has not used its one free download (2026-10-04). */
  freeDownloadLeft = false,
  /** The pass on sale that unlocks downloads; null = none on sale, so no CTA. */
  downloadPass = null,
  /** The filtered exam's second print language (MPSC Marathi, SSC Hindi): offer a print language. */
  altLang = null,
  /** Which box this is, for the paywall events: /browse's, a PYQs chapter page's, or the site-wide cart's (2026-12-04). */
  box = "browse",
  /** Said instead of the filters line when the selection is over the cap (the chapter page names its year buttons). */
  overCapHint,
  /**
   * Ask again who is looking, after a sign-in, a payment or the free download.
   * Default: re-render the server page (/browse). A box on a CACHED page
   * passes its own, since a refresh re-serves the same copy.
   */
  onRecheck,
}: {
  filters: Filters;
  totalCount: number;
  initialMode?: Mode;
  externalOpen?: boolean;
  onExternalOpenChange?: (open: boolean) => void;
  hideTrigger?: boolean;
  isSignedIn?: boolean;
  isStaff?: boolean;
  hasDownloadPass?: boolean;
  freeDownloadLeft?: boolean;
  downloadPass?: PassCta | null;
  altLang?: AltLang | null;
  box?: Extract<DownloadBox, "browse" | "pyqs" | "cart">;
  overCapHint?: string;
  onRecheck?: () => void;
}) {
  // Paper + key need org staff or the pass; anyone else sees the pass offer
  // instead — derived from the same gate the API enforces. `who` is typed so a
  // renamed gate input fails to compile here rather than silently reading false.
  const who: Omit<Parameters<typeof resolveExportAccess>[0], "kind"> = {
    isSignedIn,
    isStaff,
    hasDownloadPass,
    freeDownloadLeft: isSignedIn ? freeDownloadLeft : undefined,
  };
  const paperAccess = resolveExportAccess({ kind: "paper", ...who });
  // PDF for everyone without staff access; institute staff choose Word (the
  // default, which they edit) or PDF, remembered on this browser
  // (lib/export/staffFormat). The same rule the route applies, so the saved
  // file's extension matches its bytes.
  const [staffChoice, setStaffChoice] = useState<PaperFormat>("docx");
  const paperFormat = paperFormatFor({
    granted: (paperAccess.allowed && paperAccess.format) || "docx",
    isStaff,
    choice: staffChoice,
  });
  const chooseStaffFormat = (f: PaperFormat) => {
    setStaffChoice(f);
    try {
      window.localStorage.setItem(STAFF_FORMAT_KEY, f);
    } catch {
      // Storage blocked (private mode): the choice lasts until the box closes.
    }
  };
  // On the one free download: the download view says so, offers the pass, and
  // a finished download refreshes the page so the box moves to the offer.
  const onFree = paperAccess.allowed && paperAccess.free === true;
  const router = useRouter();
  // "Get Premium Pass" tapped from the free download's line: show the offer.
  const [wantPass, setWantPass] = useState(false);
  const showDownloadView = paperAccess.allowed && !wantPass;
  const canDownload = paperAccess.allowed;
  const canTags = resolveExportAccess({ kind: "tags", ...who }).allowed;
  const canSlides = resolveExportAccess({ kind: "ppt", ...who }).allowed;
  const [internalOpen, setInternalOpen] = useState(false);
  const open = externalOpen ?? internalOpen;
  useWelcomeAfterBox(open);
  // Read the remembered Word/PDF choice when a staff member opens the box: after
  // mount, because localStorage does not exist on the server.
  useEffect(() => {
    if (!open || !isStaff) return;
    try {
      setStaffChoice(readStaffFormat(window.localStorage.getItem(STAFF_FORMAT_KEY)));
    } catch {
      // Storage blocked: stay on Word.
    }
  }, [open, isStaff]);
  const setOpen = (v: boolean) => {
    if (onExternalOpenChange) onExternalOpenChange(v);
    else setInternalOpen(v);
  };

  const paperHeader = usePaperHeader(open && isStaff);
  const cart = useCart();
  const mobilePrompt = useMobilePrompt();
  const [mode, setMode] = useState<Mode>(initialMode ?? "filters");
  // This page with its filters, so a teacher lands back on the same selection
  // after buying the pass. Read from the browser (not useSearchParams, which
  // would bail /browse's static prerender); the dialog only renders on a click.
  const [here, setHere] = useState<string | undefined>(undefined);
  useEffect(() => {
    setHere(window.location.pathname + window.location.search);
  }, []);

  const [title, setTitle] = useState("PYQ Vault Export");
  const [includeSolutions, setIncludeSolutions] = useState(true);
  const [groupBySubtopic, setGroupBySubtopic] = useState(false);
  const [includeSourceTag, setIncludeSourceTag] = useState(false);
  // Shared with the cards: a teacher reading in Marathi prints in Marathi.
  const [lang, setLang] = useQuestionLang(altLang);
  const [busyKind, setBusyKind] = useState<Kind | null>(null);
  // A file was saved in this dialog: "How was this paper?" may show (0314).
  const [downloaded, setDownloaded] = useState(false);
  // A new account's first question is on screen (experiment first-question).
  const [firstShown, setFirstShown] = useState(false);
  // Bought in this box: the refreshed page grants the pass, and the download
  // view says so once, so the buyer knows the next tap is a file.
  const [justBought, setJustBought] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filterCount = totalCount;
  const cartCount = cart.count;
  const activeCount = mode === "cart" ? cartCount : filterCount;
  const overCap = activeCount > 200;
  const busy = busyKind !== null;
  // Which step the box shows. Over the cap, nobody is asked to sign in or pay
  // for a paper that cannot be made (2026-10-12, lib/export/downloadBoxStep).
  const step = downloadBoxStep({ canDownload, wantPass, count: activeCount, passOnSale: downloadPass !== null });
  const overCapBase = overCapCopy(mode, activeCount);
  const overCapText = mode === "filters" && overCapHint ? { ...overCapBase, body: overCapHint } : overCapBase;

  // The download gate was seen: the denominator for pass clicks, counted only
  // when the offer is really shown. The event names still say "teacher" (the
  // gate's name until 2026-10-01) so the series stays continuous. `mode` splits
  // a visitor who assembled a CART (wanted a paper) from one who opened it from
  // FILTERS (may only have been looking).
  useEffect(() => {
    if (!open || step !== "offer") return;
    trackFunnelOnce("teacher_gate_shown", mode, { signedIn: isSignedIn, mode });
    if (isSignedIn)
      sendActivityOnce(`teacher_gate:${mode}`, { kind: "paywall_event", step: "shown", gate: "teacher", box });
  }, [open, step, mode, isSignedIn, box]);

  // What a signed-in student met in the download view: a paper they can take,
  // or the cap's greyed-out buttons. Tells "left" apart from "was stopped".
  useEffect(() => {
    if (!open || !isSignedIn || step !== "download") return;
    const surface = overCap ? "download_box_over_cap" : "download_box";
    sendActivityOnce(surface, { kind: "surface_viewed", surface });
  }, [open, isSignedIn, step, overCap]);

  async function onDownload(kind: Kind) {
    setBusyKind(kind);
    setError(null);
    try {
      const exportOptions = {
        title,
        includeSolutions,
        groupBySubtopic,
        includeSourceTag,
        ...(altLang ? { lang } : {}),
        // Staff's Word/PDF choice; the route honours it for staff only.
        ...(isStaff && (kind === "paper" || kind === "key") ? { format: paperFormat, paperHeader: paperHeader.on } : {}),
      };
      const body =
        mode === "cart"
          ? { kind, questionIds: cart.ids, options: exportOptions }
          : { kind, filters, options: exportOptions };
      const res = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as {
          error?: string;
          retryAfter?: number;
        };
        const msg =
          res.status === 429 && json.retryAfter
            ? `Too many downloads. Try again in ${formatRetry(json.retryAfter)}.`
            : json.error ?? `Download failed (${res.status})`;
        setError(msg);
        toast.error(msg);
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const meta = KIND_META[kind];
      // From what the server sent: a PDF that failed to print arrives as Word.
      const ext = extensionForContentType(
        res.headers.get("Content-Type"),
        kind === "paper" || kind === "key" ? paperFormat : meta.ext
      );
      const a = document.createElement("a");
      a.href = url;
      a.download = `${meta.prefix}_${sanitize(title)}.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success(`${meta.label} downloaded`);
      setDownloaded(true);
      if (onFree) {
        trackFunnel("free_download_used", { kind });
        if (onRecheck) onRecheck();
        else router.refresh();
      }
      // Value moment: nudge a signed-in student with no mobile on file to add it.
      mobilePrompt.requestPrompt("download");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Download failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setBusyKind(null);
    }
  }

  const cartAvailable = cart.hydrated && cartCount > 0;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {!hideTrigger && (
        <DialogTrigger asChild>
          {/* Filled only once an exam is chosen (or for staff): on the bare
              page it was the loudest control, offering a student 1,15,604
              questions in one file before they had seen one (2026-11-02). */}
          <Button
            variant={isStaff || filters.examId ? "brand" : "outline"}
            disabled={filterCount === 0}
            className="w-full sm:w-auto"
          >
            <Download className="h-4 w-4" aria-hidden />
            Download
            {filterCount > 0 && (isStaff || filters.examId) && (
              <span className="ml-1 text-brand-foreground/80">
                · {filterCount.toLocaleString("en-IN")}
              </span>
            )}
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className="flex max-h-[90dvh] flex-col gap-0 p-0 sm:max-w-xl">
        <DialogHeader className="px-6 pt-6">
          <DialogTitle>
            {step === "over_cap"
              ? overCapText.title
              : showDownloadView
              ? `Download ${activeCount} question${activeCount === 1 ? "" : "s"}`
              : downloadPass
              ? isSignedIn
                ? offerTitle(box, activeCount)
                : selectionTitle(activeCount)
              : "Download papers with the pass"}
          </DialogTitle>
          <DialogDescription>
            {step === "over_cap" ? (
              overCapText.body
            ) : showDownloadView && paperFormat === "pdf" ? (
              isStaff
                ? "PDF files: the Question Paper and the Answer Key in two columns on A4, laid out like the Word file."
                : "PDF files: the Question Paper and the Answer Key, set in one column so they read well on a phone and print cleanly."
            ) : showDownloadView ? (
              <>
                Word files: Question Paper and Answer Key (0.5″ margins, 2
                columns, Cambria 10pt)
                {canSlides
                  ? ", plus a PowerPoint deck (.pptx), one question per slide for projecting in class"
                  : ""}
                {canTags
                  ? ", and a tagged sheet (.xlsx) for nda-tracker, numbered to match the paper."
                  : "."}
              </>
            ) : downloadPass ? (
              !isSignedIn
                ? "The Question Paper and its Answer Key."
                : offerLine(box)
            ) : (
              "Downloading question papers needs a pass."
            )}
          </DialogDescription>
        </DialogHeader>

        {step === "over_cap" ? (
          <DialogFooter className="shrink-0 border-t bg-background px-6 py-4">
            <Button variant="brand" className="w-full sm:w-auto" onClick={() => setOpen(false)}>
              Got it
            </Button>
          </DialogFooter>
        ) : !showDownloadView ? (
          downloadPass ? (
            <PassOffer
              pass={downloadPass}
              isSignedIn={isSignedIn}
              freeAfterSignIn={!isSignedIn}
              returnTo={here}
              mode={mode}
              box={box}
              onCancel={() => setOpen(false)}
              onBought={() => {
                setJustBought(true);
                onRecheck?.();
              }}
              onSignedIn={onRecheck}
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
          )
        ) : (
        // min-h-0: a flex item's default min-height:auto refuses to shrink below
        // its content, so without it the body never clips, the dialog blows past
        // max-h-[90dvh], and the footer overlaps the last control.
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-4">
          {/* One question on day one (lib/firstQuestion/rules): the first
              question of what was downloaded, for half of new accounts. */}
          {downloaded && isSignedIn && !isStaff && (
            <FirstQuestionCard
              request={mode === "cart" ? { place: "download", questionIds: cart.ids } : { place: "download", filters }}
              variant="set"
              onShown={() => setFirstShown(true)}
            />
          )}
          {justBought && (
            <p role="status" className="rounded-md border border-brand-accent/30 bg-brand-accent/5 p-3 text-sm">
              Pass active. Choose your files below.
            </p>
          )}
          {onFree && downloadPass && (
            <div className="space-y-2 rounded-md border border-brand-accent/30 bg-brand-accent/5 p-3 text-sm">
              <p>
                <strong>Your first paper is free:</strong> the Question Paper and its Answer Key, both files.
              </p>
              <p className="text-muted-foreground">
                After that, every paper with its key comes with {downloadPass.label}: {gatePriceLine(downloadPass)}.
              </p>
            </div>
          )}
          {cartAvailable && (
            <div
              role="group"
              aria-label="Question source"
              className="inline-flex w-full rounded-md border border-input bg-background p-0.5"
            >
              <ModeButton
                active={mode === "filters"}
                onClick={() => setMode("filters")}
                disabled={busy || filterCount === 0}
                label="Current filters"
                count={filterCount}
              />
              <ModeButton
                active={mode === "cart"}
                onClick={() => setMode("cart")}
                disabled={busy}
                label="Selected"
                count={cartCount}
              />
            </div>
          )}
          {overCap && (
            <div
              className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
              role="alert"
            >
              Too many questions for one export (cap is 200).{" "}
              {mode === "cart"
                ? "Remove some from your selection, then try again."
                : overCapHint ?? "Add a chapter or subtopic filter, then try again."}
            </div>
          )}
          {isStaff && (
            <div className="space-y-1.5">
              <p id="export-file-type" className="text-sm font-medium">
                File type
              </p>
              <div
                role="radiogroup"
                aria-labelledby="export-file-type"
                className="inline-flex rounded-md border bg-background p-0.5"
              >
                {(
                  [
                    ["docx", "Word"],
                    ["pdf", "PDF"],
                  ] as const
                ).map(([f, label]) => (
                  <button
                    key={f}
                    type="button"
                    role="radio"
                    aria-checked={staffChoice === f}
                    onClick={() => chooseStaffFormat(f)}
                    disabled={busy}
                    className={cn(
                      "h-8 rounded px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:opacity-50",
                      staffChoice === f
                        ? "bg-brand text-brand-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <PaperHeaderSwitch header={paperHeader} disabled={busy} />
          <div className="space-y-1.5">
            <Label htmlFor="export-title">Document title</Label>
            <Input
              id="export-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={busy}
            />
          </div>
          {altLang && (
            <div className="space-y-1.5">
              <p className="text-sm font-medium">Print language</p>
              <LanguageSwitch value={lang} onChange={setLang} alt={altLang} />
              <p className="text-xs text-muted-foreground">
                Question Paper and Answer Key. &ldquo;Both&rdquo; prints {altLangName(altLang)} above English, as the
                paper does.
              </p>
            </div>
          )}
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={includeSolutions}
              onChange={(e) => setIncludeSolutions(e.target.checked)}
              disabled={busy}
              className="h-4 w-4"
            />
            <span>Include solutions in the Answer Key</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={groupBySubtopic}
              onChange={(e) => setGroupBySubtopic(e.target.checked)}
              disabled={busy}
              className="h-4 w-4"
            />
            <span>Group by subtopic (section headings)</span>
          </label>
          <label className="flex cursor-pointer items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={includeSourceTag}
              onChange={(e) => setIncludeSourceTag(e.target.checked)}
              disabled={busy}
              className="mt-0.5 h-4 w-4"
            />
            <span>
              Cite the source after each question in the Question Paper
              <span className="block text-xs text-muted-foreground">
                e.g. [JEE Mains 2016]. Practice questions are left untagged.
              </span>
            </span>
          </label>
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
        </div>
        )}

        {/* Not sticky: the footer sits OUTSIDE the scrolling body, so it is
            always visible anyway — and `sticky bottom-0` is what let it ride up
            over the content once the body stopped clipping. flex-wrap keeps the
            4 buttons inside the dialog instead of overflowing its left edge. */}
        {(showDownloadView || !downloadPass) && (
        <DialogFooter className="shrink-0 flex-col gap-2 border-t bg-background px-6 py-4 sm:flex-row sm:flex-wrap">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={busy}
            className="w-full sm:w-auto"
          >
            {busy ? "Working…" : canDownload ? "Done" : "Cancel"}
          </Button>
          {canDownload && (
            <>
              {canTags && (
                <Button
                  variant="outline"
                  onClick={() => onDownload("tags")}
                  disabled={busy || overCap || activeCount === 0}
                  className="w-full sm:w-auto"
                >
                  <Table className="h-4 w-4" aria-hidden />
                  {busyKind === "tags" ? "Generating…" : "Tagged sheet"}
                </Button>
              )}
              {canSlides && (
                <Button
                  variant="outline"
                  onClick={() => onDownload("ppt")}
                  disabled={busy || overCap || activeCount === 0}
                  className="w-full sm:w-auto"
                >
                  <Presentation className="h-4 w-4" aria-hidden />
                  {busyKind === "ppt" ? "Generating…" : "Slides"}
                </Button>
              )}
              <Button
                variant="outline"
                onClick={() => onDownload("key")}
                disabled={busy || overCap || activeCount === 0}
                className="w-full sm:w-auto"
              >
                <Key className="h-4 w-4" aria-hidden />
                {busyKind === "key" ? "Generating…" : "Answer Key"}
              </Button>
              <Button
                variant="brand"
                onClick={() => onDownload("paper")}
                disabled={busy || overCap || activeCount === 0}
                className="w-full sm:w-auto"
              >
                <FileText className="h-4 w-4" aria-hidden />
                {busyKind === "paper" ? "Generating…" : "Question Paper"}
              </Button>
            </>
          )}
        </DialogFooter>
        )}
        {/* Under the buttons, in the download view only (lib/profile/userRole). */}
        {showDownloadView && step === "download" && (
          <RoleQuestion box={box} enabled={isSignedIn && !isStaff} className="shrink-0" />
        )}
        {/* "How was this?" (0314): after a file is saved, one prompt a day at most. */}
        {downloaded && !firstShown && (
          <StudyMomentPrompt
            moment="download"
            item={downloadRef("browse", title)}
            question="How was this paper?"
            className="mx-6 mb-4 shrink-0"
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function ModeButton({
  active,
  onClick,
  disabled,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  disabled: boolean;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={cn(
        "flex flex-1 items-center justify-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50",
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <span>{label}</span>
      <span className="tabular-nums opacity-80">· {count.toLocaleString("en-IN")}</span>
    </button>
  );
}

function sanitize(s: string): string {
  return s.replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "_") || "export";
}

function formatRetry(seconds: number): string {
  if (seconds < 90) return `${seconds} seconds`;
  const minutes = Math.ceil(seconds / 60);
  if (minutes < 60) return `${minutes} minutes`;
  const hours = Math.ceil(minutes / 60);
  return `${hours} hour${hours === 1 ? "" : "s"}`;
}
