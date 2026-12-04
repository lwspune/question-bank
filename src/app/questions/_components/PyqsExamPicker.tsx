"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { TIER_LABELS, type ExamSlug, type ExamTier } from "@/lib/exam/examContext";
import { setExamCookie } from "@/lib/exam/examCookie";
import { pickerChoices, type PickCount } from "@/lib/pyqs/examPicker";
import { searchExams } from "@/lib/pyqs/examIndex";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";
import { useMyExams } from "@/lib/viewer/useMyExams";
import { refreshViewerSession, useViewerSession } from "@/lib/viewer/useViewerSession";

export type PickerExamCard = { slug: ExamSlug; name: string; tier: ExamTier };

/**
 * "Which exam are you preparing for?" on /questions (2026-12-04), for a
 * student with no exam yet: the six exams most picked at their stage, or tabs
 * by stage when we do not know it, and a search over every exam (rules:
 * lib/pyqs/examPicker). A pick saves the exam (the profile when signed in,
 * the qb_exam cookie when not) and opens its PYQs page, so the PYQs tab opens
 * there next time.
 *
 * Not in the cached HTML: it appears once we know the viewer has no exam. The
 * full list of exams and chapters below stays in the HTML for search engines.
 */
export default function PyqsExamPicker({ exams, counts }: { exams: PickerExamCard[]; counts: PickCount[] }) {
  const { session, loading } = useViewerSession();
  const mine = useMyExams();
  const [tierPicked, setTierPicked] = useState<ExamTier | null>(null);
  const [query, setQuery] = useState("");

  const stage = session?.stage ?? null;
  const { tabs, openTier } = useMemo(() => pickerChoices({ stage, counts, exams }), [stage, counts, exams]);
  const bySlug = useMemo(() => new Map(exams.map((e) => [e.slug as string, e])), [exams]);

  if (loading || mine.loading || mine.slugs.length > 0 || tabs.length === 0) return null;

  const tab = tabs.find((t) => t.tier === (tierPicked ?? openTier)) ?? tabs[0];
  const found = searchExams(exams, query);
  const shown = query.trim() ? found : tab.slugs.map((s) => bySlug.get(s)).filter((e): e is PickerExamCard => !!e);

  function choose(slug: ExamSlug) {
    setExamCookie(slug);
    if (!session) return;
    // keepalive: the tap also opens the exam's page, and the save must outlive this one.
    fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetExams: [slug] }),
      keepalive: true,
    })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return refreshViewerSession();
      })
      .catch((e) => console.error("pyqs picker: saving the exam failed", e instanceof Error ? e.message : e));
  }

  return (
    <section aria-labelledby="pyqs-pick-exam" className="mt-6 rounded-lg border bg-card p-4 sm:p-6">
      <h2 id="pyqs-pick-exam" className="text-lg font-semibold tracking-tight">
        Which exam are you preparing for?
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Pick one and we will open its past papers by chapter. You can change it any time.
      </p>

      {tabs.length > 1 && !query.trim() && (
        <div role="group" aria-label="Your stage" className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1">
          {tabs.map((t) => {
            const on = t.tier === tab.tier;
            return (
              <button
                key={t.tier}
                type="button"
                aria-pressed={on}
                onClick={() => setTierPicked(t.tier)}
                className={`min-h-10 shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  on ? "border-brand bg-brand text-brand-foreground" : "bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {TIER_LABELS[t.tier]}
              </button>
            );
          })}
        </div>
      )}

      {shown.length > 0 ? (
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {shown.slice(0, 12).map((e) => (
            <li key={e.slug}>
              <Link
                href={pyqsExamHref(e.slug)}
                onClick={() => choose(e.slug)}
                className="flex min-h-12 items-center rounded-md border px-3 py-2 text-sm font-medium hover:border-brand hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {e.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">No exam matches that. Try another name, or see every exam below.</p>
      )}

      <label className="relative mt-4 block">
        <span className="sr-only">Search all exams</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search all exams"
          className="h-11 w-full rounded-md border bg-background pl-9 pr-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
    </section>
  );
}
