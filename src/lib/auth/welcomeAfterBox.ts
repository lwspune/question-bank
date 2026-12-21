import { safeNextPath } from "@/lib/auth/redirect";
import { needsOnboarding, type OnboardingState } from "@/lib/profile/onboarding";

/**
 * A download box's Google button signs in WITHOUT leaving the page, so the
 * download or purchase is not interrupted (renderGoogleButton). That also meant
 * a brand-new account never met /welcome: 1,289 of the 1,318 box sign-ups made
 * 6-19 Dec 2026 never picked an exam, against 18 of 1,952 for every other
 * Google sign-in. The box now remembers the sign-in for this tab
 * (sessionStorage) and, when it CLOSES, sends a new account through /welcome
 * and back to this page. On close, not after the first file: the one free
 * paper is two files (paper + answer key), and some students pay instead.
 */
export const WELCOME_AFTER_BOX_KEY = "qb_welcome_after_box";

export function welcomeAfterBoxDestination(input: {
  /** The account that signed in inside a box this tab, or null. */
  signedInHere: string | null;
  /** Who is signed in now, or null. */
  currentUserId: string | null;
  state: OnboardingState;
  /** This page with its query string. */
  here: string;
}): string | null {
  const { signedInHere, currentUserId, state, here } = input;
  if (!signedInHere || !currentUserId || signedInHere !== currentUserId) return null;
  if (!needsOnboarding(state)) return null;
  const back = safeNextPath(here);
  const next = back.startsWith("/welcome") ? "/browse" : back;
  return `/welcome?next=${encodeURIComponent(next)}`;
}
