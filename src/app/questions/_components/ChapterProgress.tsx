"use client";

import { useEffect, useState } from "react";
import { useSignedIn } from "@/components/auth/useSignedIn";
import { createTypedBrowserClient } from "@/lib/supabase/client";

/**
 * "Your progress: 12 of 176 answered · 9 right" on a PYQs chapter page, for a
 * signed-in student who has answered something here (get_my_chapter_progress,
 * migration 0311: one row per chapter, the student's own answers only). Read
 * after load, so the page stays one cached copy; nothing shows until then, and
 * nothing for anyone else.
 */
export default function ChapterProgress({
  examId,
  chapterId,
  kind,
  total,
}: {
  examId: string;
  chapterId: string;
  kind: "pyq" | "practice";
  total: number;
}) {
  const { signedIn, loading } = useSignedIn();
  const [mine, setMine] = useState<{ answered: number; right: number } | null>(null);

  useEffect(() => {
    if (loading || !signedIn) return;
    let live = true;
    (async () => {
      const { data, error } = await createTypedBrowserClient().rpc("get_my_chapter_progress", { p_exam_id: examId, p_kind: kind });
      if (error) {
        console.error("chapter progress read failed", error.message);
        return;
      }
      const row = (data ?? []).find((r) => r.chapter_id === chapterId);
      if (live && row) setMine({ answered: Number(row.answered), right: Number(row.right) });
    })();
    return () => {
      live = false;
    };
  }, [loading, signedIn, examId, chapterId, kind]);

  if (!mine || mine.answered === 0) return null;
  const pct = Math.min(100, Math.max(2, Math.round((mine.answered / Math.max(1, total)) * 100)));
  return (
    <div className="mt-4 rounded-lg border bg-card px-4 py-3">
      <p className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-semibold">Your progress</span>
        <span className="text-muted-foreground">
          {Math.min(mine.answered, total)} of {total} answered · {mine.right} right
        </span>
      </p>
      <div
        className="mt-2 h-2 rounded-full bg-muted"
        role="progressbar"
        aria-label="Questions answered in this chapter"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={Math.min(mine.answered, total)}
      >
        <div className="h-2 rounded-full bg-brand" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
