/**
 * Pure core for Google One Tap at the answer-reveal wall.
 *
 * WHY: the wall's "Sign in" link opened the full /login page, and Clarity
 * (2026-10-01) showed 3 of 4 ChatGPT visitors who got there leaving within two
 * seconds. One Tap signs a visitor in over the page they are reading, through
 * the same Supabase Google provider (`signInWithIdToken`), so the session is
 * identical to the "Continue with Google" button's.
 *
 * Pure (no DOM, no Google script, no Supabase) so it is unit-tested; the client
 * hook lives in components/auth/useGoogleOneTap.ts.
 */
import { needsOnboarding, type OnboardingState } from "@/lib/profile/onboarding";
import { safeNextPath } from "@/lib/auth/redirect";

/** Stamped on user_metadata.signup_source for a first-time One Tap account. */
export const ONE_TAP_SIGNUP_SOURCE = "onetap";

/** Stamped for a first-time account made with the Google button in the download box. */
export const DOWNLOAD_BOX_SIGNUP_SOURCE = "download_box";

const CLIENT_ID_RE = /^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/;

/**
 * The build-time NEXT_PUBLIC_GOOGLE_CLIENT_ID, or null. Anything that is not
 * shaped like a Google web client id switches One Tap OFF: the first value
 * pasted into Vercel was the Supabase dashboard URL, and that should leave the
 * plain sign-in link working rather than load Google with a broken client.
 */
export function resolveGoogleClientId(raw: string | null | undefined): string | null {
  const id = (raw ?? "").trim();
  return CLIENT_ID_RE.test(id) ? id : null;
}

/**
 * Was this account created by the sign-in that just happened? Supabase stamps
 * `created_at` and `last_sign_in_at` together on a first sign-in, so they agree
 * to within a moment; a returning account's `created_at` is far older.
 *
 * Needed because the OAuth callback stamps a source onto ANY account that lacks
 * one, and most existing accounts lack one: doing that here would credit One Tap
 * with every older account that ever used it to sign back in.
 */
const NEW_ACCOUNT_WINDOW_MS = 60_000;

export function isNewAccount(
  createdAt: string | null | undefined,
  lastSignInAt: string | null | undefined,
  emailConfirmedAt?: string | null
): boolean {
  if (!createdAt || !lastSignInAt) return false;
  const near = (a: string, b: string) => {
    const gap = Date.parse(a) - Date.parse(b);
    return Number.isFinite(gap) && Math.abs(gap) < NEW_ACCOUNT_WINDOW_MS;
  };
  // Email sign-up asks for a code (2026-11-29): the account is made at
  // sign-up and first signs in when the code is typed, which may be minutes
  // later. That sign-in confirms the email at the same moment, so it counts.
  return near(lastSignInAt, createdAt) || (!!emailConfirmedAt && near(lastSignInAt, emailConfirmedAt));
}

/** May the One Tap prompt be shown now? At most once per page. */
export function shouldOfferOneTap(input: {
  clientId: string | null;
  signedIn: boolean;
  loading: boolean;
  alreadyOffered: boolean;
}): boolean {
  return Boolean(input.clientId) && !input.loading && !input.signedIn && !input.alreadyOffered;
}

/**
 * A fresh nonce pair. Google embeds `hashed` in the ID token; Supabase is handed
 * `raw`, hashes it and must find a match, so a token lifted from elsewhere
 * cannot be replayed. Web Crypto, so it runs in the browser and in tests alike.
 */
export async function makeNonce(): Promise<{ raw: string; hashed: string }> {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const raw = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
  const hashed = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  return { raw, hashed };
}

/**
 * Where to go after a One Tap sign-in. A new account goes through /welcome
 * (the one-time intent capture the OAuth callback also routes through) and back
 * to this page; an onboarded one stays put (null) — the lock lifts in place.
 */
export function oneTapDestination(state: OnboardingState, currentPath: string): string | null {
  if (!needsOnboarding(state)) return null;
  return `/welcome?next=${encodeURIComponent(safeNextPath(currentPath))}`;
}

/**
 * Where to go after signing in with Google's own button on /login or /signup:
 * the same routing the OAuth callback applies (a brand-new account through
 * /welcome first, everyone else straight to a safe `next`). That button signs
 * in on the page, so Google's window no longer names the Supabase project the
 * redirect flow returns through (wunvtnqlzjrkvolslbnm.supabase.co).
 */
export function googleButtonDestination(state: OnboardingState, next: string | null, home: string): string {
  // `home` is signedInHome(role): no `next` lands the person on their own
  // page rather than on /dashboard, which would only redirect them.
  const target = safeNextPath(next, home);
  return needsOnboarding(state) ? `/welcome?next=${encodeURIComponent(target)}` : target;
}

/**
 * What the server said when asked, straight after a Google sign-in on the page,
 * whether it can see the new session (POST /api/profile/acquisition, 2026-11-16).
 * 401 = it cannot. Any other status = it can (a 500 is a failed save, not a
 * missing session). No answer at all (network error, timeout) = unknown.
 */
export type SessionCheckOutcome = "seen" | "unseen" | "unknown";

export function sessionCheckOutcome(status: number | null): SessionCheckOutcome {
  if (status === null) return "unknown";
  return status === 401 ? "unseen" : "seen";
}

/**
 * What /login and /signup do after that check. In the ten days to 16 Nov, 8 of
 * the 9 button sign-ups whose session the server could not see right away never
 * finished onboarding: /welcome treated them as signed out and sent them back to
 * /login, where some typed a password their Google account does not have.
 *
 *  - seen on the first try: move on as before (in-page navigation);
 *  - unseen on the first try: ask once more after a moment;
 *  - seen on the second try, or no answer: load the next page in full, which
 *    sends the browser's cookies with a fresh document request;
 *  - still unseen: stop and tell the person, instead of a sign-in form again.
 */
export type AfterSessionCheck = "navigate" | "retry" | "full-load" | "fail";

export function nextStepAfterSessionCheck(attempt: 1 | 2, outcome: SessionCheckOutcome): AfterSessionCheck {
  if (outcome === "unknown") return "full-load";
  if (attempt === 1) return outcome === "seen" ? "navigate" : "retry";
  return outcome === "seen" ? "full-load" : "fail";
}
