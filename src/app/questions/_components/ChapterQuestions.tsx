"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { QuestionResources } from "@/lib/links/questionResources";
import type { YearChoice, YearChoiceKey } from "@/lib/pyqs/yearChoices";
import { topicYearsQuery } from "@/lib/pyqs/topicRequest";
import { yearsBetween } from "@/lib/pyqs/yearChoices";
import { topicsHeading } from "@/lib/pyqs/topics";
import type { AltLang } from "@/lib/i18n/bilingual";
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
 * A PYQs chapter's questions with its year buttons (2026-12-04): All years ·
 * Last 5 years · Last 3 years · the latest year (lib/pyqs/yearChoices). All
 * years is the page's own HTML; another button fetches that view once from
 * GET /api/questions/topics and keeps it, so tapping back is instant. The
 * topics are remounted per view, so each opens fresh at its first topic.
 */
export default function ChapterQuestions({
  choices,
  chapter,
  supabaseUrl,
  chapterId,
  kind,
  examId,
  subjectId,
  maxYear,
  altLang,
  taught,
  ...all
}: View & {
  choices: YearChoice[];
  chapterId: string;
  kind: "pyq" | "practice";
  examId: string;
  subjectId: string;
  /** The chapter's latest year, the end of an open "Last N years" range in a download. */
  maxYear: number | null;
  altLang: AltLang | null;
  /** The chapter's topics are in teaching order (else biggest first). */
  taught: boolean;
  chapter: { examSlug: string; subjectSlug: string; chapterSlug: string };
  supabaseUrl: string;
}) {
  const [picked, setPicked] = useState<YearChoiceKey>("all");
  const [views, setViews] = useState<Partial<Record<YearChoiceKey, View>>>({
    all,
  });
  const [busy, setBusy] = useState<YearChoiceKey | null>(null);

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
  const choice = choices.find((c) => c.key === picked);
  const count = view.topics.reduce((n, t) => n + t.count, 0);
  const heading = topicsHeading(view.topics, taught);
  const downloadYears =
    choice && choice.from !== null
      ? yearsBetween(choice.from, choice.to ?? maxYear)
      : [];

  return (
    <>
      {heading && <h2 className="section-title mb-3">{heading}</h2>}
      <div className="mb-3 flex items-start justify-end gap-2">
        {choices.length > 0 && (
          <div
            role="group"
            aria-label="Years"
            className="-mx-1 flex min-w-0 flex-1 gap-2 overflow-x-auto px-1 pb-1"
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
                  className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-wait ${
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
          </div>
        )}
        <ChapterDownload
          examId={examId}
          subjectId={subjectId}
          chapterId={chapterId}
          kind={kind}
          years={downloadYears}
          count={count}
          hasYearButtons={choices.length > 0}
          altLang={altLang}
        />
      </div>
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
