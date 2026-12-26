"use client";

import { useEffect, useRef, useState } from "react";
import { comeBackText, type ComeBack } from "@/lib/chat/comeBack";

/** How long the bubble stays before it goes (the offer stays in V's window, counted on V's button). */
const SHOW_MS = 12_000;
const FADE_MS = 500;

/**
 * V comes back (lib/chat/comeBack.ts, 2026-12-26), above V's button: V's
 * offer to try a question like one the student asked about, with Try one and
 * Not now. Drawn where V's celebration bubble is (VLauncher), so it inherits
 * V's placement and is never drawn while V's window is open.
 *
 * It never takes focus or blocks the page: only its two buttons catch a tap,
 * and it leaves on its own after SHOW_MS. Leaving on its own is not "Not now":
 * the offer still waits inside V, and the button's badge says so.
 */
export default function VComeBackBubble({
  offer,
  onTry,
  onLater,
  onGone,
}: {
  offer: ComeBack;
  onTry: () => void;
  onLater: () => void;
  /** It left on its own. */
  onGone: () => void;
}) {
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const goneRef = useRef(onGone);
  goneRef.current = onGone;

  useEffect(() => {
    timer.current = setTimeout(() => {
      setLeaving(true);
      timer.current = setTimeout(() => goneRef.current(), FADE_MS);
    }, SHOW_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none absolute bottom-full right-0 mb-3 w-[17rem] max-w-[calc(100vw-2rem)]">
      <div
        className={`relative rounded-xl border border-input bg-background p-3 text-sm shadow-lg ${
          leaving
            ? "motion-safe:animate-out motion-safe:fade-out motion-safe:slide-out-to-bottom-2 motion-safe:duration-500 motion-safe:fill-mode-forwards"
            : "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2"
        }`}
      >
        <div className="flex items-start gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static asset, as VSays */}
          <img src="/chat/v-talk.png" alt="" aria-hidden className="h-9 w-9 shrink-0 rounded-full" />
          <p className="leading-snug text-foreground">
            <span className="font-semibold text-brand-accent">V: </span>
            {comeBackText(offer)}
          </p>
        </div>
        <div className="mt-2.5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onLater}
            className="pointer-events-auto inline-flex min-h-9 items-center rounded-full border border-brand-accent/40 bg-card px-3 py-1 text-xs font-semibold text-brand-accent transition-colors hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Not now
          </button>
          <button
            type="button"
            onClick={onTry}
            className="pointer-events-auto inline-flex min-h-9 items-center rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Try one
          </button>
        </div>
        {/* The bubble's tail, pointing down at V. */}
        <span aria-hidden className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-b border-r border-input bg-background" />
      </div>
    </div>
  );
}
