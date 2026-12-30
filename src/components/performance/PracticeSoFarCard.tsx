import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ShowAllList from "@/components/me/ShowAllList";
import type { PracticeSoFar } from "@/lib/performance/practiceSoFar";

const mapHref = (exam: string, subject?: string) =>
  `/me/map?${new URLSearchParams(subject ? { exam, subject } : { exam }).toString()}`;

/**
 * Progress for a student with no marked paper: how their practice is going,
 * lowest subject first, each opening that subject on the Map. Sits under the
 * test offer, which is what fills the rest of the page.
 */
export default function PracticeSoFarCard({ data, examLabel }: { data: PracticeSoFar; examLabel: string }) {
  return (
    <section aria-labelledby="practice-so-far" className="rounded-2xl border bg-card p-4 sm:p-5">
      <h2 id="practice-so-far" className="text-base font-semibold">
        Your practice so far
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        <span className="font-semibold tabular-nums text-foreground">
          {data.judged.toLocaleString("en-IN")} {examLabel} questions, {data.pct}% right.
        </span>{" "}
        By your latest answer to each.{data.rows.length > 1 && " Lowest subject first."}
      </p>
      <ShowAllList visible={5} noun="subjects" className="mt-2 divide-y">
        {data.rows.map((r) => (
          <li key={r.subject}>
            <Link
              // Each opens a full per-user render of the Map: never prefetched.
              prefetch={false}
              href={mapHref(data.exam, r.subject)}
              className="group block rounded-md py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex items-baseline justify-between gap-3 text-sm">
                <span className="min-w-0 font-medium group-hover:underline">{r.subject}</span>
                <span className="shrink-0 tabular-nums">
                  <span className="font-semibold">{r.pct}%</span>{" "}
                  <span className="text-xs text-muted-foreground">of {r.judged.toLocaleString("en-IN")}</span>
                </span>
              </span>
              <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
                <span className="block h-full rounded-full bg-brand" style={{ width: `${r.pct}%` }} />
              </span>
            </Link>
          </li>
        ))}
      </ShowAllList>
      <Link
        prefetch={false}
        href={mapHref(data.exam)}
        className="mt-2 flex min-h-9 w-fit items-center gap-1 rounded-md text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        See every chapter on your Map
        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </Link>
    </section>
  );
}
