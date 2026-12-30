"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, ExternalLink, Loader2 } from "lucide-react";
import { practiceGateState } from "@/lib/notes/access";
import { useSignedIn } from "@/components/auth/useSignedIn";
import { useIsInAppBrowser } from "@/components/browser/useIsInAppBrowser";
import { handoutDownloadHref } from "@/lib/notes/handoutDownload";
import { notesText } from "@/lib/notes/notesText";
import type { NotesLang } from "@/lib/notes/translation";
import { sendActivity } from "@/lib/activity/clientBeacon";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// An outlined button in every state (DESIGN_SPEC.md Rules 1 and 11, 2026-12-24):
// the chapter page's one filled button is the way into topic 1, and the
// sign-in ask comes after the tap, not on the button.
const BUTTON = cn(buttonVariants({ variant: "outline" }), "h-11 w-full gap-2");

/**
 * "Download PDF" button on a /notes chapter landing.
 *
 * Client-gated (not server-gated) for the same reason PracticeGate is: reading
 * the session on the server would make every chapter landing dynamic and undo
 * its ISR caching. Like that gate, this is a CONVERSION NUDGE over public
 * content, not a security boundary — the notes themselves are free and
 * indexed, and /notes/print/… stays reachable. The sign-in ask buys us the
 * teacher/student identity, it does not withhold the material.
 *
 * While auth resolves we render a neutral skeleton rather than either state,
 * so a signed-in teacher never sees a flash of the sign-in prompt.
 *
 * A tap records a handout_request with the chapter and says "Preparing your
 * PDF…" until the handout replaces the page (2026-10-16): on a budget phone a
 * maths-heavy handout took long enough that a silent button read as broken,
 * and a student tapped it seven times. Requests beside handout opens, per
 * chapter, count the downloads that never arrived.
 */
export default function NotesHandoutLink({
  href,
  chapterName,
  chapter,
  lang = "en",
}: {
  href: string;
  chapterName: string;
  /** "subjectRoute/chapterSlug", recorded with the tap. */
  chapter: string;
  lang?: NotesLang;
}) {
  const t = notesText(lang);
  const { signedIn, loading } = useSignedIn();
  const state = practiceGateState({ signedIn, loading });
  const pathname = usePathname();
  const inApp = useIsInAppBrowser();
  const [showTip, setShowTip] = useState(false);
  const [preparing, setPreparing] = useState(false);

  if (state === "loading") {
    return <div aria-hidden className="h-11 w-full animate-pulse rounded-control bg-muted" />;
  }

  if (state === "locked") {
    return (
      <Link
        href={`/login?next=${encodeURIComponent(pathname)}`}
        aria-label={lang === "en" ? `Download the ${chapterName} notes as a PDF (sign in first)` : undefined}
        className={BUTTON}
      >
        <Download className="h-4 w-4" aria-hidden />
        {t.pdfButton}
      </Link>
    );
  }

  // In-app browsers (WhatsApp, Instagram, the Google app…) ignore the print
  // call behind "Save as PDF", so the button would do nothing there. Say so,
  // and say how to get out, instead of offering a dead control.
  if (inApp) {
    return (
      <div className="w-full space-y-2">
        <button
          type="button"
          onClick={() => setShowTip((v) => !v)}
          aria-expanded={showTip}
          className={BUTTON}
        >
          <ExternalLink className="h-4 w-4" aria-hidden />
          {t.openInChrome}
        </button>
        {showTip && (
          <p className="max-w-sm text-xs text-muted-foreground">
            {t.openInChromeTip}
          </p>
        )}
      </div>
    );
  }

  return (
    // No prefetch: a handout's payload runs to megabytes (one KaTeX-heavy
    // chapter is 13 MB of HTML) and the route builds on first visit, so a
    // prefetch would download it — and build it — for every chapter view.
    <Link
      href={handoutDownloadHref(href)}
      prefetch={false}
      onClick={() => {
        if (!preparing) sendActivity({ kind: "surface_viewed", surface: "handout_request", chapter });
        setPreparing(true);
      }}
      aria-busy={preparing}
      aria-label={
        lang !== "en"
          ? undefined
          : preparing
          ? `Preparing the ${chapterName} notes PDF`
          : `Download the ${chapterName} notes as a printable PDF`
      }
      className={BUTTON}
    >
      {preparing ? (
        <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden />
      ) : (
        <Download className="h-4 w-4" aria-hidden />
      )}
      {preparing ? t.pdfPreparing : t.pdfButton}
    </Link>
  );
}
