"use client";

import { useEffect, useState } from "react";
import { useSignedIn } from "@/components/auth/useSignedIn";
import { createTypedBrowserClient } from "@/lib/supabase/client";
import type { ChapterProgress } from "@/lib/pyqs/forYou";

/**
 * A signed-in student's answers per chapter of one exam (get_my_pyq_progress,
 * migrations 0312 + 0313), read once per page and shared by the exam page's
 * "For you" cards and its chapter chips. null while loading, after a failed
 * read, and for anyone signed out (nothing is read for them).
 */
const cache = new Map<string, { at: number; p: Promise<ChapterProgress[] | null> }>();
/** Shared by the components of one page view; a later visit (back from a chapter) reads afresh. */
const FRESH_MS = 10_000;

function load(examId: string, kind: "pyq" | "practice"): Promise<ChapterProgress[] | null> {
  const key = `${examId}:${kind}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < FRESH_MS) return hit.p;
  const p = (async () => {
    const { data, error } = await createTypedBrowserClient().rpc("get_my_pyq_progress", {
      p_exam_id: examId,
      p_kind: kind,
    });
    if (error) {
      console.error("pyqs: progress read failed", error.message);
      cache.delete(key);
      return null;
    }
    return (data ?? []).map((r) => ({
      chapterId: r.chapter_id,
      answered: Number(r.answered),
      graded: Number(r.graded),
      right: Number(r.right),
      lastAt: r.last_at,
    }));
  })();
  cache.set(key, { at: Date.now(), p });
  return p;
}

export function useMyPyqProgress(
  examId: string,
  kind: "pyq" | "practice"
): { signedIn: boolean; loading: boolean; progress: ChapterProgress[] | null } {
  const { signedIn, loading } = useSignedIn();
  const [progress, setProgress] = useState<ChapterProgress[] | null>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (loading || !signedIn) return;
    let live = true;
    void load(examId, kind).then((p) => {
      if (!live) return;
      setProgress(p);
      setDone(true);
    });
    return () => {
      live = false;
    };
  }, [loading, signedIn, examId, kind]);
  return { signedIn, loading: loading || (signedIn && !done), progress };
}
