import type { ReactNode } from "react";
import VFace from "@/components/chat/VFace";
import { cn } from "@/lib/utils";

/** V speaking in a lesson: its face, then what it says. `wide` puts the box under the face, for notes and tables. */
export default function VLine({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className={cn("flex gap-2", wide ? "flex-col" : "items-start")}>
      <VFace avatar="talk" className="h-8 w-8 shrink-0 object-contain" />
      <div className="min-w-0 flex-1 space-y-3 rounded-2xl border bg-card p-4">{children}</div>
    </div>
  );
}
