"use client";

import { useEffect, useState } from "react";
import { useSignedIn } from "@/components/auth/useSignedIn";
import { createTypedBrowserClient } from "@/lib/supabase/client";
import type { MyAnswer } from "@/lib/pyqs/chapterMarks";

/**
 * A signed-in student's answers in one chapter (get_my_chapter_answers,
 * migration 0312): the progress line, each topic's done count, the marks on
 * the cards and "Hide questions I've done" all read this one call. null while
 * loading, after a failed read, and for anyone signed out (nothing is read).
 */
const cache = new Map<string, { at: number; p: Promise<MyAnswer[] | null> }>();
/** Shared by the parts of one page view; coming back to the chapter reads afresh. */
const FRESH_MS = 10_000;

function load(chapterId: string, kind: "pyq" | "practice"): Promise<MyAnswer[] | null> {
  const key = `${chapterId}:${kind}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < FRESH_MS) return hit.p;
  const p = (async () => {
    const { data, error } = await createTypedBrowserClient().rpc("get_my_chapter_answers", {
      p_chapter_id: chapterId,
      p_kind: kind,
    });
    if (error) {
      console.error("pyqs: chapter answers read failed", error.message);
      cache.delete(key);
      return null;
    }
    // The generated types say string / boolean; the function returns null for
    // a question with no topic and for an answer that was only revealed.
    return (data ?? []).map((r) => ({
      questionId: r.question_id,
      subtopicId: (r.subtopic_id as string | null) ?? null,
      isRight: (r.is_right as boolean | null) ?? null,
      chose: (r.chose as string | null) ?? null,
      lastAt: r.last_at,
    }));
  })();
  cache.set(key, { at: Date.now(), p });
  return p;
}

/** The answers as they are now, for a tap on Continue: some were given on this page after it loaded. */
export function readMyChapterAnswers(chapterId: string, kind: "pyq" | "practice"): Promise<MyAnswer[] | null> {
  cache.delete(`${chapterId}:${kind}`);
  return load(chapterId, kind);
}

export function useMyChapterAnswers(chapterId: string, kind: "pyq" | "practice"): MyAnswer[] | null {
  const { signedIn, loading } = useSignedIn();
  const [answers, setAnswers] = useState<MyAnswer[] | null>(null);
  useEffect(() => {
    if (loading || !signedIn) return;
    let live = true;
    void load(chapterId, kind).then((a) => {
      if (live) setAnswers(a);
    });
    return () => {
      live = false;
    };
  }, [loading, signedIn, chapterId, kind]);
  return answers;
}
