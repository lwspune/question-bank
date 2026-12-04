"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { MessageSquare } from "lucide-react";
import { useSignedIn } from "@/components/auth/useSignedIn";
import { commentNeedsSave } from "@/lib/mocks/feedback";
import { istDay } from "@/lib/play/day";
import {
  COMMENT_MAX,
  STUDY_RATINGS,
  STUDY_RATING_LABELS,
  shouldShowMomentPrompt,
  type ShownPrompt,
  type StudyMoment,
  type StudyRating,
} from "@/lib/feedback/studyMoments";

/**
 * "How was this?" at the end of a study moment (migration 0314, 2026-12-04):
 * a drill, a notes checkpoint, a Learn lesson, a download. The mock result
 * page's one-tap rating (MockFeedback) drew 155 answers while the /me form
 * drew 15, so this is the same card: the tap saves, a re-tap changes it, and
 * the optional line saves itself after a pause and on blur.
 *
 * Signed-in students only (a row needs an account). At most ONE such prompt a
 * day per device (lib/feedback/studyMoments shouldShowMomentPrompt): the
 * browser remembers the day and the item it last asked about. Mount it only
 * once the moment has happened, so it reads the session only then.
 */

const STORAGE_KEY = "qb_moment_prompt";
const COMMENT_DEBOUNCE_MS = 1200;

function readShown(): ShownPrompt | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ShownPrompt) : null;
  } catch {
    return null;
  }
}

function writeShown(v: ShownPrompt): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(v));
  } catch {
    /* private mode: the prompt still works, the daily limit does not */
  }
}

type CommentStatus = "idle" | "saving" | "saved";

export default function StudyMomentPrompt({
  moment,
  item,
  question,
  className = "",
}: {
  moment: StudyMoment;
  /** What is being rated (lib/feedback/studyMoments: a drill's ids, a lesson path, a paper name). */
  item: string;
  /** "How was this drill?" */
  question: string;
  className?: string;
}) {
  const { signedIn, loading } = useSignedIn();
  if (loading || !signedIn) return null;
  return <DailyGate key={item} moment={moment} item={item} question={question} className={className} />;
}

/**
 * Decides ONCE, when it mounts, whether today's prompt may be this one, and
 * claims the day if so. Only ever mounted in the browser: every caller shows
 * it after something the student did (a drill finished, a score saved, a
 * file downloaded), never in the first server render.
 */
function DailyGate(props: { moment: StudyMoment; item: string; question: string; className: string }) {
  const [allowed] = useState(() => {
    if (typeof window === "undefined") return false;
    const today = istDay(new Date());
    if (!shouldShowMomentPrompt(readShown(), today, props.item)) return false;
    writeShown({ day: today, ref: props.item });
    return true;
  });
  if (!allowed) return null;
  return <Card {...props} />;
}

function Card({
  moment,
  item,
  question,
  className,
}: {
  moment: StudyMoment;
  item: string;
  question: string;
  className: string;
}) {
  const [rating, setRating] = useState<StudyRating | null>(null);
  const [comment, setComment] = useState("");
  const [ratingSaving, setRatingSaving] = useState(false);
  const [commentStatus, setCommentStatus] = useState<CommentStatus>("idle");
  const savedComment = useRef<string | null>(null);
  const ratingRef = useRef<StudyRating | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  async function post(nextRating: StudyRating, nextComment: string): Promise<boolean> {
    try {
      const res = await fetch("/api/study-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ moment, ref: item, rating: nextRating, comment: nextComment.trim() || undefined }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Could not save.");
      savedComment.current = nextComment.trim() || null;
      return true;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save your answer.");
      return false;
    }
  }

  async function pick(r: StudyRating) {
    setRating(r);
    ratingRef.current = r;
    setRatingSaving(true);
    const ok = await post(r, comment);
    setRatingSaving(false);
    if (ok) toast.success("Thanks, that helps us make it better.");
  }

  async function flushComment(text: string) {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    const current = ratingRef.current;
    if (!current || !commentNeedsSave(savedComment.current, text)) return;
    setCommentStatus("saving");
    const ok = await post(current, text);
    setCommentStatus(ok ? "saved" : "idle");
  }

  function onCommentChange(text: string) {
    setComment(text);
    setCommentStatus("idle");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void flushComment(text), COMMENT_DEBOUNCE_MS);
  }

  return (
    <section className={`rounded-xl border bg-card px-4 py-3 text-left ${className}`}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-brand-accent" aria-hidden />
          <h2 className="text-sm font-semibold">{question}</h2>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label={question}>
          {STUDY_RATINGS.map((r) => {
            const selected = rating === r;
            return (
              <button
                key={r}
                type="button"
                aria-pressed={selected}
                disabled={ratingSaving}
                onClick={() => pick(r)}
                className={[
                  "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50",
                  selected
                    ? "border-brand-accent bg-brand-accent/10 text-brand-accent"
                    : "border-input bg-background text-foreground hover:bg-accent",
                ].join(" ")}
              >
                {STUDY_RATING_LABELS[r]}
              </button>
            );
          })}
        </div>
      </div>

      {rating && (
        <div className="mt-3">
          {/* Never disabled while saving: autosave fires mid-typing. */}
          <input
            type="text"
            value={comment}
            maxLength={COMMENT_MAX}
            aria-label="Anything to add? (optional)"
            placeholder={rating === "useful" ? "What helped most? (optional)" : "What would make it better? (optional)"}
            onChange={(e) => onCommentChange(e.target.value)}
            onBlur={() => void flushComment(comment)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <p className="mt-1 h-4 text-xs text-muted-foreground" aria-live="polite">
            {commentStatus === "saving" ? "Saving…" : commentStatus === "saved" ? "Saved" : ""}
          </p>
        </div>
      )}
    </section>
  );
}
