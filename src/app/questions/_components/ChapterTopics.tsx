"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { toast } from "sonner";
import QuestionListView from "@/app/browse/QuestionListView";
import type { QuestionRow } from "@/lib/questions/query";
import type { QuestionResources } from "@/lib/links/questionResources";
import { readBackTrip } from "@/components/reveal/backToQuestionStore";
import { moreLabel, TOPIC_FIRST_SHOWN, TOPIC_MORE_STEP, TOPIC_OTHERS_SHOWN } from "@/lib/pyqs/topics";
import { topicMoreQuery } from "@/lib/pyqs/topicRequest";
import { cardMark, firstUndone, resumeTopic, topicDone, type CardMark } from "@/lib/pyqs/chapterMarks";
import { questionAnchorId, returnsTo } from "@/lib/browse/backToQuestion";
import { readMyChapterAnswers, useMyChapterAnswers } from "@/lib/pyqs/useMyChapterAnswers";

/** "Hide questions I've done", remembered on this device for every chapter. */
const HIDE_DONE_KEY = "qb_pyqs_hide_done";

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
 *
 * A signed-in student's own answers (2026-12-04, useMyChapterAnswers, read
 * after load): a mark on each card, each topic's done count, the topic they
 * were last on opened as "Up next" (resumeTopic; a tap on Continue in "Your
 * progress" goes to its next question), and "Hide questions I've done"
 * (remembered on this device), with Show more skipping what is done. Done
 * counts are per topic over all years, so a year view shows marks only.
 *
 * Since the 2026-12-24 redesign (DESIGN_SPEC.md Rule 5) the topics are one
 * card with a row per topic, and each topic is `#topic-N`: the wide screen's
 * left column links there, and following the link opens the topic.
 *
 * Flashcards is one button at the top of an open topic (2026-12-29), since its
 * deck was always that topic's shown questions; the cards carry no icon.
 */
export default function ChapterTopics({
  topics,
  chapter,
  resourcesById,
  paperLinks,
  pageLinks,
  supabaseUrl,
  years = { yearFrom: null, yearTo: null },
  chapterId,
  kind,
  heading,
  continueTapped,
  onContinued,
}: {
  topics: ChapterTopic[];
  chapter: { examSlug: string; subjectSlug: string; chapterSlug: string };
  resourcesById: Record<string, QuestionResources>;
  paperLinks: Links;
  pageLinks: Links;
  supabaseUrl: string;
  /** The year button picked (ChapterQuestions); Show more stays within it. */
  years?: { yearFrom: number | null; yearTo: number | null };
  chapterId: string;
  kind: "pyq" | "practice";
  /** "5 topics, in teaching order" (topicsHeading); the Hide switch shares its line. */
  heading: string | null;
  /** Continue was tapped (ChapterQuestions); call onContinued once it is handled. */
  continueTapped: boolean;
  onContinued: () => void;
}) {
  const [open, setOpen] = useState<boolean[]>(() => topics.map((_, i) => i === 0));
  const [shown, setShown] = useState<number[]>(() =>
    topics.map((t, i) => Math.min(t.rows.length, i === 0 ? TOPIC_FIRST_SHOWN : TOPIC_OTHERS_SHOWN))
  );
  const [extra, setExtra] = useState<QuestionRow[][]>(() => topics.map(() => []));
  const [more, setMore] = useState<Omit<MoreBody, "rows">>({ resourcesById: {}, paperLinks: {}, pageLinks: {} });
  const [done, setDone] = useState<boolean[]>(() => topics.map(() => false));
  const [busy, setBusy] = useState<number | null>(null);

  const allYears = years.yearFrom === null && years.yearTo === null;
  const answers = useMyChapterAnswers(chapterId, kind);
  const doneIds = useMemo(() => new Set((answers ?? []).map((a) => a.questionId)), [answers]);
  const marks = useMemo(
    () => new Map((answers ?? []).flatMap((a) => { const m = cardMark(a); return m ? [[a.questionId, m] as [string, CardMark]] : []; })),
    [answers]
  );
  const doneByTopic = useMemo(() => topicDone(answers ?? []), [answers]);
  const [hideDone, setHideDone] = useState(false);
  const [upNext, setUpNext] = useState<number | null>(null);
  const placed = useRef(false);

  useEffect(() => {
    try {
      setHideDone(window.localStorage.getItem(HIDE_DONE_KEY) === "1");
    } catch {
      /* storage unavailable: everything shows */
    }
  }, []);

  // Up next, once the answers arrive: the topic they were last on.
  // When that is not the first, the first closes and that one opens instead.
  useEffect(() => {
    if (!answers || answers.length === 0 || !allYears || placed.current) return;
    placed.current = true;
    const i = resumeTopic(topics, answers)?.index ?? 0;
    if (i === 0) return;
    setUpNext(i);
    setOpen((o) => o.map((v, j) => (j === i ? true : j === 0 ? false : v)));
  }, [answers, allYears, topics]);

  function toggleHideDone() {
    const next = !hideDone;
    setHideDone(next);
    try {
      window.localStorage.setItem(HIDE_DONE_KEY, next ? "1" : "0");
    } catch {
      /* not remembered, still applied */
    }
  }

  const visibleOf = (rows: QuestionRow[]) => (hideDone ? rows.filter((q) => !doneIds.has(q.id)) : rows);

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

  // A "#topic-N" link (the wide screen's left column, or a shared URL) opens that topic.
  useEffect(() => {
    function openFromHash() {
      const m = window.location.hash.match(/^#topic-(\d+)$/);
      const i = m ? Number(m[1]) - 1 : -1;
      if (i < 0 || i >= topics.length) return;
      setOpen((o) => o.map((v, j) => (j === i ? true : v)));
      requestAnimationFrame(() => document.getElementById(`topic-${i + 1}`)?.scrollIntoView({ block: "start" }));
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [topics.length]);

  async function goToNext() {
    const fresh = (await readMyChapterAnswers(chapterId, kind)) ?? answers ?? [];
    const i = resumeTopic(topics, fresh)?.index;
    if (i === undefined) {
      toast.success("You have done every question in this chapter.");
      return;
    }
    const doneNow = new Set(fresh.map((a) => a.questionId));
    let all = [...topics[i].rows, ...extra[i]];
    setBusy(i);
    try {
      while (firstUndone(all, doneNow) < 0 && all.length < topics[i].count) {
        const { fresh: rows, end } = await fetchMore(i, all);
        all = [...all, ...rows];
        if (end || rows.length === 0) break;
      }
    } catch (e) {
      console.error("chapter topics: continue failed", e instanceof Error ? e.message : e);
      toast.error("Could not load more questions. Check your connection and try again.");
    } finally {
      setBusy(null);
    }
    const next = all[firstUndone(all, doneNow)];
    setOpen((o) => o.map((v, j) => (j === i ? true : v)));
    if (next) {
      const at = visibleOf(all).findIndex((q) => q.id === next.id);
      setShown((s) => s.map((v, j) => (j === i ? Math.max(v, at + 1) : v)));
    }
    // After the topic is drawn open: two frames, one to commit, one to lay out.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const card = next && document.getElementById(questionAnchorId(next.id));
        scrollToQuestion(card || document.getElementById(`topic-${i + 1}`));
      })
    );
  }

  /** The topic's next page of questions, kept in state; `end` = the topic has no more. */
  async function fetchMore(i: number, all: QuestionRow[]): Promise<{ fresh: QuestionRow[]; end: boolean }> {
    const res = await fetch(`/api/questions/topic?${topicMoreQuery({ ...chapter, subtopicId: topics[i].subtopicId, offset: all.length, ...years })}`);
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
    // Short of a full page: the topic has no more (some may have gone private since the page was cached).
    const end = body.rows.length < TOPIC_MORE_STEP;
    if (end) setDone((d) => d.map((v, j) => (j === i ? true : v)));
    return { fresh, end };
  }

  async function showMore(i: number) {
    const t = topics[i];
    const all = [...t.rows, ...extra[i]];
    const visible = visibleOf(all);
    const target = shown[i] + TOPIC_MORE_STEP;
    // Enough already in the page (or nothing more to fetch): reveal them.
    if (visible.length >= target || all.length >= t.count || done[i]) {
      setShown((s) => s.map((v, j) => (j === i ? Math.min(visible.length, target) : v)));
      return;
    }
    setBusy(i);
    try {
      const { fresh } = await fetchMore(i, all);
      const freshVisible = visibleOf(fresh).length;
      setShown((s) => s.map((v, j) => (j === i ? Math.min(visible.length + freshVisible, target) : v)));
    } catch (e) {
      console.error("chapter topics: show more failed", e instanceof Error ? e.message : e);
      toast.error("Could not load more questions. Check your connection and try again.");
    } finally {
      setBusy(null);
    }
  }

  // Continue: open the topic they were last on at its next question not done.
  useEffect(() => {
    if (!continueTapped || !allYears) return;
    onContinued();
    void goToNext();
    // Only the tap runs this; goToNext reads the state of that moment.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [continueTapped, allYears]);

  const hideSwitch = answers !== null && answers.length > 0;

  return (
    <div className="mt-5 space-y-3">
      {(heading || hideSwitch) && (
        <div className="-mb-1 flex flex-wrap items-center justify-between gap-x-3">
          {heading && (
            <h2 className="text-ui font-semibold text-muted-foreground">
              {heading.split(",")[0]}
              {/* Beside the switch a phone has room for the count alone. */}
              <span className={hideSwitch ? "max-sm:hidden" : undefined}>{heading.slice(heading.split(",")[0].length)}</span>
            </h2>
          )}
          {hideSwitch && (
            <button
              type="button"
              role="switch"
              aria-checked={hideDone}
              aria-label="Hide questions I've done"
              onClick={toggleHideDone}
              className="inline-flex min-h-10 items-center gap-2.5 rounded-full text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${hideDone ? "bg-brand" : "bg-muted-foreground/40"}`} aria-hidden>
                <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${hideDone ? "left-[18px]" : "left-0.5"}`} />
              </span>
              <span className="sm:hidden">Hide done</span>
              <span className="max-sm:hidden">Hide questions I&apos;ve done</span>
            </button>
          )}
        </div>
      )}
      <div className="divide-y overflow-hidden rounded-card border bg-card">
      {topics.map((t, i) => {
        const raw = [...t.rows, ...extra[i]];
        const rows = visibleOf(raw);
        const n = shown[i];
        const total = done[i] ? raw.length : Math.max(t.count, raw.length);
        const doneHere = allYears
          ? Math.min(doneByTopic.get(t.subtopicId) ?? 0, total)
          : raw.filter((q) => doneIds.has(q.id)).length;
        const label = moreLabel(hideDone ? total - doneHere : total, n);
        const id = `topic-${i + 1}`;
        return (
          <section key={t.subtopicId ?? "other"} id={id} aria-labelledby={`${id}-name`} className="scroll-mt-20">
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={open[i]}
                aria-controls={`${id}-body`}
                onClick={() => setOpen((o) => o.map((v, j) => (j === i ? !v : v)))}
                className="flex min-h-[68px] w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-caption font-semibold">{i + 1}</span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span id={`${id}-name`} className="text-body font-semibold leading-tight">
                    {t.name}
                  </span>
                  <span className="text-caption font-normal text-muted-foreground">{t.line}</span>
                </span>
                {upNext === i && (
                  <span className="shrink-0 rounded-full bg-brand px-2 py-0.5 text-xs font-semibold text-brand-foreground">Up next</span>
                )}
                {allYears && answers && doneHere > 0 && (
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                      doneHere >= t.count
                        ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200"
                        : "bg-brand/10 text-brand-accent"
                    }`}
                  >
                    {doneHere >= t.count && <Check className="h-3.5 w-3.5" aria-hidden />}
                    {doneHere}/{t.count}
                    <span className="sr-only"> done</span>
                  </span>
                )}
                <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open[i] ? "rotate-180" : ""}`} aria-hidden />
              </button>
            </h3>
            <div id={`${id}-body`} hidden={!open[i]} className="border-t">
              <div className="py-3 max-sm:pt-0 sm:px-4">
              <QuestionListView
                questions={rows.slice(0, n)}
                pageOffset={0}
                canEdit={false}
                supabaseUrl={supabaseUrl}
                includeExam={false}
                breadcrumbFixed={{ subject: true, chapter: true, subtopic: true }}
                resourcesById={resources}
                paperLinks={papers}
                pageLinks={pages}
                marks={marks}
                flushOnPhone
                compactTag
                oneTopic
                deck="top"
              />
              {hideDone && rows.length === 0 && !label && (
                <p className="px-3 py-2 text-sm text-muted-foreground sm:px-0">You have done every question here.</p>
              )}
              {rows.length > n && (
                <div hidden>
                  <QuestionListView
                    questions={rows.slice(n)}
                    pageOffset={n}
                    canEdit={false}
                    supabaseUrl={supabaseUrl}
                    includeExam={false}
                    breadcrumbFixed={{ subject: true, chapter: true, subtopic: true }}
                    resourcesById={resources}
                    paperLinks={papers}
                    pageLinks={pages}
                    marks={marks}
                    flushOnPhone
                    compactTag
                    oneTopic
                    deck="none"
                  />
                </div>
              )}
              </div>
              {label && (
                <button
                  type="button"
                  onClick={() => showMore(i)}
                  disabled={busy === i}
                  className="flex min-h-12 w-full items-center gap-2 border-t px-4 text-ui font-semibold text-brand-accent transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:opacity-60"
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
    </div>
  );
}

/**
 * Brings a question to the top of the screen, under the header, and puts
 * keyboard focus on it. A question in a set comes with the set's passage while
 * both fit on the screen.
 */
function scrollToQuestion(el: HTMLElement | null) {
  if (!el) return;
  const top = (e: Element) => e.getBoundingClientRect().top;
  const set = el.closest("li")?.parentElement?.closest("li");
  const target = set && top(el) - top(set) < window.innerHeight / 2 ? set : el;
  window.scrollTo({ top: top(target) + window.scrollY - 80 });
  el.tabIndex = -1;
  el.focus({ preventScroll: true });
}
