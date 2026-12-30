import { ChevronRight } from "lucide-react";
import type { ConceptWeightGroup } from "@/lib/notes/conceptWeight";
import { notesText } from "@/lib/notes/notesText";
import type { NotesLang } from "@/lib/notes/translation";
import { peakIndices } from "@/lib/guide/peakValues";

export type { ConceptWeightGroup };

type Props = {
  groups: ConceptWeightGroup[];
  /** Chapter's distinct PUBLIC PYQ count — the % denominator + summary figure. */
  chapterTotalPyqs: number;
  /** What the counts are: "PYQs" (default) or "questions" (lib/notes/countKind.ts). */
  noun?: "PYQs" | "questions";
  lang?: NotesLang;
};

/**
 * Chapter-wide "PYQ weightage by concept" — the high-yield triage map at
 * concept granularity. Every concept across all subtopics in one collapsible
 * table, grouped by subtopic, sorted high-yield-first, each with its share of
 * the chapter's PYQs. Foundations (0 tagged PYQs) render muted so the table
 * matches the notes exactly while signalling "not bank-tested".
 *
 * Native <details>/<summary> so it stays a server component (no client JS,
 * keyboard-accessible, collapsed by default to keep the landing lean). Concept
 * names are plain-text fields — no KatexRenderer needed.
 */
export default function ConceptWeightTable({ groups, chapterTotalPyqs, noun = "PYQs", lang = "en" }: Props) {
  const t = notesText(lang);
  const totalConcepts = groups.reduce((a, g) => a + g.concepts.length, 0);
  if (totalConcepts === 0) return null;

  // Scale the inline weight bars to the chapter's heaviest concept so the
  // small per-concept percentages still read at a glance.
  const maxPct = Math.max(
    1,
    ...groups.flatMap((g) => g.concepts.map((c) => c.pct))
  );

  // Chapter-wide standout concept(s) — the heaviest by PYQ share. Highlighted
  // in brand so the single highest-yield concept jumps out of the table.
  const weighted = groups.flatMap((g) =>
    g.concepts.filter((c) => !c.isFoundation)
  );
  const peakIdx = peakIndices(weighted.map((c) => c.pct));
  const peakSlugs = new Set([...peakIdx].map((i) => weighted[i].slug));

  return (
    <details className="group">
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-3.5 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-5">
        <div className="flex-1">
          <h2 className="text-body font-semibold">
            {t.weightHeading(noun)}
          </h2>
          <p className="mt-0.5 text-caption text-muted-foreground">
            {t.weightFacts(totalConcepts, chapterTotalPyqs, noun)}
          </p>
        </div>
        <ChevronRight
          className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-90"
          aria-hidden
        />
      </summary>

      <div className="space-y-6 border-t px-4 py-5 sm:px-5">
        {groups.map((g) => (
          <div key={g.subtopicHref}>
            <a
              href={g.subtopicHref}
              className="inline-flex items-center gap-1 text-sm font-semibold tracking-tight text-foreground hover:text-brand-accent"
            >
              {g.subtopicTitle}
              <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
            </a>
            <span className="ml-2 text-[11px] text-muted-foreground tabular-nums">
              {g.count} {t.noun(noun)} · {g.pct}%
            </span>

            <table className="mt-2 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="py-1.5 pr-2 text-left font-semibold">{t.concept}</th>
                  <th className="w-16 py-1.5 px-2 text-right font-semibold">{t.countColumn(noun)}</th>
                  <th className="w-40 py-1.5 pl-2 text-left font-semibold">{t.share}</th>
                </tr>
              </thead>
              <tbody>
                {g.concepts.map((c) => {
                  const isPeak = peakSlugs.has(c.slug);
                  return (
                  <tr
                    key={c.slug}
                    className={`border-b border-border/50 ${
                      c.isFoundation
                        ? "text-muted-foreground/60"
                        : isPeak
                          ? "font-medium text-brand-accent"
                          : ""
                    }`}
                  >
                    <td className="py-1.5 pr-2">
                      {c.name}
                      {c.isFoundation && (
                        <span className="ml-2 rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                          {t.foundation}
                        </span>
                      )}
                    </td>
                    <td className="py-1.5 px-2 text-right tabular-nums">
                      {c.isFoundation ? t.none : c.count}
                    </td>
                    <td className="py-1.5 pl-2">
                      {c.isFoundation ? (
                        <span className="text-xs text-muted-foreground/60">{t.none}</span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                            <span
                              className={`block h-full rounded-full ${
                                isPeak ? "bg-brand-accent" : "bg-brand-accent/60"
                              }`}
                              style={{ width: `${Math.round((c.pct / maxPct) * 100)}%` }}
                            />
                          </span>
                          <span
                            className={`w-9 shrink-0 text-right text-xs tabular-nums ${
                              isPeak ? "text-brand-accent" : "text-muted-foreground"
                            }`}
                          >
                            {c.pct}%
                          </span>
                        </span>
                      )}
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </details>
  );
}
