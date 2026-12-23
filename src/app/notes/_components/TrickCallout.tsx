import type { ComponentType } from "react";
import KatexRenderer from "@/components/math/KatexRenderer";
import { Zap } from "lucide-react";

type Props = {
  title: string;
  body: string;
  /** Draws the maths. Default: the client KatexRenderer. */
  Katex?: ComponentType<{ text: string; className?: string }>;
};

/**
 * A concept's shortcut: the positive mirror of TrapCallout. Teal, so it reads
 * apart from the amber traps, the indigo concept card and the violet practice.
 * The icon is decorative, so a screen reader hears "Trick:" before the title.
 */
export default function TrickCallout({ title, body, Katex = KatexRenderer }: Props) {
  return (
    <div className="rounded-lg border-l-4 border-teal-600 bg-teal-50 p-3 sm:p-4 dark:border-teal-400 dark:bg-teal-950/30">
      <p className="flex items-start gap-2 text-sm font-semibold text-teal-900 dark:text-teal-200">
        <Zap className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <span>
          <span className="sr-only">Trick: </span>
          <Katex text={title} />
        </span>
      </p>
      <div className="mt-2 font-serif text-sm leading-relaxed text-teal-900/90 dark:text-teal-100/90">
        <Katex text={body} />
      </div>
    </div>
  );
}
