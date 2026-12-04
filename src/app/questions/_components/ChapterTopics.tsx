"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Loader2 } from "lucide-react";
import { toast } from "sonner";
import QuestionListView from "@/app/browse/QuestionListView";
import type { QuestionRow } from "@/lib/questions/query";
import type { QuestionResources } from "@/lib/links/questionResources";
import { readBackTrip } from "@/components/reveal/backToQuestionStore";
import { returnsTo } from "@/lib/browse/backToQuestion";
import { moreLabel, TOPIC_FIRST_SHOWN, TOPIC_MORE_STEP, TOPIC_OTHERS_SHOWN } from "@/lib/pyqs/topics";
import { topicMoreQuery } from "@/lib/pyqs/topicRequest";

export type ChapterTopic = {
  subtopicId: string | null;
  name: string;
  /** "90 PYQs · about 5 a paper". */
  line: string;
  /** Every PUBLIC question of the topic, not just the ones in the page. */
  count: number;
  /** The questions in the page's HTML, in order; the first few show, the rest wait hidden for Show more. */
  rows: QuestionRow[];
};

type Links = Record<string, string>;
type MoreBody = { rows: QuestionRow[]; resourcesById: Record<string, QuestionResources>; paperLinks: Links; pageLinks: Links };

/**
 * A chapter's questions, one section per topic, like the board reader's
 * sections (step 4 of the PYQs tab plan, owner OK 2026-12-04; mockup:
 * claude.ai/artifact/UDDL7UFugJeM2xEgUB6jQn). The first topic opens with 10
 * questions, the others hold 5 until opened. Every question the server sent
 * is in the HTML, hidden or not, so search engines read the same page as
 * before. "Show more" first reveals the hidden ones, then fetches 10 at a
 * time from GET /api/questions/topic.
 */
