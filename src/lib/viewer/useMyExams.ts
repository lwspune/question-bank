"use client";

import { useEffect, useState } from "react";
import type { ExamSlug } from "@/lib/exam/examContext";
import { readExamSlugFromCookieString } from "@/lib/exam/examNav";
import { useViewerSession } from "@/lib/viewer/useViewerSession";

/**
 * The viewer's own exams, for menus that list them first (2026-12-04, the
 * PYQs Exams menu): a signed-in student's target exams in their order, or a
 * signed-out visitor's chosen exam (the `qb_exam` cookie).
 *
 * Empty while loading, so the first render matches the cached server render;
 * shares useViewerSession's one header request per page.
 */
export function useMyExams(): { loading: boolean; slugs: readonly ExamSlug[] } {
  const { session, loading } = useViewerSession();
  const [cookieExam, setCookieExam] = useState<ExamSlug | null>(null);
  useEffect(() => {
    if (!loading && !session) setCookieExam(readExamSlugFromCookieString(document.cookie));
  }, [loading, session]);
  if (loading) return { loading, slugs: [] };
  if (session) return { loading, slugs: session.targetExams };
  return { loading, slugs: cookieExam ? [cookieExam] : [] };
}
