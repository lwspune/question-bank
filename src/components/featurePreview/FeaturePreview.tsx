"use client";

import { useEffect, useId, type ComponentType } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sendActivityOnce } from "@/lib/activity/clientBeacon";
import { featureEntry, type FeatureId } from "@/lib/featurePreview/catalog";
import AskBoxClip from "./clips/AskBoxClip";

/** Each feature's clip. A feature in the catalog without one fails to compile here. */
const CLIPS: Record<FeatureId, ComponentType> = {
  ask_box: AskBoxClip,
};

/**
 * The feature preview popup (owner, 2026-12-26; lib/featurePreview). Loaded with
 * next/dynamic only once the claim route says show, so no page carries it
 * otherwise. It sits in the page right under the feature it explains, as a
 * tinted panel with a pointer up to it, not a floating card: DESIGN_SPEC.md
 * Rule 5 (no bordered box inside a card) and Rule 10 (nothing covering
 * anything). Not modal and it does not take focus, so a student already
 * typing is not interrupted; Esc inside it closes it.
 */
export default function FeaturePreview({
  feature,
  onGotIt,
  onClose,
}: {
  feature: FeatureId;
  onGotIt: () => void;
  onClose: () => void;
}) {
  const entry = featureEntry(feature);
  const Clip = CLIPS[feature];
  const titleId = useId();

  useEffect(() => {
    sendActivityOnce(`feature_preview:shown:${feature}`, { kind: "surface_viewed", surface: "feature_preview", feature, action: "shown" });
  }, [feature]);

  return (
    <aside
      aria-labelledby={titleId}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onClose();
        }
      }}
      className="relative mt-2 rounded-xl bg-accent p-3 font-sans motion-safe:animate-fade-in-up"
    >
      <span aria-hidden className="absolute -top-1.5 left-8 h-3 w-3 rotate-45 rounded-sm bg-accent" />
      <div className="flex justify-center">
        <Clip />
      </div>
      <div className="mt-2 flex items-start gap-1 pl-1">
        <div className="min-w-0 flex-1 space-y-1 pt-2">
          <p className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-card px-2 py-0.5 text-xs font-semibold text-brand-accent">New</span>
            <span id={titleId} className="text-base font-semibold leading-snug text-foreground">
              {entry.title}
            </span>
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">{entry.text}</p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="iconTap"
          onClick={onClose}
          aria-label="Close"
          className="shrink-0 rounded-full text-muted-foreground hover:bg-background hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden />
        </Button>
      </div>
      <div className="mt-3 flex justify-end">
        <Button type="button" variant="brand" size="lg" onClick={onGotIt} className="w-full rounded-lg font-semibold sm:w-auto">
          {entry.button}
        </Button>
      </div>
    </aside>
  );
}
