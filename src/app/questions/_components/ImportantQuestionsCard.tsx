import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlockText from "@/components/math/BlockText";
import KatexRenderer from "@/components/math/KatexRenderer";
import { importantCardHeading, type ImportantRow } from "@/lib/questions/importantCard";
import ImportantCardDetails from "./ImportantCardDetails";

/**
 * The Top 10 important questions card on a PYQs chapter page (2026-12-07,
 * IMPORTANT_QUESTIONS_SPEC.md; trial exams in lib/questions/importantCard.ts).
 * Folded; questions only (no answers, so it is outside the free-answer gate);
 * answers are on the /top page it links to. A server component: every row is
 * in the HTML whatever the fold, never loaded on a tap.
 */
export default function ImportantQuestionsCard({
  rows,
  href,
  exam,
  subject,
}: {
  rows: ImportantRow[];
  /** The chapter's /top page, where the same list has its answers. */
  href: string;
  exam: string;
  subject: string;
}) {
  if (rows.length === 0) return null;
  return (
    <ImportantCardDetails heading={importantCardHeading(rows.length)} exam={exam} subject={subject}>
      <ol className="space-y-4">
        {rows.map((r) => (
          <li key={r.n} className="flex gap-2">
            <span className="shrink-0 font-serif font-semibold tabular-nums">{r.n}.</span>
            <div className="min-w-0 flex-1">
              {r.context && (
                <BlockText
                  text={r.context}
                  className="mb-1.5 border-l-2 border-orange-300 pl-3 font-serif text-foreground dark:border-orange-700"
                />
              )}
              <BlockText text={r.stem} className="font-serif text-foreground" />
              {r.options.length > 0 && (
                <ol className="mt-1.5 grid gap-x-4 gap-y-1 font-serif text-foreground sm:grid-cols-2">
                  {r.options.map((o) => (
                    <li key={o.label} className="flex gap-1.5">
                      <span className="shrink-0">({o.label})</span>
                      <KatexRenderer text={o.text} />
                    </li>
                  ))}
                </ol>
              )}
              {r.figure && (
                <p className="mt-1 text-xs italic text-orange-900 dark:text-orange-200">
                  Has a figure: see it with the answers.
                </p>
              )}
              {(r.asked || r.marks) && (
                <p className="mt-1 text-xs text-orange-900 dark:text-orange-200">
                  {[r.asked, r.marks].filter(Boolean).join(" · ")}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
      <Link
        href={href}
        prefetch={false}
        className="mt-4 inline-flex items-center gap-1 rounded text-sm font-semibold text-orange-900 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:text-orange-100"
      >
        Practise all {rows.length} with answers
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </ImportantCardDetails>
  );
}
