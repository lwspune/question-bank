"use client";

import { DialogContent } from "@/components/ui/dialog";
import type { DeckMode, DeckSurface } from "@/lib/present/deck";
import type { PresentableQuestion } from "@/lib/present/viewModel";
import PresentSurface from "./PresentSurface";

/** The full-screen deck both buttons open: a card's icon and a topic's own button. */
export default function PresentOverlay({
  question,
  siblings,
  supabaseUrl,
  onNavigate,
  mode,
  surface,
}: {
  question: PresentableQuestion;
  siblings: PresentableQuestion[] | undefined;
  supabaseUrl: string;
  onNavigate: (q: PresentableQuestion) => void;
  mode: DeckMode;
  surface: DeckSurface;
}) {
  return (
    <DialogContent
      hideCloseButton
      // Override the centred, max-w-lg default: this fills the panel.
      className="left-0 top-0 h-[100dvh] w-screen max-w-none translate-x-0 translate-y-0 gap-0 rounded-none border-0 p-0 sm:rounded-none"
    >
      <PresentSurface
        question={question}
        siblings={siblings}
        supabaseUrl={supabaseUrl}
        onNavigate={onNavigate}
        mode={mode}
        surface={surface}
      />
    </DialogContent>
  );
}
