import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";
import { ANSWER_CHECK_PROMO_COPY as COPY } from "@/lib/answerSheets/promo";

/**
 * Answer-sheet checking on Home (2026-12-04): for a board student who has
 * never sent a sheet, a link to their exam's past papers, where the upload box
 * is. No price here (owner): the box shows it.
 */
export default function AnswerCheckCard({ exam }: { exam: { name: string; href: string } }) {
  return (
    <section aria-labelledby="answer-check-home" className="rounded-lg border bg-card p-4">
      <div className="flex items-start gap-3">
        <span className="icon-tile shrink-0" aria-hidden>
          <PenLine className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="answer-check-home" className="text-sm font-semibold text-foreground">
            {COPY.homeTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground max-sm:line-clamp-2">{COPY.homeBody}</p>
          <Link
            href={exam.href}
            className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {COPY.homeLink}: {exam.name} past papers
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
