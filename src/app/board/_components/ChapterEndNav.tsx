import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { subjectHash } from "@/lib/nav/subjectPick";

/**
 * The way on from the end of a /board chapter (owner, 2026-12-30): the next
 * chapter of the book, then the class page opened on this subject. In a week,
 * phone readers went from a chapter to the class page and into another chapter
 * 418 times and straight across 27 times, because there was no link. The last
 * chapter keeps only the second. Not prefetched: each page is a whole chapter.
 */
export default function ChapterEndNav({
  examSlug,
  subjectRoute,
  subjectName,
  next,
}: {
  examSlug: string;
  subjectRoute: string;
  subjectName: string;
  next: { name: string; chapterSlug: string } | null;
}) {
  return (
    <nav aria-label="More chapters" className="mt-8">
      {next && (
        <Link
          href={`/board/${examSlug}/${subjectRoute}/${next.chapterSlug}`}
          prefetch={false}
          className="mb-1 flex items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3 transition-colors hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <span className="min-w-0">
            <span className="block text-xs text-muted-foreground">Next chapter</span>
            <span className="block text-[15px] font-medium">{next.name}</span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
        </Link>
      )}
      <Link
        href={`/board/${examSlug}${subjectHash(subjectRoute)}`}
        prefetch={false}
        className="inline-flex min-h-11 items-center rounded-lg px-1 text-sm font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        All {subjectName} chapters
      </Link>
    </nav>
  );
}
