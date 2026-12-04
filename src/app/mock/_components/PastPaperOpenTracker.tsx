"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { trackFunnelOnce } from "@/lib/analytics/trackFunnel";
import { paperOpenDedupeKey, paperOpenEvent, parsePaperOpenVia } from "@/lib/mocks/paperOpen";

/**
 * Counts papers opened from a past-papers list (`past_paper_open`). One click
 * listener on the list, reading the `data-paper-open` and `data-paper-slug` the
 * server page puts on each link, so the list itself stays server-rendered and
 * the page stays one cached copy. A click inside the download box's dialog is
 * not counted: the dialog renders elsewhere in the page, outside this box.
 */
export default function PastPaperOpenTracker({ exam, children }: { exam: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = box.current;
    if (!root) return;
    const onClick = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target.closest("[data-paper-open]") : null;
      if (!el || !root.contains(el)) return;
      const via = parsePaperOpenVia(el.getAttribute("data-paper-open"));
      const slug = el.getAttribute("data-paper-slug");
      if (!via || !slug) return;
      trackFunnelOnce("past_paper_open", paperOpenDedupeKey(slug, via), paperOpenEvent(exam, via));
    };
    // Capture phase, so the count is taken before a link's own handler starts the navigation.
    root.addEventListener("click", onClick, true);
    return () => root.removeEventListener("click", onClick, true);
  }, [exam]);

  return <div ref={box}>{children}</div>;
}
