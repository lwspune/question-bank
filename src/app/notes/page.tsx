import type { Metadata } from "next";
import { NOTES_INDEX_DESCRIPTION, NOTES_INDEX_TITLE } from "@/lib/notes/titles";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GuideShell from "@/app/guide/_components/GuideShell";
import GuideHero from "@/app/guide/_components/GuideHero";
import GuideJsonLd from "@/app/guide/_components/GuideJsonLd";
import { getNotesExamGroups, notesExamSideNav } from "@/lib/notes/notesNav";
import NotesExamFold from "./_components/NotesExamFold";
import YourNotesStrip from "./_components/YourNotesStrip";
import ExamFeedList from "@/components/exam/ExamFeedList";
import ExamGapNotice from "@/components/exam/ExamGapNotice";

export const revalidate = 86400;

const PAGE_TITLE = "Chapter Notes";
// On-page line, kept short (2026-10-04: walls of intro text were half of why
// the site felt unfinished). NOTES_INDEX_DESCRIPTION is the meta/JSON-LD
// description, in the words students search (2026-10-15).
const PAGE_LEDE =
  "One subtopic at a time: the idea, the formula, a real previous year question and the mistakes that cost marks.";

export const metadata: Metadata = {
  title: { absolute: NOTES_INDEX_TITLE },
  description: NOTES_INDEX_DESCRIPTION,
  alternates: { canonical: "/notes" },
};

export default function NotesIndex() {
  const groups = getNotesExamGroups();

  const sideNav = notesExamSideNav();

  return (
    <GuideShell wide guideTitle="Notes" sideNavLabel="Exams" sideNav={sideNav} mineFirst breadcrumbs={[{ label: "Notes" }]}>
      <GuideJsonLd
        type="CollectionPage"
        path="/notes"
        headline={PAGE_TITLE}
        description={NOTES_INDEX_DESCRIPTION}
      />

      <GuideHero foldSubtitle eyebrow="Free chapter-wise notes" title={PAGE_TITLE} subtitle={PAGE_LEDE} />

      {/* Signed-in only (client island) — keeps this index page ISR-static. */}
      <YourNotesStrip />

      <ExamGapNotice what="notes" covered={groups.map((g) => g.slug)} />

      <ExamFeedList
        as="div"
        className="mt-2 space-y-2 sm:mt-4 sm:space-y-8"
        items={groups.map((g) => ({
          key: g.slug,
          slugs: [g.slug],
          node: (
            <NotesExamFold slug={g.slug} label={g.displayName} subjectCount={g.subjects.length}>
              {g.subjects.map((s) => (
                <li key={s.subjectRoute}>
                  <Link
                    href={`/notes/${s.subjectRoute}`}
                    className="group block h-full rounded-lg border bg-card p-4 transition-colors hover:border-brand/40 hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring max-sm:rounded-none max-sm:border-0 max-sm:px-4 max-sm:py-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold tracking-tight">{s.subjectDisplay}</h3>
                      <ArrowRight
                        className="h-4 w-4 text-brand-accent opacity-60 transition-opacity group-hover:opacity-100"
                        aria-hidden
                      />
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                      {s.chapterCount} {s.chapterCount === 1 ? "chapter" : "chapters"} ·{" "}
                      {s.subtopicCount} subtopics
                    </p>
                  </Link>
                </li>
              ))}
            </NotesExamFold>
          ),
        }))}
      />
    </GuideShell>
  );
}
