"use client";

/**
 * V's explanation as a bubble per step (owner, 2026-11-15; replaced "Teach me
 * step by step"): the opening line, each numbered step, then the ending.
 * Tapping a step shows Explain and Reply under it; tapping it again, or
 * another step, moves or closes them. Nothing shows until the student taps:
 * the owner picked this over chips under every step, which put 8 to 12 chips
 * under one explanation.
 *
 * A fresh reply grows a bubble at a time, as V's other replies grow a line at
 * a time (lib/chat/reveal stepDelayMs); a tap, or reduced motion, shows it all.
 * Without `onTap` (the dashboard, or a signed-out visitor) the bubbles are
 * drawn the same but cannot be tapped.
 *
 * A step is a button, so its text is drawn without links (a link inside a
 * button is not allowed); the opening and the ending keep theirs.
 *
 * With a check (check as it goes, 0373, lib/chat/checkLine.ts), a fresh reply
 * stops after the check's step and asks it (VCheckCard); the rest grows once
 * the student picks or skips. A saved reply has no check and shows whole.
 */
import type { LessonTarget } from "@/lib/learn/links";
import { useEffect, useMemo, useRef, useState } from "react";
import { CircleHelp, Reply } from "lucide-react";
import type { ReplyParts } from "@/lib/chat/stepChips";
import type { ReplyCheck } from "@/lib/chat/checkLine";
import VCheckCard from "./VCheckCard";
import { stepDelayMs } from "@/lib/chat/reveal";
import VReplyText from "./VReplyText";
import { V_BUBBLE } from "./chatStyles";

const CHIP =
  "inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

/** V_BUBBLE's shape without its border and fill, so a tapped step can swap both without two classes competing. */
const STEP_SHAPE =
  "flex whitespace-pre-wrap break-words rounded-2xl rounded-tl-md px-3.5 py-2 text-left text-sm text-card-foreground shadow-sm";

type Unit = { kind: "intro" | "outro"; text: string } | { kind: "step"; text: string; step: number };

