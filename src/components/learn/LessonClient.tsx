"use client";

import Link from "next/link";
import { useContext, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sendActivityOnce } from "@/lib/activity/clientBeacon";
import { trackFunnelOnce } from "@/lib/analytics/trackFunnel";
import { isReviewDue } from "@/lib/learn/engine/review";
import { type Home, type LearnerState, lessonView, type neighbours, nextAfterMastery, pickHome, type Pool } from "@/lib/learn/lessonState";
import { chapterHref, lessonHref } from "@/lib/learn/links";
import type { RenderedSlide } from "@/lib/learn/lesson/renderDeck";
import type { LessonItem } from "@/lib/learn/query";
import { LessonHostContext } from "./lessonHost";
import { LessonStage } from "./LessonStage";
import { type Attempt, QuestionPanel, type StartProgress } from "./QuestionPanel";
import { useLessonVisit } from "./useLessonVisit";

/**
 * A lesson page's live part. The page around it is cached and the same for everyone; this asks
 * /api/learn/progress who is looking. A guest (401) sees every lesson and is told what it builds
 * on; a signed-in student follows the unlock rule (decision, 2026-10-27), resumes at the questions
 * if they have answered here before, and has their answers saved.
 */

export type HomeWithScope = Home & {
  /** The course as PYQ Vault names it ("NDA Maths"), for the breadcrumb. */
  courseLabel: string;
  scope: string[];
  /** The concept's place in this course chapter, with the concepts either side. */
  place: ReturnType<typeof neighbours>;
};

type ProgressRow = {
  chapter: string;
  code: string;
  state: LearnerState;
  streak: number;
  to_retry: number;
  review_correct: number;
  next_review_at: string | null;
};

type Viewer =
  | { kind: "loading" }
  | { kind: "guest" }
  | { kind: "student"; userId: string; progress: ProgressRow[]; attempts: Attempt[] };

