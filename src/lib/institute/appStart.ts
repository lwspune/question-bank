/**
 * Where an institute's Android app opens (2027-01-02, scripts/institute-app).
 *
 * The app's first page is fixed inside the APK, so it is a page of ours that
 * decides: /app/open/<slug> asks the student once to join the institute's
 * class, then goes straight to Home on every later launch. The class is named
 * here, not in the APK, so it can change without a new one.
 */

/** App slug (scripts/institute-app/apps.json) to the class its students join. */
export const APP_CLASS: Record<string, string> = {
  lws: "db9bb04e-e906-4a92-80a6-7bb035e8bf17", // LWS Delhi, "LWS Delhi App Students"
};

export const APP_HOME = "/me";

export const appStartPath = (slug: string): string => (Object.hasOwn(APP_CLASS, slug) ? `/app/open/${slug}` : APP_HOME);

/** Set by "Not now", so the app does not ask on every launch. */
export const APP_JOIN_SKIP_COOKIE = "qb_app_join_skip";

export function appStartView(i: {
  target: { open: boolean; enrolled: boolean } | null;
  signedIn: boolean;
  skipped: boolean;
}): "join" | "home" {
  if (!i.target || !i.target.open || i.target.enrolled) return "home";
  return i.signedIn && i.skipped ? "home" : "join";
}
