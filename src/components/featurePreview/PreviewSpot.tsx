"use client";

import dynamic from "next/dynamic";
import type { RefObject } from "react";
import type { FeatureId } from "@/lib/featurePreview/catalog";
import type { PreviewPointer } from "./FeaturePreview";
import { useFeaturePreview, useSeenOnScreen } from "./useFeaturePreview";

// Loaded only once the claim route says show, so no page carries the popup or its clips otherwise.
const FeaturePreview = dynamic(() => import("./FeaturePreview"), { ssr: false });

/**
 * Where a feature's preview may open (lib/featurePreview, owner 2026-12-26).
 * Place it right under (or, with a "down" pointer, right above) the
 * feature it explains, and give it that feature's element as `anchorRef`:
 * it asks to show only once that element has been half on screen, so a list
 * opens it on the copy the student is looking at.
 *
 * `available`: the feature is there to be used (the Hint button drawn, the
 * fix line showing). `done`: the student has used it or moved on (the hint
 * opened, the question answered); the panel then goes without an event, as
 * the box's preview does when a reason is tapped.
 */
export default function PreviewSpot({
  feature,
  anchorRef,
  available = true,
  done = false,
  onGotIt,
  pointer,
  className,
}: {
  feature: FeatureId;
  anchorRef: RefObject<Element | null>;
  available?: boolean;
  done?: boolean;
  /** After Got it closes the panel: usually focus the feature. */
  onGotIt?: () => void;
  pointer?: PreviewPointer;
  className?: string;
}) {
  const seen = useSeenOnScreen(anchorRef, available && !done);
  const preview = useFeaturePreview(feature, available && !done && seen);
  if (!preview.show || done) return null;
  return (
    <FeaturePreview
      feature={feature}
      pointer={pointer}
      className={className}
      onGotIt={() => {
        preview.close("got_it");
        onGotIt?.();
      }}
      onClose={() => preview.close("closed")}
    />
  );
}

/** Focus the first control inside an element (Got it hands the student to the feature). */
export function focusIn(el: Element | null | undefined, selector = "button, a[href], textarea, input"): void {
  const target = el?.matches?.(selector) ? el : el?.querySelector(selector);
  if (target instanceof HTMLElement) target.focus();
}
