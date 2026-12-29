"use client";

import { useEffect, useRef, useState } from "react";
import { useSubjectPick } from "@/lib/nav/useSubjectPick";
import MockRowList, { type HubMockRow } from "./MockRowList";

export type HubMockTab = { slug: string; label: string; total: number; href: string; rows: HubMockRow[]; /** The newest few of each paper, in `papers` order. */ byPaper?: { total: number; rows: HubMockRow[] }[] };

/**
 * An exam's mocks on its hub, one tab per type (past papers, practice,
 * sectional), the newest few each, "Show all" to the type's own page.
 *
 * Every tab, row and link is in the server HTML (inactive tabs only hidden),
 * so the cached page is complete for crawlers. Per-student state (a score, a
 * mock to resume) arrives after load through OwnAttemptsProvider and never
 * reaches the shared HTML. The chosen tab is remembered on this device;
 * storage failing just means starting on the first.
 */
const storageKey = (examSlug: string) => `qb_mock_hub_tab:${examSlug}`;

export default function MockHubTabs({
  examSlug,
  tabs,
  papers = [],
}: {
  examSlug: string;
  tabs: HubMockTab[];
  /** An exam's papers (NDA's Mathematics and GAT): the Exams menu shows one alone. */
  papers?: { key: string; label: string }[];
}) {
  const [active, setActive] = useState(0);
  const [paper, setPaper] = useState<number | null>(null);
  const listRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    try {
      const i = tabs.findIndex((t) => t.slug === window.localStorage.getItem(storageKey(examSlug)));
      if (i > 0) setActive(i);
    } catch {
      /* storage unavailable: start on the first tab */
    }
  }, [examSlug, tabs]);

  useSubjectPick((key) => {
    const i = papers.findIndex((p) => p.key === key);
    if (i >= 0) setPaper(i);
    return i >= 0;
  }, listRef);

  function choose(i: number, focus = false) {
    setActive(i);
    try {
      window.localStorage.setItem(storageKey(examSlug), tabs[i].slug);
    } catch {
      /* not remembered, still switched */
    }
    if (focus) tabRefs.current[i]?.focus();
  }

  function onKey(e: React.KeyboardEvent, i: number) {
    const last = tabs.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    choose(next, true);
  }

  if (tabs.length === 0) return null;
  const multi = tabs.length > 1;
  const rowsOf = (t: HubMockTab) => (paper === null ? t.rows : (t.byPaper?.[paper]?.rows ?? []));
  const totalOf = (t: HubMockTab) => (paper === null ? t.total : (t.byPaper?.[paper]?.total ?? 0));

  return (
    <section ref={listRef} className="mt-6 scroll-mt-20" aria-label="Mock tests">
      {paper !== null && papers[paper] && (
        <p className="mb-3 flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground" role="status">
          <span>
            Showing <strong className="font-semibold text-foreground">{papers[paper].label}</strong> only
          </span>
          <button
            type="button"
            onClick={() => setPaper(null)}
            className="rounded py-1 font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Show all papers
          </button>
        </p>
      )}
      {multi && (
        <div role="tablist" aria-label="Kinds of mock test" className="-mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1">
          {tabs.map((t, i) => (
            <button
              key={t.slug}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`mock-tab-${t.slug}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`mock-panel-${t.slug}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                i === active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label} · {totalOf(t)}
            </button>
          ))}
        </div>
      )}

      {tabs.map((t, i) => (
        <div
          key={t.slug}
          id={`mock-panel-${t.slug}`}
          role={multi ? "tabpanel" : undefined}
          aria-labelledby={multi ? `mock-tab-${t.slug}` : undefined}
          hidden={i !== active}
        >
          <MockRowList
            rows={rowsOf(t)}
            empty={paper !== null ? `No ${papers[paper]?.label} tests here.` : undefined}
            more={t.total > rowsOf(t).length ? { href: t.href, label: `Show all ${t.total} ${t.label.toLowerCase()}` } : null}
          />
        </div>
      ))}
    </section>
  );
}
