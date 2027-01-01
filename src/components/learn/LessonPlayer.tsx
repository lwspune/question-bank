"use client";

import { type MouseEvent, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { RenderedSlide } from "@/lib/learn/lesson/renderDeck";
import { inPlaceLesson } from "@/lib/learn/lesson/navigation";
import type { Pool } from "@/lib/learn/lessonState";
import type { LessonItem } from "@/lib/learn/query";
import type { LessonVideo } from "@/lib/learn/video";
import { LessonBreadcrumbs } from "./LessonBreadcrumbs";
import { type HomeWithScope, LessonClient } from "./LessonClient";
import { type LessonHost, LessonHostContext, subscribeFullscreen } from "./lessonHost";
import PreviewSpot, { focusIn } from "@/components/featurePreview/PreviewSpot";

export type PlayerLesson = {
  chapter: string;
  code: string;
  slug: string;
  title: string;
  group: string;
  slides: RenderedSlide[];
  items: LessonItem[];
  pool: Pool;
  homes: HomeWithScope[];
  video: LessonVideo | null;
};

/**
 * A lesson page's lesson, its breadcrumb and heading (2026-12-24). It holds the element the lesson
 * fills the screen with (lessonHost), so while the lesson fills the screen a tapped lesson link
 * (Next concept, the concepts either side, Builds on) loads that lesson here through
 * /api/learn/lesson, as V's lesson window does, and the student stays in full screen. The address
 * is replaced, not pushed: sharing or reloading lands on the lesson shown, and Back returns to where
 * the student was before the lessons. Outside full screen links are plain links, as before.
 */
export function LessonPlayer({ lesson: first }: { lesson: PlayerLesson }) {
  const [lesson, setLesson] = useState(first);
  const [covering, setCovering] = useState(false);
  const [loading, setLoading] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  // The Learn preview (lib/featurePreview) opens under the title of the first lesson a student opens.
  const titleRef = useRef<HTMLDivElement>(null);
  const isFullscreen = useSyncExternalStore(
    subscribeFullscreen,
    () => document.fullscreenElement !== null && document.fullscreenElement === hostRef.current,
    () => false,
  );
  const filled = isFullscreen || covering;
  const exit = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    setCovering(false);
  }, []);
  const host = useMemo<LessonHost>(() => ({ ref: hostRef, covering, setCovering, filled, exit }), [covering, filled, exit]);

  // A lesson loaded in place: focus its video's Play or its first slide's heading, as the link that was tapped is gone.
  const swapped = useRef(false);
  useEffect(() => {
    if (!swapped.current) return;
    const el = hostRef.current;
    (el?.querySelector<HTMLElement>("[data-video-play]") ?? el?.querySelector<HTMLElement>('h2[tabindex="-1"]'))?.focus({ preventScroll: true });
  }, [lesson]);

  async function loadInPlace(e: MouseEvent<HTMLDivElement>) {
    const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
    const target = inPlaceLesson(a?.getAttribute("href") ?? null, {
      filled,
      modified: e.metaKey || e.ctrlKey || e.shiftKey || e.altKey,
    });
    if (!target) return;
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/learn/lesson?${new URLSearchParams({ chapter: target.chapter, concept: target.concept })}`);
      const body = await res.json();
      if (!body.ok) throw new Error(body.error);
      const next = body.data as PlayerLesson;
      // Before the new lesson mounts: LessonClient reads ?course= and ?from= from the address.
      window.history.replaceState(null, "", target.href);
      const suffix = document.title.lastIndexOf(" · ");
      document.title = `${next.title}: ${next.homes[0]?.chapterTitle ?? next.title} lesson${suffix >= 0 ? document.title.slice(suffix) : ""}`;
      swapped.current = true;
      setLesson(next);
    } catch (err) {
      // The lesson's own page still works, out of full screen.
      console.error("learn: loading a lesson in place failed", target.href, err);
      window.location.assign(target.href);
    } finally {
      setLoading(false);
    }
  }

  return (
    <LessonHostContext.Provider value={host}>
      <LessonBreadcrumbs className="mb-3" homes={lesson.homes} title={lesson.title} />
      <div ref={titleRef} className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{lesson.title}</h1>
        <p className="pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{lesson.group}</p>
      </div>
      <PreviewSpot
        feature="learn"
        anchorRef={titleRef}
        available={!filled}
        className="-mt-2 mb-4"
        onGotIt={() => focusIn(hostRef.current, "button")}
      />
      <div
        ref={hostRef}
        onClickCapture={loadInPlace}
        aria-busy={loading || undefined}
        className={
          covering
            ? "fixed inset-0 z-[60] flex h-[100dvh] w-full flex-col bg-card"
            : isFullscreen
            ? "flex h-full w-full flex-col bg-card"
            : undefined
        }
      >
        <LessonClient
          // A new lesson starts afresh: its own slides, questions and progress.
          key={`${lesson.chapter}/${lesson.slug}`}
          chapter={lesson.chapter}
          code={lesson.code}
          slug={lesson.slug}
          title={lesson.title}
          slides={lesson.slides}
          items={lesson.items}
          pool={lesson.pool}
          homes={lesson.homes}
          video={lesson.video}
        />
      </div>
    </LessonHostContext.Provider>
  );
}