export default function ChapterTopics({
  topics,
  chapter,
  resourcesById,
  paperLinks,
  pageLinks,
  supabaseUrl,
}: {
  topics: ChapterTopic[];
  chapter: { examSlug: string; subjectSlug: string; chapterSlug: string };
  resourcesById: Record<string, QuestionResources>;
  paperLinks: Links;
  pageLinks: Links;
  supabaseUrl: string;
}) {
  const [open, setOpen] = useState<boolean[]>(() => topics.map((_, i) => i === 0));
  const [shown, setShown] = useState<number[]>(() =>
    topics.map((t, i) => Math.min(t.rows.length, i === 0 ? TOPIC_FIRST_SHOWN : TOPIC_OTHERS_SHOWN))
  );
  const [extra, setExtra] = useState<QuestionRow[][]>(() => topics.map(() => []));
  const [more, setMore] = useState<Omit<MoreBody, "rows">>({ resourcesById: {}, paperLinks: {}, pageLinks: {} });
  const [done, setDone] = useState<boolean[]>(() => topics.map(() => false));
  const [busy, setBusy] = useState<number | null>(null);

  const resources = useMemo(() => ({ ...resourcesById, ...more.resourcesById }), [resourcesById, more.resourcesById]);
  const papers = useMemo(() => new Map(Object.entries({ ...paperLinks, ...more.paperLinks })), [paperLinks, more.paperLinks]);
  const pages = useMemo(() => new Map(Object.entries({ ...pageLinks, ...more.pageLinks })), [pageLinks, more.pageLinks]);

  // Back from notes to a question that sits in a closed topic, or below its
  // Show more: open the topic down to it, so the card can restore itself.
  useEffect(() => {
    const trip = readBackTrip();
    if (!trip) return;
    topics.forEach((t, i) => {
      const k = t.rows.findIndex((q) => returnsTo(trip, q.id, window.location));
      if (k < 0) return;
      setOpen((o) => o.map((v, j) => (j === i ? true : v)));
      setShown((s) => s.map((v, j) => (j === i ? Math.max(v, k + 1) : v)));
    });
  }, [topics]);

  async function showMore(i: number) {
    const t = topics[i];
    const all = [...t.rows, ...extra[i]];
    const target = shown[i] + TOPIC_MORE_STEP;
    // Enough already in the page (or nothing more to fetch): reveal them.
    if (all.length >= target || all.length >= t.count || done[i]) {
      setShown((s) => s.map((v, j) => (j === i ? Math.min(all.length, target) : v)));
      return;
    }
    setBusy(i);
    try {
      const res = await fetch(`/api/questions/topic?${topicMoreQuery({ ...chapter, subtopicId: t.subtopicId, offset: all.length })}`);
      if (!res.ok) throw new Error(String(res.status));
      const body = (await res.json()) as MoreBody;
      const have = new Set(all.map((q) => q.id));
      const fresh = body.rows.filter((q) => !have.has(q.id));
      setMore((m) => ({
        resourcesById: { ...m.resourcesById, ...body.resourcesById },
        paperLinks: { ...m.paperLinks, ...body.paperLinks },
        pageLinks: { ...m.pageLinks, ...body.pageLinks },
      }));
      setExtra((e) => e.map((v, j) => (j === i ? [...v, ...fresh] : v)));
      setShown((s) => s.map((v, j) => (j === i ? Math.min(all.length + fresh.length, target) : v)));
      // Short of a full page: the topic has no more (some may have gone private since the page was cached).
      if (body.rows.length < TOPIC_MORE_STEP) setDone((d) => d.map((v, j) => (j === i ? true : v)));
    } catch (e) {
      console.error("chapter topics: show more failed", e instanceof Error ? e.message : e);
      toast.error("Could not load more questions. Check your connection and try again.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-3">
      {topics.map((t, i) => {
        const rows = [...t.rows, ...extra[i]];
        const n = shown[i];
        const label = moreLabel(done[i] ? rows.length : Math.max(t.count, rows.length), n);
        const id = `topic-${i + 1}`;
        return (
          <section key={t.subtopicId ?? "other"} aria-labelledby={`${id}-name`} className="overflow-hidden rounded-xl border bg-card">
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={open[i]}
                aria-controls={`${id}-body`}
                onClick={() => setOpen((o) => o.map((v, j) => (j === i ? !v : v)))}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                <span className="icon-tile flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[13px] font-bold">{i + 1}</span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span id={`${id}-name`} className="text-[15px] font-semibold leading-snug">
                    {t.name}
                  </span>
                  <span className="text-sm font-normal text-muted-foreground">{t.line}</span>
                </span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open[i] ? "rotate-180" : ""}`} aria-hidden />
              </button>
            </h3>
            <div id={`${id}-body`} hidden={!open[i]} className="border-t px-3 py-3 sm:px-4">
              <QuestionListView
                questions={rows.slice(0, n)}
                pageOffset={0}
                canEdit={false}
                isLoggedIn={false}
                supabaseUrl={supabaseUrl}
                includeExam={false}
                breadcrumbFixed={{ subject: true, chapter: true, subtopic: true }}
                resourcesById={resources}
                paperLinks={papers}
                pageLinks={pages}
              />
              {rows.length > n && (
                <div hidden>
                  <QuestionListView
                    questions={rows.slice(n)}
                    pageOffset={n}
                    canEdit={false}
                    isLoggedIn={false}
                    supabaseUrl={supabaseUrl}
                    includeExam={false}
                    breadcrumbFixed={{ subject: true, chapter: true, subtopic: true }}
                    resourcesById={resources}
                    paperLinks={papers}
                    pageLinks={pages}
                  />
                </div>
              )}
              {label && (
                <button
                  type="button"
                  onClick={() => showMore(i)}
                  disabled={busy === i}
                  className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border text-sm font-semibold text-brand-accent transition-colors hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
                >
                  {busy === i && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                  {label}
                </button>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
