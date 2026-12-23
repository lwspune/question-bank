"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Flame, Loader2 } from "lucide-react";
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
 * A PYQs chapter's questions, topped by (owner, 2026-12-06):
 *   [Top 10 most asked] [Download]       Download makes a paper of the years picked
 *   [All years] [Last 5] [Last 3] [More]  one swipe row; More opens every year, newest first
 *   N topics, in teaching order          the heading on the topics it names
 * On an exam that shows the Top 10 important questions card above this
 * (`countHeading`, MH HSC 12 since 2026-12-07, lib/questions/importantCard.ts)
 * the first row is instead "All N PYQs" with Download, and there is no button:
 *   All 56 PYQs              [Download]  "23 PYQs, last 3 years" when a year button is picked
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
  ...all
}: View & {
  /** The language switch's second language, where a question here is translated (lib/pyqs/langSwitch). */
  langSwitch: AltLang | null;
  /** All years · Last 5 years · Last 3 years (those that differ from All). */
  ranges: YearChoice[];
  /** One choice per year, newest first, shown after a tap on More. */
  more: YearChoice[];
  /** The chapter's Top 10 most asked, where it has one. */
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

  const chip =
    "inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-wait";

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {allHeading && <h2 className="mr-auto text-lg font-semibold">{allHeading}</h2>}
        {topTenHref && !allHeading && (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="min-h-10 shrink-0 rounded-full border-orange-200 bg-orange-50 px-4 text-orange-900 hover:bg-orange-100 dark:border-orange-900 dark:bg-orange-950 dark:text-orange-100"
          >
            <Link href={topTenHref} prefetch={false}>
              <Flame className="mr-1.5 h-4 w-4 shrink-0" aria-hidden />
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
      {langSwitch && <QuestionLangSwitch alt={langSwitch} size="md" className="mb-3" />}
      {ranges.length > 0 && (
        <div
          role="group"
          aria-label="Years"
          className="scroll-fade-x -mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1 max-sm:pr-8"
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
                className={`${chip} ${
                  on
                    ? "border-brand bg-brand text-brand-foreground"
                    : "bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {busy === c.key && (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                )}
                {c.label}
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
              className={`${chip} bg-card text-muted-foreground hover:text-foreground`}
            >
              More
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      )}
      {heading && <h2 className="section-title mb-3">{heading}</h2>}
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
