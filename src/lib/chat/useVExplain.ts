"use client";

import { useEffect, useState } from "react";

/**
 * Which of V's switchable features are on (/dashboard/chat): "Ask V about
 * this question" (0168), the week plan (0170) and V's "How's my progress"
 * button (0191, 2026-10-27), and the "Try it first" offer before an Ask V
 * explanation (0353, 2026-12-15). Asked once per page load however many cards the page
 * has. Off until the answer arrives, and off when it cannot be read: a
 * missing button is better than one that leads nowhere.
 */
export type VFeatures = { explain: boolean; plan: boolean; progress: boolean; tryFirst: boolean; askFirst: boolean; rememberSlip: boolean; photo: boolean; askBox: boolean; previews: boolean; basicsCheck: boolean; screen: boolean; study: boolean };

const OFF: VFeatures = { explain: false, plan: false, progress: false, tryFirst: false, askFirst: false, rememberSlip: false, photo: false, askBox: false, previews: false, basicsCheck: false, screen: false, study: false };
let pending: Promise<VFeatures> | null = null;

function fetchFeatures(): Promise<VFeatures> {
  pending ??= fetch("/api/chat/features")
    .then((r) => (r.ok ? r.json() : OFF))
    .then((j: { explain?: unknown; plan?: unknown; progress?: unknown; tryFirst?: unknown; askFirst?: unknown; rememberSlip?: unknown; photo?: unknown; askBox?: unknown; previews?: unknown; basicsCheck?: unknown; screen?: unknown; study?: unknown }) => ({
      explain: j.explain === true,
      plan: j.plan === true,
      progress: j.progress === true,
      tryFirst: j.tryFirst === true,
      askFirst: j.askFirst === true,
      rememberSlip: j.rememberSlip === true,
      // Photo questions (0364, 2026-12-21): the camera button beside the message box.
      photo: j.photo === true,
      // "How did you get it?" box on the question card (2026-12-26, lib/questions/askBox).
      askBox: j.askBox === true,
      // The five later feature previews (0383, lib/featurePreview catalog previewSwitch).
      previews: j.previews === true,
      // V offers three basics after "How did you get it?" (0398, lib/basics/check).
      basicsCheck: j.basicsCheck === true,
      // V knows the question just answered (0400, lib/chat/onScreen).
      screen: j.screen === true,
      // Study with V (0401, lib/study): the button to a lesson.
      study: j.study === true,
    }))
    .catch(() => OFF);
  return pending;
}

/**
 * The switches as a promise, for a decision made on a tap (the try-first offer, 2026-12-15): the
 * window may have just mounted, before useVFeatures has its answer. One request per page load.
 */
export function readVFeatures(): Promise<VFeatures> {
  return fetchFeatures();
}

/** Ask early (V's button touched before its window loads), so the window opens with its buttons. */
export function warmVFeatures(): void {
  void fetchFeatures();
}

export function useVFeatures(): VFeatures {
  const [on, setOn] = useState<VFeatures>(OFF);
  useEffect(() => {
    let live = true;
    void fetchFeatures().then((v) => {
      if (live) setOn(v);
    });
    return () => {
      live = false;
    };
  }, []);
  return on;
}

export function useVExplain(): boolean {
  return useVFeatures().explain;
}
