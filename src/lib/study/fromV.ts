/**
 * Study with V opened from V's chat (2027-01-01): closing the lesson goes back
 * to the page V was open on, with V open again. Kept in the tab only.
 * Spec: tests/study-in-v.test.ts.
 */
import { STUDY_PATH } from "./path";

const KEY = "qb_study_from_v";
const pathOf = (p: string) => p.split(/[?#]/)[0];

/** A page of this site that is not the lesson. */
function usable(path: string | null): path is string {
  return path !== null && /^\/(?![/\\])/.test(path) && pathOf(path) !== STUDY_PATH;
}

export function markFromV(path: string): void {
  if (!usable(path)) return;
  try {
    window.sessionStorage.setItem(KEY, path);
  } catch {
    // Storage blocked: Close goes Home.
  }
}

export function cameFromV(): string | null {
  try {
    const path = window.sessionStorage.getItem(KEY);
    return usable(path) ? path : null;
  } catch {
    return null;
  }
}

export function forgetFromV(): void {
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    // Nothing was kept.
  }
}

/** What V's window does on reaching a page: open again, keep waiting (still in the lesson), or drop it. */
export function reopenOn(from: string | null, pathname: string): "open" | "wait" | "forget" {
  if (from === null || pathname === STUDY_PATH) return "wait";
  return pathOf(from) === pathname ? "open" : "forget";
}
