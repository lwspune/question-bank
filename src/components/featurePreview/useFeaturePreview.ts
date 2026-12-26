"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { sendActivity } from "@/lib/activity/clientBeacon";
import { hasSupabaseAuthCookie } from "@/lib/auth-identity";
import { readVFeatures } from "@/lib/chat/useVExplain";
import { featureEntry, type FeatureId } from "@/lib/featurePreview/catalog";
import { deviceAnswer, seenKey, shouldClaim, VISIT_KEY, type ClaimAnswer } from "@/lib/featurePreview/rules";

/**
 * One claim at a time on a page, whatever the feature. A list of 25 cards each
 * offering Hint would otherwise send 25 requests at once, and two different
 * features claimed together could both show on one visit. A feature that
 * finds a claim in flight waits for its next mount.
 */
let claimInFlight = false;

/**
 * Whether a feature's preview popup shows now (lib/featurePreview, migration 0382).
 * Call it where the feature appears; `active` is true while the feature is on
 * screen. The first time it turns true, and only when this device holds no
 * answer yet and no preview showed this visit, it asks POST
 * /api/feature-preview/claim once. The server's answer is kept in localStorage
 * (show or not), so a device asks at most once per feature; an error is not
 * kept, so it asks again next time. Signed-in students only: the route needs a session.
 *
 * The five later previews (catalog previewSwitch) first read the switches
 * (/api/chat/features, one request per page, cached at the edge) and ask
 * nothing while chat_settings.feature_previews is off.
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
    // Signed out: the route would only answer "sign in", which is not kept, so every page would ask again.
    // Hint, Step by step and Learn show signed out too, so check the session cookie first (free).
    if (!hasSupabaseAuthCookie(document.cookie.split(";").map((c) => c.trim().split("=")[0]))) return;
    try {
      seenOnDevice = window.localStorage.getItem(seenKey(feature)) !== null;
      shownThisVisit = window.sessionStorage.getItem(VISIT_KEY) !== null;
    } catch {
      return; // storage blocked: never risk showing it twice
    }
    if (!shouldClaim({ seenOnDevice, shownThisVisit }) || claimInFlight) return;
    claimInFlight = true;

    void (async () => {
      try {
        if (featureEntry(feature).previewSwitch && !(await readVFeatures()).previews) return;
        // Another preview may have shown while the switches loaded.
        if (window.sessionStorage.getItem(VISIT_KEY) !== null) return;
        const res = await fetch("/api/feature-preview/claim", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ feature }),
        });
        const j = (await res.json().catch(() => null)) as ClaimAnswer;
        const keep = res.ok ? deviceAnswer(j) : null;
        if (keep === null) return;
        try {
          window.localStorage.setItem(seenKey(feature), keep);
          if (keep === "shown") window.sessionStorage.setItem(VISIT_KEY, feature);
        } catch {
          // The server already holds the answer; this only saved a request.
        }
        // The popup itself records "shown" when it draws (FeaturePreview), so a box gone by then counts nothing.
        if (keep === "shown" && mounted.current) setShow(true);
      } catch {
        // Offline or the route failed: no popup, and the next visit asks again.
      } finally {
        claimInFlight = false;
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

/**
 * True once the element has been on screen (half of it, at least once). For a
 * feature that repeats down a list, so the preview opens on the copy the
 * student is looking at, not the first one in the page.
 */
export function useSeenOnScreen<T extends Element>(ref: RefObject<T | null>, enabled: boolean): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!enabled || seen || !el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, enabled, seen]);
  return seen;
}
