import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatMarks } from "@/lib/email/mockReport";
import type { ResultGivenBack } from "@/lib/performance/answerOrSkip";

/**
 * "Marks you gave back" on a mock result (2026-12-03, experiment
 * answer-or-skip): what this sitting's wrong answers cost, the chapter where
 * the student can afford to answer more (pooled over their papers), and how
 * their flagged answers did. Penalty papers only; the numbers come from
 * lib/performance/answerOrSkip.
 */
export default function GivenBackCard({ data, progressHref }: { data: ResultGivenBack; progressHref: string | null }) {
  const f = data.flagged;
  return (
    <section className="mt-6 space-y-3 rounded-xl border bg-card p-6" aria-labelledby="given-back-heading">
      <h2 id="given-back-heading" className="text-lg font-semibold">
        Marks you gave back
      </h2>
      <ul className="space-y-2 text-sm">
        <Item>
          Wrong answers cost you <strong>{formatMarks(data.givenBack)}</strong> of the {formatMarks(data.earned)} marks you
          earned.
        </Item>
        {data.tryMore && (
          <Item>
            <strong>{data.tryMore.chapter}:</strong> {data.tryMore.right} of {data.tryMore.right + data.tryMore.wrong} right
            across your papers, and {data.tryMore.blank} left blank. You can afford to answer more there.
          </Item>
        )}
        {f && (
          <Item>
            Answers you flagged &ldquo;not sure&rdquo;:{" "}
            <strong>
              {f.right} of {f.answered} right, {f.net >= 0 ? "+" : ""}
              {formatMarks(f.net)} marks
            </strong>
            .{" "}
            {f.net > 0
              ? "Keep answering them."
              : "Leaving those blank would have kept more marks on this paper."}
          </Item>
        )}
      </ul>
      {progressHref && (
        <Link
          href={progressHref}
          prefetch={false}
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          See where you earn and lose marks
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </section>
  );
}

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
      <span>{children}</span>
    </li>
  );
}
