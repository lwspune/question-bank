import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { quoteAttribution, type StudentQuote } from "@/lib/testimonials/quotes";

/**
 * "What students say" (2026-12-23): students' own words, no scores. On a
 * phone the cards are one sideways row (the store shelf's pattern), so the
 * section stays one card tall; from `sm` up they sit in balanced columns.
 * Static: no data fetch, so the page it sits on stays cached.
 */
export default function StudentQuotes({
  quotes,
  seeAllHref,
  className = "",
}: {
  quotes: readonly StudentQuote[];
  seeAllHref?: string;
  className?: string;
}) {
  if (quotes.length === 0) return null;
  return (
    <section aria-labelledby="student-quotes" className={className}>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 id="student-quotes" className="section-title text-xl font-semibold tracking-tight sm:text-2xl">
            What students say
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">From messages students sent us.</p>
        </div>
        {seeAllHref && (
          <Link
            href={seeAllHref}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-sm text-sm font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            See all
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        )}
      </div>
      <ul
        tabIndex={0}
        aria-label="Quotes from students"
        className="gap-4 sm:columns-2 lg:columns-3 max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-pl-4 max-sm:gap-3 max-sm:overflow-x-auto max-sm:pb-1 max-sm:pl-4 max-sm:pr-8 max-sm:pt-1 max-sm:[scrollbar-width:none] scroll-fade-x rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {quotes.map((q) => (
          <li key={q.id} className="mb-4 break-inside-avoid max-sm:mb-0 max-sm:w-[80%] max-sm:shrink-0 max-sm:snap-start">
            <figure className="flex h-full flex-col rounded-xl border bg-card p-5">
              <Quote className="h-5 w-5 text-brand-accent" aria-hidden />
              <blockquote className="mt-2 flex-1 font-serif text-base leading-relaxed text-foreground">{q.text}</blockquote>
              <figcaption className="mt-3 text-sm font-medium text-muted-foreground">{quoteAttribution(q)}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
