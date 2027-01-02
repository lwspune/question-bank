"use client";

/** The idea's Learn lesson, played full screen over this page: closing it lands back here, above the quick questions. */
import { useState } from "react";
import dynamic from "next/dynamic";
import { BookOpen, Play } from "lucide-react";
import type { LessonTarget } from "@/lib/learn/links";

const LearnLessonOverlay = dynamic(() => import("@/components/learn/LearnLessonOverlay"), { ssr: false });

/** `minutes`: the video's length, or null when the lesson is slides. */
export default function LessonFirst({ target, title, minutes }: { target: LessonTarget; title: string; minutes: number | null }) {
  const [open, setOpen] = useState(false);
  const Icon = minutes === null ? BookOpen : Play;
  return (
    <div className="mt-4 rounded-xl border bg-card p-4">
      <p className="font-semibold">{title}</p>
      <p className="mt-0.5 text-sm text-muted-foreground">
        {minutes === null ? "A short lesson, one step at a time." : `A video lesson, ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`}
      </p>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <Icon className="h-4 w-4" aria-hidden />
        {minutes === null ? "Open the lesson" : "Watch the lesson"}
      </button>
      {open && <LearnLessonOverlay target={target} onClose={() => setOpen(false)} />}
    </div>
  );
}
