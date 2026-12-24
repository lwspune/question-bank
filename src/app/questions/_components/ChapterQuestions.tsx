"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Flame, Loader2, SlidersHorizontal } from "lucide-react";
import QuietLink from "@/components/QuietLink";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import type { QuestionResources } from "@/lib/links/questionResources";
import type { YearChoice, YearChoiceKey } from "@/lib/pyqs/yearChoices";
import { topicYearsQuery } from "@/lib/pyqs/topicRequest";
import { yearsBetween } from "@/lib/pyqs/yearChoices";
import { topicsHeading } from "@/lib/pyqs/topics";
import type { AltLang } from "@/lib/i18n/bilingual";
import { QuestionLangSwitch } from "@/components/i18n/BilingualText";
import ChapterTopics, { type ChapterTopic } from "./ChapterTopics";
import ChapterDownload from "./ChapterDownload";

type Links = Record<string, string>;
type View = {
  topics: ChapterTopic[];
  resourcesById: Record<string, QuestionResources>;
  paperLinks: Links;
  pageLinks: Links;
};

/**
 * A PYQs chapter's questions, topped by (chapter page redesign, owner OK'd the
 * mockup 2026-12-24; DESIGN_SPEC.md):
 *   Notes · Chapter test · Top 10 · Download   blue links (Rule 2 Tertiary);
 *                                         Download makes a paper of the years picked
 *   All 56 PYQs                           on the important-card exams (`countHeading`);
 *                                         "23 PYQs, last 3 years" when a year is picked
 *   [All years | Last 5 | Last 3 | More] [Filters]   one control; More opens every year
 *   N topics, in teaching order           the heading on the topics it names
 * The Top 10 link shows only where the page passes `topTenHref`: the
 * important-card exams (lib/questions/importantCard.ts) show the card instead
 * (lib/pyqs/yearChoices). All years is the page's own HTML; another button
 * fetches that view once from GET /api/questions/topics and keeps it, so
 * tapping back is instant. The topics are remounted per view, so each opens
 * fresh at its first topic.
 */
