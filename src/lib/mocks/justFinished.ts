/**
 * "This test was just handed in" (2026-12-30). The runner REPLACES itself with
 * the result, so Back from a result opens the page the test was started from.
 * On the test's own page the router would show its copy from before the test
 * ("Resume test · 12m left"), so that page reads this note once and refreshes.
 *
 * sessionStorage: this tab only. Best effort, so blocked storage never breaks
 * a hand-in. Spec: tests/mock-just-finished.test.ts.
 */
type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const KEY = "qb_mock_just_finished";

export function markJustFinished(slug: string, store?: Store): void {
  try {
    (store ?? window.sessionStorage).setItem(KEY, slug);
  } catch {
    // Storage blocked: Back shows the older copy, as it did before.
  }
}

/** True once, on that test's page. */
export function takeJustFinished(slug: string, store?: Store): boolean {
  try {
    const s = store ?? window.sessionStorage;
    if (s.getItem(KEY) !== slug) return false;
    s.removeItem(KEY);
    return true;
  } catch {
    return false;
  }
}
