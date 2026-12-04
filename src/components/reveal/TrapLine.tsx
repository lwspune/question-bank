import { Users } from "lucide-react";
import { commonTrapLine } from "@/lib/questions/commonTrap";

/**
 * "Most students who miss this pick B too. It's this question's common trap."
 * (2026-12-03, lib/questions/commonTrap). One quiet line, no button: it says
 * the slip is a known one, so the solution is worth reading for that option.
 * `text` draws the mock review's summary in the same voice.
 */
export default function TrapLine({ label, text }: { label?: string; text?: string }) {
  const words = text ?? (label ? commonTrapLine(label) : null);
  if (!words) return null;
  return (
    <p role="status" className="flex items-start gap-2 font-sans text-sm leading-snug text-muted-foreground">
      <Users className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden />
      <span>{words}</span>
    </p>
  );
}
