"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import DownloadDialog from "@/app/browse/DownloadDialog";
import { EMPTY_FILTERS, type Filters } from "@/lib/questions/filters";
import { EXPORT_CAP } from "@/lib/export/downloadBoxStep";
import type { ExportViewerAccess } from "@/lib/export/viewerAccess";
import type { AltLang } from "@/lib/i18n/bilingual";

/**
 * A PYQs chapter page's Download (2026-12-04): /browse's own download box
 * (DownloadDialog: same files, same free download, same pass offer and
 * checkout), for this chapter and the year button picked. Tagged box "pyqs"
 * so its offers read apart from /browse's or together with them.
 *
 * The page is cached for everyone, so the box asks /api/export/access who is
 * looking when tapped, and again after a sign-in, a payment or the free
 * download, as the past-paper box does.
 */
export default function ChapterDownload({
  examId,
  subjectId,
  chapterId,
  kind,
  years,
  count,
  hasYearButtons,
  altLang,
}: {
  examId: string;
  subjectId: string;
  chapterId: string;
  kind: "pyq" | "practice";
  /** The years picked; [] = every year. */
  years: number[];
  /** Questions in the view (the picked years). */
  count: number;
  hasYearButtons: boolean;
  altLang: AltLang | null;
}) {
  const [access, setAccess] = useState<ExportViewerAccess | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  async function readAccess(): Promise<void> {
    const res = await fetch("/api/export/access", { cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    setAccess((await res.json()) as ExportViewerAccess);
  }

  function recheck() {
    readAccess().catch((e) => console.error("chapter download: access re-check failed", e instanceof Error ? e.message : e));
  }

  async function start() {
    setBusy(true);
    try {
      await readAccess();
      setOpen(true);
    } catch (e) {
      console.error("chapter download: access read failed", e instanceof Error ? e.message : e);
      toast.error("Could not open the download. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  const filters: Filters = { ...EMPTY_FILTERS, examId, subjectId, chapterIds: [chapterId], pyqYears: years, kind };
  const n = count.toLocaleString("en-IN");
  const overCapHint = hasYearButtons
    ? `A paper can hold up to ${EXPORT_CAP} questions, and these years have ${n}. Pick fewer years below, then download.`
    : `A paper can hold up to ${EXPORT_CAP} questions, and this chapter has ${n}. Use More filters at the foot of this page to pick topics, then download.`;

  return (
    <>
      <Button type="button" variant="outline" size="sm" onClick={start} disabled={busy} className="min-h-10 shrink-0 rounded-full px-4">
        {busy ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden /> : <Download className="mr-1.5 h-4 w-4" aria-hidden />}
        Download
      </Button>
      {access && (
        <DownloadDialog
          filters={filters}
          totalCount={count}
          externalOpen={open}
          onExternalOpenChange={setOpen}
          hideTrigger
          isSignedIn={access.signedIn}
          isStaff={access.isStaff}
          hasDownloadPass={access.hasDownloadPass}
          freeDownloadLeft={access.freeDownloadLeft}
          downloadPass={access.pass}
          altLang={altLang}
          box="pyqs"
          overCapHint={overCapHint}
          onRecheck={recheck}
        />
      )}
    </>
  );
}
