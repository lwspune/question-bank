"use client";

import { boardAnswerLines } from "@/lib/chat/boardAnswerLines";
import MathText from "./MathText";

/**
 * V's board answer (2026-11-24, migration 0286), as in the approved mockup: a
 * "Board answer" head with the marks it is sized to, then the answer a line at
 * a time, its exam headings ("Given:", "Proof", "Part 1: ...") in bold and its
 * "Figure:" line set apart under a rule. Marks are absent after a reload (the
 * chat row does not keep them), and the head then shows the title alone.
 */
export default function VBoardAnswer({ text, marks }: { text: string; marks?: number }) {
  const lines = boardAnswerLines(text);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
        <span className="text-[13px] font-bold text-foreground">Board answer</span>
        {typeof marks === "number" && (
          <span className="rounded-full bg-brand-accent/10 px-2.5 py-0.5 text-xs font-semibold text-brand-accent">
            {marks} {marks === 1 ? "mark" : "marks"}
          </span>
        )}
      </div>
      {lines.map((l, i) => {
        if (l.kind === "figure") {
          return (
            <p key={i} className="border-t border-border pt-2 text-xs leading-relaxed text-muted-foreground">
              <MathText text={l.text} />
            </p>
          );
        }
        if (l.kind === "heading") {
          return (
            <p key={i} className="mt-1 font-semibold">
              <MathText text={l.text} />
            </p>
          );
        }
        if (l.kind === "label") {
          const at = l.text.indexOf(":");
          return (
            <p key={i}>
              <span className="font-bold">{l.text.slice(0, at + 1)}</span>
              <MathText text={l.text.slice(at + 1)} />
            </p>
          );
        }
        return (
          <p key={i}>
            <MathText text={l.text} />
          </p>
        );
      })}
    </div>
  );
}
