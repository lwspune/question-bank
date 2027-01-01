"use client";

/** The student writes to V+ at a step of the lesson (0403, every step since 0407; lib/plus/talk.ts): a few replies, then the lesson goes on. */
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Camera, Loader2, MessageCircle, X } from "lucide-react";
import { toast } from "sonner";
import { CHOICES, FILLED, OUTLINED, PLAIN } from "@/app/study/styles";
import VLine from "@/app/study/VLine";
import BlockText from "@/components/math/BlockText";
import { shrinkPhoto } from "@/lib/chat/photoShrink";
import type { AskOn } from "@/lib/plus/point";
import type { SeenTurn, TalkResult, TalkState } from "@/lib/plus/talk";
import { DAY_LINE, SAID_MAX, turnsMax, type Moment } from "@/lib/plus/tutor";

import Drawn from "./drawn";

type Shot = { blob: Blob; thumb: string };
type Line = SeenTurn & { thumb?: string };

/** What was said at this step, and whether it is over: no replies left, or their working is settled. */
export function useTalk(state: TalkState, moment: Moment, on: AskOn) {
  const [turns, setTurns] = useState<Line[]>(() => state.turns.filter((t) => t.moment === moment && (on.at === "teach" ? t.step === on.step : t.ref === on.ref)));
  const [busy, setBusy] = useState(false);
  const last = turns.at(-1) ?? null;
  return { turns, last, busy, setBusy, over: last !== null && ((moment === "how" && last.done) || turns.length >= turnsMax(moment)), add: (t: Line) => setTurns((all) => [...all, t]) };
}

export function TalkPart({
  talk,
  on,
  label,
  note,
  before,
  main = false,
  text,
  setText,
  onAway,
}: {
  talk: ReturnType<typeof useTalk>;
  on: AskOn;
  /** Above the box, before the first message. */
  label: string;
  note?: string | null;
  /** What must be kept before it is sent. */
  before?: () => Promise<unknown>;
  /** Writing is what this screen is for: Send is its one filled button. */
  main?: boolean;
  /** Held by the parent: what they typed is not lost when V+ cannot answer. */
  text: string;
  setText: (t: string) => void;
  onAway: (full: boolean) => void;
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
    if (!said && !shot) return toast.error("Type something, or add a photo.");
    const form = new FormData();
    form.set("at", on.at);
    if (on.at === "teach") form.set("step", String(on.step));
    else form.set("ref", on.ref);
    if (said) form.set("said", said);
    if (shot) form.set("photo", shot.blob, "working.jpg");
    setBusy(true);
    try {
      await before?.();
      const res = await fetch("/api/plus/talk", { method: "POST", body: form });
      const got = (await res.json().catch(() => ({}))) as Partial<TalkResult> & { error?: string };
      if (!res.ok) toast.error(got.error ?? "That did not work. Please try again.");
      else if (got.status === "said" && got.turn) {
        talk.add({ ...got.turn, thumb: shot?.thumb });
        setText("");
        setShot(null);
      } else onAway(got.status === "away" && got.full === true);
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
                <img src={t.thumb} alt="The photo you sent" className="max-h-40 w-auto rounded border" />
              ) : (
                t.photo && <p className="text-sm text-muted-foreground">Your photo</p>
              )}
              {t.said && <p className="whitespace-pre-wrap break-words">{t.said}</p>}
            </div>
            <VLine>
              <div className="leading-relaxed">
                <BlockText text={t.say} />
              </div>
              {t.figure !== null && (
                <div className="mt-3">
                  <Drawn figure={t.figure} wide />
                </div>
              )}
            </VLine>
          </div>
        ))}
        {busy && (
          <VLine>
            <p className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              {main ? "Reading it line by line." : "Let me look."} This can take half a minute.
            </p>
          </VLine>
        )}
      </div>

      {!talk.over && !busy && (
        <div className={CHOICES}>
          <label htmlFor={id} className="self-stretch text-sm text-muted-foreground">
            {count > 0 ? "Your reply" : label}
            <textarea
              id={id}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={SAID_MAX}
              rows={main && count === 0 ? 4 : 2}
              className="mt-1 block w-full rounded-lg border bg-card p-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {note && count === 0 && <span className="mt-1 block text-xs">{note}</span>}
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
            <button type="button" onClick={() => void send()} className={main ? FILLED : OUTLINED}>
              Send
            </button>
          </div>
        </div>
      )}
      <div ref={end} className="scroll-mb-6" />
    </div>
  );
}

/**
 * "Ask V+" under a step (0407): closed until it is wanted. Once the step is
 * passed (`here` false) what was said stays where it was said, to read.
 */
export function AskPart({
  state,
  moment,
  on,
  here = true,
  ask = "Ask V+",
  label = "What do you want to ask?",
  note,
  before,
  report,
}: {
  state: TalkState;
  moment: Moment;
  on: AskOn;
  here?: boolean;
  /** The button. */
  ask?: string;
  label?: string;
  note?: string | null;
  before?: () => Promise<unknown>;
  /** The step's own "Report", on the same row. */
  report?: ReactNode;
}) {
  const talk = useTalk(state, moment, on);
  const [wanted, setWanted] = useState(talk.turns.length > 0);
  const [away, setAway] = useState<"full" | "down" | null>(null);
  const [text, setText] = useState("");
  const can = here && state.live && away === null && !talk.over;
  // The whole box comes into view, not its first line above the fold.
  const box = useRef<HTMLDivElement>(null);
  const opened = useRef(false);
  useEffect(() => {
    if (!wanted || !opened.current) return;
    opened.current = false;
    box.current?.querySelector("textarea")?.focus({ preventScroll: true });
    box.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [wanted]);
  if (!here && talk.turns.length === 0) return null;
  return (
    <div className="space-y-4">
      {here && (report || (can && !wanted)) && (
        <div className="flex flex-wrap items-center justify-end gap-x-2">
          {report}
          {can && !wanted && (
            <button
              type="button"
              onClick={() => {
                opened.current = true;
                setWanted(true);
              }}
              className={PLAIN}
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {ask}
            </button>
          )}
        </div>
      )}
      {wanted && (can || talk.turns.length > 0) && (
        <div ref={box} className="scroll-mb-6">
          <TalkPart talk={can ? talk : { ...talk, over: true }} on={on} label={label} note={note} before={before} text={text} setText={setText} onAway={(full) => setAway(full ? "full" : "down")} />
        </div>
      )}
      {here && (away !== null || state.full) && (
        <VLine>
          <p>{away === "full" || state.full ? DAY_LINE : "I cannot answer that just now. Carry on with the lesson, and ask me again at the next step."}</p>
        </VLine>
      )}
      {here && talk.over && !state.full && away === null && <p className="text-right text-sm text-muted-foreground">That is all for this step. You can ask again at the next one.</p>}
    </div>
  );
}
