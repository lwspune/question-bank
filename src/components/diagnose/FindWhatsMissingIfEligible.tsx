"use client";

/**
 * "Find what's missing" on a cached page (the question bank, /board): after a wrong pick, asks
 * the server whether a check exists for this question and shows the button only if one does
 * (owner, 2026-12-13: the button in all four places, for every subject). Signed out, or no map
 * for the question: nothing. The button itself loads only then, so the bank's cards do not carry
 * its code for every visitor.
 */
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { DiagnoseSource } from "@/lib/diagnose/run";

const FindWhatsMissing = dynamic(() => import("./FindWhatsMissing"), { ssr: false });

/** One answer per question per visit: a second wrong pick on the same card asks nothing. */
const answers = new Map<string, Promise<boolean>>();

function eligible(questionId: string): Promise<boolean> {
  let p = answers.get(questionId);
  if (!p) {
    p = fetch("/api/diagnose/eligible", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId }),
    })
      .then(async (res) => {
        if (!res.ok) return false;
        const j = (await res.json().catch(() => null)) as { ok?: boolean; data?: { eligible?: boolean } } | null;
        return j?.ok === true && j.data?.eligible === true;
      })
      .catch(() => false);
    answers.set(questionId, p);
  }
  return p;
}

export default function FindWhatsMissingIfEligible({
  questionId,
  source,
  missedText,
  className,
}: {
  questionId: string;
  source: Extract<DiagnoseSource, "bank" | "board">;
  missedText?: string;
  /** Spacing around the button, applied only when it shows (no empty gap otherwise). */
  className?: string;
}) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let live = true;
    void eligible(questionId).then((yes) => {
      if (live) setOk(yes);
    });
    return () => {
      live = false;
    };
  }, [questionId]);
  if (!ok) return null;
  return (
    <div className={className}>
      <FindWhatsMissing questionId={questionId} source={source} missedText={missedText} />
    </div>
  );
}