export default function ChapterQuestions({
  ranges,
  more,
  topTenHref,
  chapter,
  supabaseUrl,
  chapterId,
  kind,
  examId,
  subjectId,
  maxYear,
  altLang,
  langSwitch,
  taught,
  countHeading = false,
  actions,
  filtersHref,
  filtersLabel,
  ...all
}: View & {
  /** The chapter's own links (notes, chapter test) at the start of the top row; server-rendered. */
  actions?: React.ReactNode;
  /** /browse with this chapter's filters, beside the year buttons. */
  filtersHref: string;
  /** Its accessible name ("More filters for all 56 in the question bank"). */
  filtersLabel: string;
  /** The language switch's second language, where a question here is translated (lib/pyqs/langSwitch). */
  langSwitch: AltLang | null;
  /** All years · Last 5 years · Last 3 years (those that differ from All). */
  ranges: YearChoice[];
  /** One choice per year, newest first, shown after a tap on More. */
  more: YearChoice[];
  /** The chapter's Top 10 page, where it has one and no important-questions card. */
  topTenHref: string | null;
  chapterId: string;
  kind: "pyq" | "practice";
  examId: string;
  subjectId: string;
  /** The chapter's latest year, the end of an open "Last N years" range in a download. */
  maxYear: number | null;
  altLang: AltLang | null;
  /** The chapter's topics are in teaching order (else biggest first). */
  taught: boolean;
  /** "All N PYQs" on the Download row, in place of the Top 10 button (the important-questions card's exams). */
  countHeading?: boolean;
  chapter: { examSlug: string; subjectSlug: string; chapterSlug: string };
  supabaseUrl: string;
}) {
  const [picked, setPicked] = useState<YearChoiceKey>("all");
  const [views, setViews] = useState<Partial<Record<YearChoiceKey, View>>>({
    all,
  });
  const [busy, setBusy] = useState<YearChoiceKey | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);

  async function pick(c: YearChoice) {
    if (views[c.key]) {
      setPicked(c.key);
      return;
    }
    setBusy(c.key);
    try {
      const res = await fetch(
        `/api/questions/topics?${topicYearsQuery({ ...chapter, yearFrom: c.from, yearTo: c.to })}`,
      );
      if (!res.ok) throw new Error(String(res.status));
      const view = (await res.json()) as View;
      setViews((v) => ({ ...v, [c.key]: view }));
      setPicked(c.key);
    } catch (e) {
      console.error(
        "chapter years: load failed",
        e instanceof Error ? e.message : e,
      );
      toast.error(
        "Could not load those years. Check your connection and try again.",
      );
    } finally {
      setBusy(null);
    }
  }

  const view = views[picked] ?? all;
  const choices = moreOpen ? [...ranges, ...more] : ranges;
  const choice = choices.find((c) => c.key === picked);
  const count = view.topics.reduce((n, t) => n + t.count, 0);
  const heading = topicsHeading(view.topics, taught);
  const noun = kind === "practice" ? "questions" : "PYQs";
  const allHeading = !countHeading
    ? null
    : picked === "all" || !choice
      ? `All ${count} ${noun}`
      : `${count} ${noun}, ${choice.label.toLowerCase()}`;
  const downloadYears =
    choice && choice.from !== null
      ? yearsBetween(choice.from, choice.to ?? maxYear)
      : [];

  const segment =
    "inline-flex shrink-0 grow items-center justify-center gap-1.5 whitespace-nowrap rounded-[6px] px-2.5 text-ui transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-wait";

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-5">
        {actions}
        {topTenHref && (
          <Button asChild variant="tertiary" className="h-11 gap-1.5 px-0 font-semibold">
            <Link href={topTenHref} prefetch={false}>
              <Flame className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
              Top 10 most asked
            </Link>
          </Button>
        )}
        <ChapterDownload
          examId={examId}
          subjectId={subjectId}
          chapterId={chapterId}
          kind={kind}
          years={downloadYears}
          count={count}
          hasYearButtons={ranges.length > 0}
          altLang={altLang}
        />
      </div>
      {allHeading && <h2 className="mb-3 mt-5 text-section">{allHeading}</h2>}
      {langSwitch && <QuestionLangSwitch alt={langSwitch} size="md" className="mb-3" />}
      <div className={`flex items-center gap-2 ${allHeading ? "" : "mt-4"}`}>
        {ranges.length > 0 && (
          <div
            role="group"
            aria-label="Years"
            className="flex h-10 min-w-0 flex-1 gap-0.5 overflow-x-auto rounded-control border bg-card p-[3px]"
          >
            {choices.map((c) => {
              const on = c.key === picked;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={on}
                  disabled={busy !== null}
                  onClick={() => pick(c)}
                  className={`${segment} ${
                    on ? "bg-brand font-semibold text-brand-foreground" : "text-foreground hover:bg-accent"
                  }`}
                >
                  {busy === c.key && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />}
                  <YearLabel label={c.label} />
                </button>
              );
            })}
            {!moreOpen && more.length > 0 && (
              <button
                type="button"
                aria-expanded={false}
                aria-label="More years: one button for each year"
                disabled={busy !== null}
                onClick={() => setMoreOpen(true)}
                className={`${segment} text-foreground hover:bg-accent`}
              >
                More
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>
        )}
        <Button asChild variant="outline" className={`h-10 shrink-0 rounded-control px-3 ${ranges.length > 0 ? "" : "ml-auto"}`}>
          {/* Quiet: a filtered /browse is a live render, fetched on a tap only. */}
          <QuietLink href={filtersHref} aria-label={filtersLabel}>
            <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden />
            <span className="max-sm:sr-only">Filters</span>
          </QuietLink>
        </Button>
      </div>
      {heading && <h2 className="mb-2 mt-5 text-ui font-semibold text-muted-foreground">{heading}</h2>}
      {view.topics.length === 0 ? (
        <p className="rounded-md border p-6 text-muted-foreground">
          No questions from these years yet.
        </p>
      ) : (
        <ChapterTopics
          key={picked}
          topics={view.topics}
          chapter={chapter}
          resourcesById={view.resourcesById}
          paperLinks={view.paperLinks}
          pageLinks={view.pageLinks}
          supabaseUrl={supabaseUrl}
          years={{ yearFrom: choice?.from ?? null, yearTo: choice?.to ?? null }}
          chapterId={chapterId}
          kind={kind}
        />
      )}
    </>
  );
}

/** "Last 5 years" reads "Last 5" on a phone, where four buttons share one row. */
function YearLabel({ label }: { label: string }) {
  const short = label.replace(/^Last (\d+) years$/, "Last $1");
  if (short === label) return <>{label}</>;
  return (
    <>
      <span className="sm:hidden">{short}</span>
      <span className="hidden sm:inline">{label}</span>
    </>
  );
}
