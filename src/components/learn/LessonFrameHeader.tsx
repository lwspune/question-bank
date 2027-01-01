"use client";

import type { ReactNode } from "react";
import { Minimize2, X } from "lucide-react";

/**
 * The slim header of a lesson that fills the screen (2026-12-24): its title, its place in the
 * course chapter, and the way out. Shared by the slides (LessonStage) and the video (LessonVideo).
 */
export function LessonFrameHeader({
  title,
  line,
  edgeToEdge,
  closes,
  onLeave,
  children,
}: {
  title: string;
  line: string;
  /** Meets the screen's top edge, so it keeps clear of the notch. */
  edgeToEdge: boolean;
  /** In V the button closes the lesson; on its page it leaves full screen. */
  closes: boolean;
  onLeave: () => void;
  /** The slides' progress strip, on the header's edge. */
  children?: ReactNode;
}) {
  return (
    <header className={`relative flex items-center gap-3 border-b px-4 py-1.5 ${edgeToEdge ? "pt-[max(0.375rem,env(safe-area-inset-top))]" : ""}`}>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{title}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{line}</p>
      </div>
      <button
        type="button"
        onClick={onLeave}
        className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={closes ? "Close the lesson" : "Exit full screen"}
      >
        {closes ? <X className="h-4 w-4" aria-hidden="true" /> : <Minimize2 className="h-4 w-4" aria-hidden="true" />}
        {/* A word on every screen (2026-12-24): on a phone the icon alone did not read as a way out. */}
        {closes ? (
          <span>Close</span>
        ) : (
          <>
            <span className="sm:hidden">Exit</span>
            <span className="hidden sm:inline">Exit full screen</span>
          </>
        )}
      </button>
      {children}
    </header>
  );
}