export function LessonClient({
  chapter,
  code,
  slug,
  title,
  slides,
  items,
  pool,
  homes,
  course: courseProp,
  fill = false,
  onClose,
}: {
  chapter: string;
  code: string;
  slug: string;
  title: string;
  slides: RenderedSlide[];
  items: LessonItem[];
  pool: Pool;
  homes: HomeWithScope[];
  /** The course the student came from, where the page address does not say (the lesson in V). */
  course?: string | null;
  /**
   * Played full screen in V (2026-11-22): the stage fills the frame (LessonStage `fill`), and the
   * lesson opens even where Learn would lock it (owner: a student sent here at the moment they
   * are stuck gets the lesson, told what it builds on, never "Not unlocked yet").
   */
  fill?: boolean;
  /** The lesson in V: its header's button closes the lesson (LearnLessonOverlay). */
  onClose?: () => void;
}) {
  // Read after mount, not with useSearchParams: that would leave the lesson out of the cached HTML
  // (the slides are what search engines index). The query only picks links and the refresher.
  const [query, setQuery] = useState<{ course: string | null; from: string | null }>({ course: null, from: null });
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setQuery({ course: q.get("course"), from: q.get("from") });
  }, []);
  const from = query.from;
  const home = pickHome(homes, courseProp ?? query.course);
  const course = home?.course ?? null;
  const [viewer, setViewer] = useState<Viewer>({ kind: "loading" });

  useEffect(() => {
    let active = true;
    const q = new URLSearchParams({ chapters: chapter, concept: `${chapter}/${slug}` });
    fetch(`/api/learn/progress?${q}`)
      .then(async (res) => {
        if (!active) return;
        if (res.status === 401) return setViewer({ kind: "guest" });
        const body = await res.json();
        if (!body.ok) throw new Error(body.error);
        setViewer({
          kind: "student",
          userId: body.data.userId,
          progress: body.data.progress,
          attempts: (body.data.attempts as { item_id: string; correct: boolean }[]).map((a) => ({ itemId: a.item_id, correct: a.correct })),
        });
      })
      .catch((e) => {
        // A failed read leaves the lesson usable as a guest would see it; answers still record if signed in.
        console.error("learn: loading progress failed", e);
        if (active) setViewer({ kind: "guest" });
      });
    return () => {
      active = false;
    };
  }, [chapter, slug]);

  // A lesson begun (2026-10-28): every visitor's first move counts in Vercel; a signed-in student's
  // is also a row (surface_viewed 'learn_start'), so the experiment can tell "came and left before
  // a question" from "never came". Waits for the viewer, as a tap can beat the progress read.
  const [begun, setBegun] = useState(false);
  useEffect(() => {
    if (!begun || viewer.kind === "loading") return;
    const path = lessonHref(chapter, slug);
    trackFunnelOnce("learn_lesson_start", path, { signedIn: viewer.kind === "student", chapter });
    if (viewer.kind === "student") sendActivityOnce(`learn_start:${path}`, { kind: "surface_viewed", surface: "learn_start", path });
  }, [begun, viewer.kind, chapter, slug]);

  const student = viewer.kind === "student" ? viewer : null;
  const learner = useMemo(
    () => new Map((student?.progress ?? []).filter((r) => r.chapter === chapter).map((r) => [r.code, r.state] as const)),
    [student, chapter],
  );
  const view = lessonView({ pool, scope: home ? new Set(home.scope) : undefined, code, learner, signedIn: student !== null, from });
  const own = student?.progress.find((r) => r.chapter === chapter && r.code === code);
  const mapHref = home ? chapterHref(home.course, home.chapter) : null;
  const questionsIndex = slides.findIndex((s) => s.kind === "questions");
  const lockedPage = student !== null && view.locked && !fill;
  // On its page, filling the screen through the player (lessonHost): laid out as in V.
  const host = useContext(LessonHostContext);
  const filled = fill || !!host?.filled;
  // A lesson loaded in place that turns out locked goes back to the page, where its card shows.
  const exitHost = lockedPage && host?.filled ? host.exit : null;
  useEffect(() => {
    exitHost?.();
  }, [exitHost]);

  // How far through the slides this visit got (2026-11-25, lib/learn/visit). A locked lesson shows
  // no slides, so it is no visit.
  const onSlide = useLessonVisit({
    path: lessonHref(chapter, slug),
    slides: slides.length,
    questionsIndex,
    place: fill ? "v" : "page",
    signedIn: student !== null && !lockedPage,
  });

  if (lockedPage) {
    return (
      <div className="mx-auto mt-6 max-w-lg rounded-2xl border bg-card p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-muted text-muted-foreground">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-2xl font-semibold">Not unlocked yet</h2>
        <p className="mt-2 text-muted-foreground">This concept builds on earlier ones. Master these first:</p>
        <ul className="mt-4 space-y-2">
          {view.buildsOn.map((b) => (
            <li key={b.slug}>
              <Link href={lessonHref(chapter, b.slug, { course })} className="font-medium text-brand-accent underline underline-offset-2">
                {b.title}
              </Link>
            </li>
          ))}
        </ul>
        {mapHref && (
          <Button asChild variant="outline" className="mt-6">
            <Link href={mapHref}>Back to the chapter</Link>
          </Button>
        )}
      </div>
    );
  }

  const answeredBefore = (student?.attempts.length ?? 0) > 0;
  const start: StartProgress = {
    streak: own?.streak ?? 0,
    toRetry: own?.to_retry ?? 0,
    mastered: own?.state === "mastered",
    reviewDue: own ? isReviewDue(own.state, own.next_review_at, Date.now()) : false,
    reviewCorrect: own?.review_correct ?? 0,
  };
  const place = home?.place ?? null;
  // "Builds on" rides at the top of the first slide (2026-12-24), so it costs the stage no height.
  const buildsOn =
    (viewer.kind === "guest" || (fill && view.locked)) && view.buildsOn.length > 0 ? (
      <p className="rounded-xl border bg-card px-4 py-3 font-sans text-sm">
        <span className="font-medium">Builds on: </span>
        {view.buildsOn.map((b, i) => (
          <span key={b.slug}>
            {i > 0 && ", "}
            <Link href={lessonHref(chapter, b.slug, { course })} className="text-brand-accent underline underline-offset-2">
              {b.title}
            </Link>
          </span>
        ))}
        .{" "}
        {viewer.kind === "guest" && <span className="text-muted-foreground">Sign up to save progress and unlock concepts in order.</span>}
      </p>
    ) : null;
  const edges = {
    before: place?.prev ? { href: lessonHref(place.prev.chapter, place.prev.slug, { course }), label: place.prev.title } : null,
    after: place?.next ? { href: lessonHref(place.next.chapter, place.next.slug, { course }), label: place.next.title } : null,
  };

  const content = (
    <>
      {/* Played in V the place rides in the stage's header; on the page it sits above the stage. */}
      {place && home && !filled && (
        <p className="mb-3 text-sm text-muted-foreground">
          Concept {place.index} of {place.total} in{" "}
          <Link href={chapterHref(home.course, home.chapter)} className="font-medium text-brand-accent underline-offset-2 hover:underline">
            {home.chapterTitle}
          </Link>
        </p>
      )}
      <LessonStage
        slides={slides}
        label={`${title} lesson`}
        fill={fill}
        frame={{ title, place: place ? { index: place.index, total: place.total } : null }}
        edges={edges}
        intro={buildsOn}
        onClose={onClose}
        onBegin={() => setBegun(true)}
        onSlide={onSlide}
        // A refresher always starts at the beginning: rereading is the point.
        startIndex={answeredBefore && !view.refresher ? questionsIndex : 0}
        banner={
          view.refresher && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-amber-50 px-5 py-2.5 text-sm dark:bg-amber-950/30">
              <span>
                <span className="font-semibold">Refresher</span> for {view.refresher.title}
              </span>
              <Link href={lessonHref(chapter, view.refresher.slug, { course })} className="font-medium text-brand-accent underline underline-offset-2">
                Back to {view.refresher.title}
              </Link>
            </div>
          )
        }
        questions={({ active, reread }) => (
          // Kept mounted so the current question and its feedback survive a trip back through the slides.
          <div hidden={!active} className="mx-auto mt-2 max-w-3xl md:text-lg">
            {viewer.kind === "loading" ? (
              <p className="text-muted-foreground">Loading…</p>
            ) : items.length === 0 ? (
              <p className="text-muted-foreground">Questions for this concept are on their way.</p>
            ) : (
              <QuestionPanel
                // A new viewer (progress loaded) starts the panel afresh.
                key={student ? student.userId : "guest"}
                title={title}
                chapter={chapter}
                conceptSlug={slug}
                course={course}
                mapHref={mapHref}
                items={items}
                signedIn={student !== null}
                userId={student?.userId ?? null}
                initialAttempts={student?.attempts ?? []}
                start={start}
                // Course order, as the footer link (owner, 2026-12-24).
                next={nextAfterMastery(place, view.next, chapter)}
                refresher={view.refresher}
                onReread={reread}
              />
            )}
          </div>
        )}
      />
      {/* Filled, the concepts either side take the stage's footer slots instead (footerSlots). */}
      {place && (place.prev || place.next) && !filled && (
        <nav aria-label="Concepts in this chapter" className="mt-4 flex flex-wrap justify-between gap-3 text-sm">
          {place.prev ? (
            <Link
              href={lessonHref(place.prev.chapter, place.prev.slug, { course })}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {place.prev.title}
            </Link>
          ) : (
            <span />
          )}
          {place.next && (
            <Link
              href={lessonHref(place.next.chapter, place.next.slug, { course })}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-medium text-brand-accent hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {place.next.title}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </nav>
      )}
    </>
  );
  // Played in V the lesson fills its frame; on its page it sits in the page's flow.
  return filled ? <div className="flex min-h-0 flex-1 flex-col">{content}</div> : content;
}
