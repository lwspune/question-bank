import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";
import { ANSWER_CHECK_PROMO_COPY as COPY } from "@/lib/answerSheets/promo";

/**
 * The end of a /board chapter (2026-12-04): try the chapter in a real past
 * paper, written on paper and checked. Links the subject's past papers, where
 * the upload box is; no price here (owner). The same for every viewer, so the
 * cached page stays one copy.
 */
export default function PaperCheckCard({ href }: { href: string }) {
  return (
    <section aria-labelledby="paper-check" className="mt-8 rounded-lg border bg-card p-4">
      <div className="flex items-start gap-3">
        <span className="icon-tile shrink-0" aria-hidden>
          <PenLine className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="paper-check" className="text-sm font-semibold text-foreground">
            {COPY.boardTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{COPY.boardBody}</p>
          <Link
            href={href}
            className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {COPY.boardLink}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
