import type { ReactNode } from "react";
import VFace from "@/components/chat/VFace";
import { cn } from "@/lib/utils";

/** V speaking in a lesson: its face, then what it says. On a phone the box goes under the face, so the text gets the width; `wide` does so at every size, for notes and tables. */
export default function VLine({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className={cn("flex gap-2", wide ? "flex-col" : "flex-col sm:flex-row sm:items-start")}>
      <VFace avatar="talk" className="h-8 w-8 shrink-0 object-contain" />
      <div className="w-full min-w-0 flex-1 space-y-3 rounded-2xl border bg-card p-4">{children}</div>
    </div>
  );
}
