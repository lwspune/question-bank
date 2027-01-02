"use client";

/** The quick questions on one Back to basics idea: Try the basics, one at a time, then what happens to it on the list. */
import { useEffect, useRef, useState } from "react";
import VCheckCard from "@/components/chat/VCheckCard";
import { BACK_PATH } from "@/lib/basics/back";
import type { Basic } from "@/lib/basics/plan";
import { saveBasicPick } from "@/lib/basics/savePick";
import { CHECK_SKIP } from "@/lib/chat/checkLine";

const FILLED =
  "inline-flex h-11 items-center justify-center rounded-lg bg-brand px-5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

const OUTLINED =
  "inline-flex h-11 items-center justify-center rounded-lg border px-5 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/** `lessonFirst`: a lesson stands above with the page's filled button, so the start button here is outlined. */
export default function TryBasics({ basics, answeredToday, lessonFirst = false }: { basics: Basic[]; answeredToday: boolean; lessonFirst?: boolean }) {
  const [at, setAt] = useState<number | null>(null);
  const [picks, setPicks] = useState<number[]>([]);
  const [saved, setSaved] = useState(true);
  const shownAt = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (at === null) return;
    shownAt.current = Date.now();
    box.current?.focus({ preventScroll: true });
    box.current?.scrollIntoView({ block: "nearest" });
  }, [at]);

  if (basics.length === 0) {
    return (
      <p className="mt-5 text-sm text-muted-foreground">
        {answeredToday ? "You have done today's quick questions on this. Try them again tomorrow." : "There are no quick questions on this right now."}
      </p>
    );
  }

  if (at === null) {
    return (
      <div className="mt-5 space-y-2">
        <button type="button" onClick={() => setAt(0)} className={lessonFirst ? OUTLINED : FILLED}>
          Try the basics
        </button>
        <p className="text-sm text-muted-foreground">
          {basics.length === 1 ? "1 quick question." : `${basics.length} quick questions.`} Get it right today and once more on a later day, and it leaves your list.
        </p>
      </div>
    );
  }

  if (at >= basics.length) {
    const wrong = picks.some((p, i) => p !== CHECK_SKIP && p !== basics[i].right);
    const answered = picks.some((p) => p !== CHECK_SKIP);
    return (
      <div ref={box} tabIndex={-1} className="mt-5 space-y-3 rounded-xl border bg-card p-4 outline-none" aria-live="polite">
        <p className="font-semibold">{!answered ? "Skipped for now" : wrong ? "Not there yet" : "Right"}</p>
        <p className="text-sm">
          {!saved
            ? "Some answers could not be saved, so your list may not change. Please try again later."
            : !answered
              ? "It stays on your list."
              : wrong
                ? "It stays on your list. Read it once more, and try again tomorrow."
                : "Get it right once more on a later day, and it leaves your list."}
        </p>
        {/* A full load, so the list is read again with these answers. */}
        <a href={BACK_PATH} className={FILLED}>
          See your list
        </a>
      </div>
    );
  }

  const basic = basics[at];
  const picked = picks[at];
  return (
    <div ref={box} tabIndex={-1} className="mt-5 space-y-3 outline-none">
      <VCheckCard
        key={basic.checkId}
        check={{ ...basic, after: 1 }}
        picked={picked ?? null}
        onPick={(p) => {
          setPicks((all) => (all.length === at ? [...all, p] : all));
          void saveBasicPick(basic, p, (Date.now() - shownAt.current) / 1000, "back_basics").then((kept) => {
            if (!kept) setSaved(false);
          });
        }}
        label={`Question ${at + 1} of ${basics.length}`}
        rightLine="Right."
        review={false}
        flushOnPhone
      />
      {picked !== undefined && (
        <button type="button" onClick={() => setAt(at + 1)} className={FILLED}>
          {at === basics.length - 1 ? "Finish" : "Next"}
        </button>
      )}
    </div>
  );
}
