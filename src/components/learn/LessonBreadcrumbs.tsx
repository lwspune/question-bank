"use client";

import { useSyncExternalStore } from "react";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { LEARN_HUB } from "@/lib/learn/links";
import { pickHome } from "@/lib/learn/lessonState";

// The address never changes under a mounted page, so there is nothing to subscribe to.
const noSubscribe = () => () => {};
const courseInAddress = () => new URLSearchParams(window.location.search).get("course");
const noCourse = () => null;

export type CrumbHome = { course: string; courseLabel: string; courseHref: string; chapterTitle: string; chapterHref: string };

/**
 * A lesson page's breadcrumb (2026-12-24). One page serves every course that teaches the concept,
 * so the trail follows `?course=`, the course the student came from, by the lesson's own rule
 * (pickHome). Read in the browser only: the cached page, and hydration, show the first course.
 */

export function LessonBreadcrumbs({ homes, title, className }: { homes: CrumbHome[]; title: string; className?: string }) {
  const course = useSyncExternalStore(noSubscribe, courseInAddress, noCourse);
  const home = pickHome(homes, course);
  return (
    <Breadcrumbs
      className={className}
      items={[
        { href: LEARN_HUB, label: "Learn" },
        ...(home
          ? [
              { href: home.courseHref, label: home.courseLabel },
              { href: home.chapterHref, label: home.chapterTitle },
            ]
          : []),
        { label: title },
      ]}
    />
  );
}
