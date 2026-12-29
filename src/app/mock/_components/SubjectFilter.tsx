"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { pickStoredSubject, type SubjectFilterOption } from "@/lib/mocks/catalogue";
import { useSubjectPick } from "@/lib/nav/useSubjectPick";

/**
 * Subject buttons above an exam's sectional list, one subject shown at a time.
 *
 * Every group is in the server HTML and a choice only hides the others, so the
 * cached page stays complete for crawlers and a `?subject=` param never bails
 * the static prerender. The page opens on the first subject and then
 * on the one this device chose last, per exam; storage failing just means
 * staying on the first.
 */
const storageKey = (examSlug: string) => `qb_sectional_subject:${examSlug}`;

export default function SubjectFilter({
  examSlug,
  options,
  panels,
  compact = false,
}: {
  examSlug: string;
  options: SubjectFilterOption[];
  /** One rendered group per option, keyed the same. */
  panels: { key: string; node: ReactNode }[];
  /**
   * The exam's hub: on a phone, no counts and one sideways line, so SSC 10's
   * seven subjects do not push its tests off the first screen.
   */
  compact?: boolean;
}) {
  const [active, setActive] = useState(() => pickStoredSubject(null, options));

  useEffect(() => {
    try {
      setActive(pickStoredSubject(window.localStorage.getItem(storageKey(examSlug)), options));
    } catch {
      /* storage unavailable: stay on the first subject */
    }
  }, [examSlug, options]);

  function choose(key: string) {
    setActive(key);
    try {
      window.localStorage.setItem(storageKey(examSlug), key);
    } catch {
      /* not remembered, still switched */
    }
  }

  const listRef = useRef<HTMLDivElement | null>(null);
  useSubjectPick((key) => {
    const known = options.some((o) => o.key === key);
    if (known) choose(key);
    return known;
  }, listRef);

  // A remembered subject can sit past the edge of the sideways line. Moves the
  // line alone, never the page.
  useEffect(() => {
    const list = listRef.current;
    const button = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!compact || !list || !button) return;
    const l = list.getBoundingClientRect();
    const b = button.getBoundingClientRect();
    if (b.left < l.left || b.right > l.right) list.scrollLeft += b.left - l.left - 16;
  }, [active, compact]);

  return (
    <>
      <div
        ref={listRef}
        role="group"
        aria-label="Filter by subject"
        // WRAPS rather than scrolling sideways: with nine subjects a scrolling
        // row hid six of them on a phone, Mathematics (the largest) among them.
        className={`flex scroll-mt-20 flex-wrap gap-2 ${
          compact ? "mb-4 max-sm:-mx-1 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:px-1 max-sm:py-1" : "mb-6"
        }`}
      >
        {options.map((o) => (
          <button
            key={o.key}
            type="button"
            aria-pressed={o.key === active}
            onClick={() => choose(o.key)}
            className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
              o.key === active
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {o.label}
            <span className={compact ? "max-sm:hidden" : undefined}>
              {" · "}
              <span className="tabular-nums">{o.count}</span>
            </span>
          </button>
        ))}
      </div>
      {panels.map((p) => (
        <div key={p.key} hidden={p.key !== active}>
          {p.node}
        </div>
      ))}
    </>
  );
}
