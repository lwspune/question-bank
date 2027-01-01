"use client";

import { Plus } from "lucide-react";
import { useVPlus } from "@/lib/viewer/useVPlus";

/** V's name to this student: V, or V+ when they have it (0406). */
export default function VName() {
  return <>{useVPlus() ? "V+" : "V"}</>;
}

/** The plus on V's face, for the same students. The parent is `relative`. */
export function VPlusMark() {
  if (!useVPlus()) return null;
  return (
    <span aria-hidden className="absolute -bottom-0.5 -right-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand text-brand-foreground ring-2 ring-background">
      <Plus className="h-3 w-3" strokeWidth={3} />
    </span>
  );
}