export default function VStepReply({
  parts,
  links,
  labels,
  reveal = false,
  tapped = null,
  busy = false,
  onTap,
  onExplain,
  onReply,
  onNavigate,

  onOpenNotes,
  onOpenLesson,
  onGrow,
  onDone,
  check = null,
  checkPick = null,
  checkLearn = null,
  onCheck,
}: {
  parts: ReplyParts;
  links?: string[];
  labels?: Readonly<Record<string, string>>;
  /** A fresh reply: grow a bubble at a time. */
  reveal?: boolean;
  /** The step whose chips show, 0-based. */
  tapped?: number | null;
  /** V is answering: the chips wait. */
  busy?: boolean;
  /** A step was tapped (0-based). None = the steps cannot be tapped. */
  onTap?: (step: number) => void;
  onExplain?: (step: number) => void;
  onReply?: (step: number) => void;
  onNavigate?: () => void;

  /** A notes part link opens in the panel over V (2026-11-27). */

  onOpenNotes?: (href: string, from: HTMLButtonElement) => void;
  /** A Learn lesson link plays the lesson full screen over V (2026-11-29). */
  onOpenLesson?: (target: LessonTarget) => void;
  /** A bubble was added: keep the list scrolled to the bottom. */
  onGrow?: () => void;
  /** Every bubble is out: what goes under the reply may show. */
  onDone?: () => void;
  /** The check the reply holds its next steps behind (fresh replies only). */
  check?: ReplyCheck | null;
  /** The student's answer to it, null while it waits. */
  checkPick?: number | null;
  /** The idea the missed check put in Back to basics (0398). */
  checkLearn?: { concept: string; name: string } | null;
  onCheck?: (pick: number) => void;
}) {
  const units = useMemo<Unit[]>(
    () => [
      ...(parts.intro ? [{ kind: "intro" as const, text: parts.intro }] : []),
      ...parts.steps.map((text, step) => ({ kind: "step" as const, text, step })),
      ...(parts.outro ? [{ kind: "outro" as const, text: parts.outro }] : []),
    ],
    [parts]
  );
  // The check is asked only in a fresh reply, after its step: decided once, so the reveal ending cannot take it away.
  const [checked] = useState(() => (reveal && check && onCheck ? check : null));
  const holdAt = checked ? Math.min(units.length, (parts.intro ? 1 : 0) + checked.after) : null;
  const waiting = holdAt !== null && checkPick === null;
  // How far the bubbles may grow now: to the check's step until it is answered.
  const limit = waiting ? holdAt : units.length;
  const [shown, setShown] = useState(reveal ? 1 : units.length);
  const done = useRef(!reveal);

  useEffect(() => {
    if (reveal && window.matchMedia("(prefers-reduced-motion: reduce)").matches) setShown(limit);
  }, [reveal, limit]);

  useEffect(() => {
    if (!reveal) return;
    onGrow?.();
    if (shown >= limit && limit < units.length) return; // the check waits
    if (shown >= units.length) {
      if (!done.current) {
        done.current = true;
        onDone?.();
      }
      return;
    }
    const t = setTimeout(() => setShown((n) => n + 1), stepDelayMs(units[shown - 1].text));
    return () => clearTimeout(t);
    // onGrow and onDone are fresh each render; the units, the count and the limit drive this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, units, reveal, limit]);

  const growing = shown < units.length;
  const canTap = !!onTap && !growing;
  // The check goes after the bubble it follows, once that bubble is out, and stays after its answer.
  const checkAfter = checked && holdAt !== null && shown >= holdAt ? holdAt : null;

  return (
    <div
      className="space-y-1.5"
      onClick={growing && shown < limit ? () => setShown(limit) : undefined}
      aria-busy={growing}
    >
      {units.slice(0, shown).map((u, i) => {
        const checkHere =
          checked && checkAfter === i + 1 ? <VCheckCard check={checked} picked={checkPick} onPick={(p) => onCheck?.(p)} learn={checkLearn} /> : null;
        if (u.kind !== "step") {
          return (
            <div key={i} className="space-y-1.5">
              <div className={`${V_BUBBLE} w-fit max-w-full`}>
                <VReplyText text={u.text} links={links} labels={labels} onNavigate={onNavigate} onOpenNotes={onOpenNotes} onOpenLesson={onOpenLesson} />
              </div>
              {checkHere}
            </div>
          );
        }
        const open = canTap && tapped === u.step;
        const label = `Step ${u.step + 1}`;
        const body = (
          <>
            <span
              className="mr-2 mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-brand-accent"
              aria-hidden
            >
              {u.step + 1}
            </span>
            <span className="min-w-0">
              <VReplyText text={u.text} />
            </span>
          </>
        );
        return (
          <div key={i}>
            <div>
              {canTap ? (
                <button
                  type="button"
                  onClick={() => onTap!(u.step)}
                  aria-expanded={open}
                  aria-label={`${label}. Tap to ask about this step`}
                  className={`${STEP_SHAPE} w-fit max-w-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    open ? "border-2 border-brand-accent bg-accent" : "border border-border/70 bg-card hover:bg-accent/60"
                  }`}
                >
                  {body}
                </button>
              ) : (
                <div className={`${V_BUBBLE} flex w-fit max-w-full`}>{body}</div>
              )}
            </div>
            {open && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <button type="button" disabled={busy} onClick={() => onExplain?.(u.step)} aria-label={`Explain step ${u.step + 1}`} className={CHIP}>
                  <CircleHelp className="h-3.5 w-3.5" aria-hidden />
                  Explain
                </button>
                <button type="button" disabled={busy} onClick={() => onReply?.(u.step)} aria-label={`Reply to step ${u.step + 1}`} className={CHIP}>
                  <Reply className="h-3.5 w-3.5" aria-hidden />
                  Reply
                </button>
              </div>
            )}
            {checkHere && <div className="mt-1.5">{checkHere}</div>}
          </div>
        );
      })}
      {canTap && tapped === null && <p className="px-1 text-xs text-muted-foreground">Stuck on a step? Tap it.</p>}
    </div>
  );
}
