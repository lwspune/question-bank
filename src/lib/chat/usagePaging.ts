/**
 * Time paging for /dashboard/chat's two long lists (migration 0300): the
 * conversations and the typed questions show the newest 100, then "Show older"
 * reads the next 100 before the last one shown. Paged by time, not by page
 * number: a page number shifts whenever a message arrives.
 */

export type UsageCursors = { typedBefore: string | null; convBefore: string | null };

const PAGE_PATH = "/dashboard/chat";
const ANCHOR: Record<keyof UsageCursors, string> = { typedBefore: "typed", convBefore: "conversations" };

// A Postgres timestamptz as PostgREST prints it ("2026-11-28T10:00:00.123456+00:00") or as ISO with Z.
const TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,6})?(Z|[+-]\d{2}:\d{2})$/;

/** A cursor from the URL, kept as the exact string (a Date would drop microseconds); null when absent or malformed. */
export function parseCursor(v: string | string[] | undefined): string | null {
  if (typeof v !== "string" || !TIMESTAMP.test(v) || Number.isNaN(Date.parse(v))) return null;
  return v;
}

/** The read asked for limit + 1 rows: show `limit`, and point "older" at the last one shown when more exist. */
export function takePage<T>(rows: readonly T[], limit: number, cursorOf: (row: T) => string): { items: T[]; older: string | null } {
  if (rows.length <= limit) return { items: [...rows], older: null };
  const items = rows.slice(0, limit);
  return { items, older: cursorOf(items[items.length - 1]) };
}

/** The page's URL with one list's cursor set (null = its newest) and the other's kept, landing on that list. */
export function olderHref(cursors: UsageCursors, key: keyof UsageCursors, value: string | null): string {
  const next: UsageCursors = { ...cursors, [key]: value };
  const params = new URLSearchParams();
  if (next.typedBefore) params.set("typedBefore", next.typedBefore);
  if (next.convBefore) params.set("convBefore", next.convBefore);
  const query = params.toString();
  return `${PAGE_PATH}${query ? `?${query}` : ""}#${ANCHOR[key]}`;
}
