"use client";

/** The student shows V+ their working and V+ answers it (0403, lib/plus/talk.ts): at most TURNS_MAX replies, then the lesson goes on. */
import { useEffect, useId, useRef, useState } from "react";
import { Camera, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { CHOICES, FILLED, OUTLINED } from "@/app/study/styles";
import VLine from "@/app/study/VLine";
import BlockText from "@/components/math/BlockText";
import { shrinkPhoto } from "@/lib/chat/photoShrink";
import type { SeenTurn, TalkResult } from "@/lib/plus/talk";
import { SAID_MAX, TURNS_MAX, type Moment } from "@/lib/plus/tutor";

type Shot = { blob: Blob; thumb: string };
type Line = SeenTurn & { thumb?: string };

/** What was said, and whether it is settled: V+ said so, or there are no replies left. */
export function useTalk(first: SeenTurn[]) {
  const [turns, setTurns] = useState<Line[]>(first);
  const [busy, setBusy] = useState(false);
  const last = turns.at(-1) ?? null;
  return { turns, last, busy, setBusy, over: last !== null && (last.done || turns.length >= TURNS_MAX), add: (t: Line) => setTurns((all) => [...all, t]) };
}

export function TalkPart({
  talk,
  moment,
  questionId,
  text,
  setText,
  onAway,
}: {
  talk: ReturnType<typeof useTalk>;
  moment: Moment;
  questionId: string | null;
  /** Held by the parent: what they typed is not lost when V+ cannot answer. */
  text: string;
  setText: (t: string) => void;
  onAway: () => void;
}) {
  const id = useId();
  const file = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const [shot, setShot] = useState<Shot | null>(null);
  const { busy, setBusy } = talk;
  const count = talk.turns.length;
  const shown = useRef(count);
  useEffect(() => {
    if (!busy && count === shown.current) return;
    shown.current = count;
    end.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [busy, count]);

  const choose = async (f: File | undefined) => {
    if (!f) return;
    try {
      setShot(await shrinkPhoto(f));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "This photo could not be opened.");
    }
  };

  const send = async () => {
    const said = text.trim();
    if (!said && !shot) return toast.error("Type your working, or add a photo of it.");
    const form = new FormData();
    form.set("moment", moment);
    if (questionId) form.set("questionId", questionId);
    if (said) form.set("said", said);
    if (shot) form.set("photo", shot.blob, "working.jpg");
    setBusy(true);
    try {
      const res = await fetch("/api/plus/talk", { method: "POST", body: form });
      const got = (await res.json().catch(() => ({}))) as Partial<TalkResult> & { error?: string };
      if (!res.ok) toast.error(got.error ?? "That did not work. Please try again.");
      else if (got.status === "said" && got.turn) {
        talk.add({ ...got.turn, thumb: shot?.thumb });
        setText("");
        setShot(null);
      } else onAway();
    } catch {
      toast.error("Couldn't reach the server. Check your connection.");
    }
    setBusy(false);
  };

  return (
    <div className="space-y-4">
      <div aria-live="polite" className="space-y-4">
        {talk.turns.map((t) => (
          <div key={t.id} className="space-y-4">
            <div className="ml-auto w-fit max-w-[85%] space-y-2 rounded-2xl bg-brand/10 px-4 py-3">
              {t.thumb ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={t.thumb} alt="Your working" className="max-h-40 w-auto rounded border" />
              ) : (
                t.photo && <p className="text-sm text-muted-foreground">Photo of your working</p>
              )}
              {t.said && <p className="whitespace-pre-wrap break-words">{t.said}</p>}
            </div>
            <VLine>
              <div className="leading-relaxed">
                <BlockText text={t.say} />
              </div>
            </VLine>
          </div>
        ))}
        {busy && (
          <VLine>
            <p className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Reading it line by line. This can take half a minute.
            </p>
          </VLine>
        )}
      </div>

      {!talk.over && !busy && (
        <div className={CHOICES}>
          <label htmlFor={id} className="self-stretch text-sm text-muted-foreground">
            {count > 0 ? "Your answer" : moment === "how" ? "Your working, line by line" : "What loses you"}
            <textarea
              id={id}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={SAID_MAX}
              rows={count > 0 ? 2 : 4}
              className="mt-1 block w-full rounded-lg border bg-card p-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          {shot && (
            <div className="flex items-start gap-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot.thumb} alt="The photo you are about to send" className="max-h-40 w-auto rounded border" />
              <button
                type="button"
                onClick={() => setShot(null)}
                aria-label="Remove the photo"
                className="grid h-11 w-11 place-items-center rounded-lg hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
          )}
          <input
            ref={file}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              void choose(e.target.files?.[0]);
              // The same photo can be chosen again.
              e.target.value = "";
            }}
          />
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" onClick={() => file.current?.click()} className={OUTLINED}>
              <Camera className="h-4 w-4" aria-hidden />
              {shot ? "Another photo" : "Add a photo"}
            </button>
            <button type="button" onClick={() => void send()} className={FILLED}>
              Send
            </button>
          </div>
        </div>
      )}
      <div ref={end} className="scroll-mb-6" />
    </div>
  );
}
