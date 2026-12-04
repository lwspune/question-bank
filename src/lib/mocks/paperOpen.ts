/**
 * `past_paper_open` (2026-12-02): a paper opened from an exam's past-papers
 * list (/mock/exam/<exam>/download). It is the baseline for the "at a glance"
 * change, which moves what sits around that list: the change is kept only if
 * the share of visitors who open a paper does not drop. Its scale is the
 * page's own Vercel views.
 *
 * "download" counts a tap on the download box (the dialog opening), not a file
 * delivered: that is the act the list offers, and the box decides the rest.
 *
 * Pure. The client island is app/mock/_components/PastPaperOpenTracker.tsx.
 * Spec: tests/past-paper-open.test.ts.
 */

export const PAPER_OPEN_VIAS = ["read", "mock", "download"] as const;
export type PaperOpenVia = (typeof PAPER_OPEN_VIAS)[number];

const VIA_SET: ReadonlySet<string> = new Set(PAPER_OPEN_VIAS);

/** A `data-paper-open` value, or null for anything that is not one of the three. */
export function parsePaperOpenVia(raw: string | null | undefined): PaperOpenVia | null {
  return typeof raw === "string" && VIA_SET.has(raw) ? (raw as PaperOpenVia) : null;
}

/** The event's two properties: which exam's list, and how the paper was opened. */
export function paperOpenEvent(exam: string, via: PaperOpenVia): { exam: string; via: PaperOpenVia } {
  return { exam, via };
}

/** One open per paper per way per page view, so a double tap or a reopened box counts once. */
export function paperOpenDedupeKey(slug: string, via: PaperOpenVia): string {
  return `${slug}:${via}`;
}
