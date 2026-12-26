"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { sendActivity } from "@/lib/activity/clientBeacon";
import type { FeatureId } from "@/lib/featurePreview/catalog";
import { seenKey, shouldClaim, VISIT_KEY } from "@/lib/featurePreview/rules";

/**
 * Whether a feature's preview popup shows now (lib/featurePreview, migration 0381).
 * Call it where the feature appears; `active` is true while the feature is on
 * screen. The first time it turns true, and only when this device holds no
 * answer yet and no preview showed this visit, it asks POST
 * /api/feature-preview/claim once. The server's answer is kept in localStorage
 * (show or not), so a device asks at most once per feature; an error is not
 * kept, so it asks again next time. Signed-in students only: the route needs a session.
 */
export function useFeaturePreview(feature: FeatureId, active: boolean) {
  const [show, setShow] = useState(false);
  const asked = useRef(false);
  // Unmount only: the feature leaving the screen (active false) must not drop an answer already on its way.
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!active || asked.current) return;
    asked.current = true;
    let seenOnDevice: boolean;
    let shownThisVisit: boolean;
    try {
      seenOnDevice = window.localStorage.getItem(seenKey(feature)) !== null;
      shownThisVisit = window.sessionStorage.getItem(VISIT_KEY) !== null;
    } catch {
      return; // storage blocked: never risk showing it twice
    }
    if (!shouldClaim({ seenOnDevice, shownThisVisit })) return;

    void (async () => {
      try {
        const res = await fetch("/api/feature-preview/claim", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ feature }),
        });
        const j = (await res.json().catch(() => null)) as { ok?: boolean; show?: boolean } | null;
        if (!res.ok || !j?.ok) return;
        try {
          window.localStorage.setItem(seenKey(feature), j.show ? "shown" : "no");
          if (j.show) window.sessionStorage.setItem(VISIT_KEY, feature);
        } catch {
          // The server already holds the answer; this only saved a request.
        }
        // The popup itself records "shown" when it draws (FeaturePreview), so a box gone by then counts nothing.
        if (j.show && mounted.current) setShow(true);
      } catch {
        // Offline or the route failed: no popup, and the next visit asks again.
      }
    })();
  }, [feature, active]);

  /** The student closed it: Got it, the close button or Esc. */
  const close = useCallback(
    (action: "got_it" | "closed") => {
      sendActivity({ kind: "surface_viewed", surface: "feature_preview", feature, action });
      setShow(false);
    },
    [feature]
  );

  /** The feature moved on without the student closing it (a reason tapped, the reply came). No event. */
  const hide = useCallback(() => setShow(false), []);

  return { show, close, hide };
}
