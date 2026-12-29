"use client";

import { useState } from "react";
import { Presentation } from "lucide-react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { useIsStaff } from "@/lib/viewer/useViewerSession";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import { deckMode, deckRole, type DeckSurface } from "@/lib/present/deck";
import type { PresentableQuestion } from "@/lib/present/viewModel";
import { usePresentRegistry } from "./PresentRegistry";
import PresentOverlay from "./PresentOverlay";

/**
 * One flashcards button for a whole list, in words (a PYQs topic, owner OK
 * 2026-12-29), in place of the icon on each card. It opens the same deck at
 * the list's first question. Must sit inside the list's PresentRegistry, whose
 * cards register themselves whether or not they show an icon.
 */
export default function PresentDeckButton({
  supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  surface,
}: {
  supabaseUrl?: string;
  /** Decides the counter a student's answer spends; no default, see PresentButton. */
  surface: DeckSurface;
}) {
  const { isStaff } = useIsStaff();
  const mode = deckMode({ isStaff, surface });
  const registry = usePresentRegistry();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<PresentableQuestion | null>(null);
  const [siblings, setSiblings] = useState<PresentableQuestion[]>([]);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) {
          // Read once, on opening: the list behind the overlay cannot change while it is open.
          const list = registry?.snapshot() ?? [];
          if (list.length === 0) return;
          trackFunnel("flashcards_open", { surface, role: deckRole(mode), from: "topic" });
          setSiblings(list);
          setCurrent(list[0]);
        }
        setOpen(next);
      }}
    >
      <DialogTrigger className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
        <Presentation className="h-4 w-4" aria-hidden />
        {mode === "teach" ? "Project on the board" : "Practise as flashcards"}
      </DialogTrigger>
      {current && (
        <PresentOverlay
          question={current}
          siblings={siblings}
          supabaseUrl={supabaseUrl}
          onNavigate={setCurrent}
          mode={mode}
          surface={surface}
        />
      )}
    </Dialog>
  );
}
