"use client";

import { useRef } from "react";
import { PencilLine } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import VQuestionCard from "@/components/chat/VQuestionCard";

/**
 * The stuck offer's question to try (owner, 2026-12-24): Try an easier one and
 * Now try one like it open it in a panel, as Teach me the idea opens the notes
 * (TeachPanel), instead of drawing V's try card inside the offer's dashed box
 * (it sat three frames deep and spilled past the box's left edge on a phone).
 * Full screen on a phone, on the right from sm up; close (or Esc) and the
 * student is back on their question.
 *
 * Ask V in the card's result closes the panel first, so V's chat does not open
 * behind it; focus then stays with V, not the offer's button.
 */
export default function TryPanel({
  open,
  onOpenChange,
  questionId,
  title,
  returnFocusTo,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  questionId: string;
  title: string;
  /** Where focus goes on close (no Radix Trigger here): the offer box, since its try button is gone by then. */
  returnFocusTo?: React.RefObject<HTMLElement | null>;
}) {
  const toV = useRef(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex flex-col gap-0 p-0 sm:max-w-[30rem]"
        onOpenAutoFocus={() => {
          toV.current = false;
        }}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          if (!toV.current) returnFocusTo?.current?.focus({ preventScroll: true });
        }}
        closeClassName="right-3 top-3 flex h-11 w-11 items-center justify-center rounded-xl border bg-card opacity-100"
      >
        <div className="border-b px-4 pb-3 pt-4 pr-16 font-sans">
          <SheetTitle className="flex items-start gap-2 text-base font-bold leading-snug">
            <PencilLine className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
            {title}
          </SheetTitle>
          <SheetDescription className="mt-1 text-[13px] leading-snug">Pick an answer to check it.</SheetDescription>
        </div>

        <div className="flex-1 overflow-y-auto bg-background px-4 py-4">
          <VQuestionCard
            id={questionId}
            kind="try"
            bare
            onAsk={() => {
              toV.current = true;
              onOpenChange(false);
            }}
          />
        </div>

        <div className="border-t px-4 py-3 font-sans">
          <span className="text-xs text-muted-foreground">Close to go back to your question</span>
        </div>
      </SheetContent>
    </Sheet>
  );
}
