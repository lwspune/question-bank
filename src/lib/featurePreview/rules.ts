/**
 * When a feature preview shows (owner, 2026-12-26): the first time a student
 * meets the feature, once per account ever, and never two previews on one
 * visit. "Once ever" is a property of the TABLE (migration 0382's primary key,
 * written by POST /api/feature-preview/claim); the browser's own memory only
 * saves a request.
 *
 * THE SPLIT (experiment feature-preview-ask-box): half of signed-in students
 * get no popup, so the box's own readout has a clean half and the difference
 * between the halves measures the popup. The half comes from the 5th character
 * from the end of the account id: the last (pyqs tab), 2nd (online link), 3rd
 * (first question) and 4th (V's student brief) from the end are used by other
 * splits, so none line up.
 * The readout recomputes it in SQL from user_id alone. The owner always gets
 * the popup, to see what students see. Pure. Spec: tests/feature-preview-rules.test.ts.
 */
import type { FeatureId } from "./catalog";

export type PreviewArm = "popup" | "none";

/** Even 5th-from-last hex character: no popup. Odd, or unreadable: the popup. */
export function previewArm(userId: string): PreviewArm {
  const digit = parseInt(userId.charAt(userId.length - 5), 16);
  return !Number.isNaN(digit) && digit % 2 === 0 ? "none" : "popup";
}

export function previewArmFor(input: { userId: string; isSuperadmin: boolean }): PreviewArm {
  return input.isSuperadmin ? "popup" : previewArm(input.userId);
}

/** localStorage: this device already has the server's answer for this feature (shown, seen or the other half). */
export function seenKey(id: FeatureId): string {
  return `qb_fp_seen_${id}`;
}

/** sessionStorage: a preview already showed on this visit, so any other waits for the next one. */
export const VISIT_KEY = "qb_fp_visit";

/** Ask the server only when this device holds no answer and no preview showed this visit. */
export function shouldClaim(input: { seenOnDevice: boolean; shownThisVisit: boolean }): boolean {
  return !input.seenOnDevice && !input.shownThisVisit;
}

/** The claim route's answer as the browser reads it (POST /api/feature-preview/claim). */
export type ClaimAnswer = { ok?: boolean; show?: boolean; off?: boolean } | null;

/**
 * What the device keeps (localStorage seenKey): "shown" or "no" for a real
 * answer. Nothing while the previews' switch is off (0383) or on an error, so
 * the device asks again later.
 */
export function deviceAnswer(j: ClaimAnswer): "shown" | "no" | null {
  if (!j?.ok || j.off) return null;
  return j.show ? "shown" : "no";
}
