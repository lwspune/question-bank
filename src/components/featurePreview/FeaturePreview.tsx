"use client";

import { useEffect, useId, type ComponentType } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { sendActivityOnce } from "@/lib/activity/clientBeacon";
import { featureEntry, type FeatureId } from "@/lib/featurePreview/catalog";
import AskBoxClip from "./clips/AskBoxClip";
import FixMistakesClip from "./clips/FixMistakesClip";
import HintClip from "./clips/HintClip";
import LearnClip from "./clips/LearnClip";
import PhotoQuestionClip from "./clips/PhotoQuestionClip";
import StepByStepClip from "./clips/StepByStepClip";

/** Each feature's clip. A feature in the catalog without one fails to compile here. */
const CLIPS: Record<FeatureId, ComponentType> = {
  ask_box: AskBoxClip,
  hint: HintClip,
  step_by_step: StepByStepClip,
  fix_mistakes: FixMistakesClip,
  photo_question: PhotoQuestionClip,
  learn: LearnClip,
};

/** Where the panel's pointer sits: up at a feature above it (left or right), or down at one below it (V's camera). */
export type PreviewPointer = "up-left" | "up-right" | "down-left" | "down-right";

const POINTER_CLASS: Record<PreviewPointer, string> = {
  "up-left": "-top-1.5 left-8",
  "up-right": "-top-1.5 right-16",
  "down-left": "-bottom-1.5 left-4",
  "down-right": "-bottom-1.5 right-14",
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
  pointer = "up-left",
  className,
}: {
  feature: FeatureId;
  onGotIt: () => void;
  onClose: () => void;
  pointer?: PreviewPointer;
  /** Spacing from the feature it explains: mt-2 by default, mb-2 when it points down. */
  className?: string;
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
      className={cn("relative rounded-xl bg-accent p-3 font-sans motion-safe:animate-fade-in-up", className ?? (pointer.startsWith("down") ? "mb-2" : "mt-2"))}
    >
      <span aria-hidden className={cn("absolute h-3 w-3 rotate-45 rounded-sm bg-accent", POINTER_CLASS[pointer])} />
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
