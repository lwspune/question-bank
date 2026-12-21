"use client";

import { useEffect, useRef } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { readOwnOnboardingState } from "@/components/auth/useGoogleOneTap";
import { WELCOME_AFTER_BOX_KEY, welcomeAfterBoxDestination } from "@/lib/auth/welcomeAfterBox";

/** PassOffer calls this when its Google button signs someone in inside the box. */
export function markBoxSignIn(userId: string): void {
  try {
    sessionStorage.setItem(WELCOME_AFTER_BOX_KEY, userId);
  } catch {
    // Storage blocked: the student simply stays on the page, as before.
  }
}

const OPEN_MODAL = '[role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"]';
/** Longest wait for another sheet to close before giving up (the student stays put). */
const MAX_WAIT_MS = 15 * 60 * 1000;

/**
 * Resolves true once no dialog or sheet is open, false if one stays open past
 * MAX_WAIT_MS. The box's download can open the mobile-number sheet on top of
 * it, and a tap there can close the box: leaving the page then would throw
 * away a half-typed number.
 */
function whenNoModalOpen(): Promise<boolean> {
  if (!document.querySelector(OPEN_MODAL)) return Promise.resolve(true);
  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (document.querySelector(OPEN_MODAL)) return;
      finish(true);
    });
    const timer = window.setTimeout(() => finish(false), MAX_WAIT_MS);
    function finish(ok: boolean) {
      observer.disconnect();
      window.clearTimeout(timer);
      resolve(ok);
    }
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-state"] });
  });
}

/** One check at a time: a box closed, reopened and closed again while waiting. */
let checking = false;

async function goToWelcomeIfNew(): Promise<void> {
  if (checking) return;
  checking = true;
  try {
    await checkAndGo();
  } finally {
    checking = false;
  }
}

async function checkAndGo(): Promise<void> {
  let signedInHere: string | null = null;
  try {
    signedInHere = sessionStorage.getItem(WELCOME_AFTER_BOX_KEY);
  } catch {
    return;
  }
  if (!signedInHere) return;
  try {
    const { data } = await createSupabaseBrowserClient().auth.getSession();
    const currentUserId = data.session?.user.id ?? null;
    const state = currentUserId ? await readOwnOnboardingState(currentUserId) : null;
    const destination = welcomeAfterBoxDestination({
      signedInHere,
      currentUserId,
      state,
      here: window.location.pathname + window.location.search,
    });
    if (!destination) {
      sessionStorage.removeItem(WELCOME_AFTER_BOX_KEY);
      return;
    }
    if (!(await whenNoModalOpen())) return;
    sessionStorage.removeItem(WELCOME_AFTER_BOX_KEY);
    // A full load: /welcome reads the session on the server.
    window.location.assign(destination);
  } catch {
    // A failed check never blocks anyone: stay on the page (lib/auth/welcomeAfterBox).
  }
}

/**
 * Every download box calls this with its `open` state. When the box closes
 * (its X, a tap outside, Esc or its own buttons) after a sign-in made inside
 * it, a brand-new account goes through /welcome and back to this page.
 */
export function useWelcomeAfterBox(open: boolean): void {
  const wasOpen = useRef(open);
  useEffect(() => {
    const closed = wasOpen.current && !open;
    wasOpen.current = open;
    if (closed) void goToWelcomeIfNew();
  }, [open]);
}
