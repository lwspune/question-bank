"use client";

import { useState } from "react";
import KatexRenderer from "@/components/math/KatexRenderer";
import BlockText from "@/components/math/BlockText";
import { ChevronDown, Lightbulb, NotebookPen } from "lucide-react";
import { notesText } from "@/lib/notes/notesText";
import type { NotesLang } from "@/lib/notes/translation";
import type { AuthoredExample } from "@/app/notes/_types";

type Props = {
  example: AuthoredExample;
  presentMode?: boolean;
  lang?: NotesLang;
};

/**
 * Inline worked example authored alongside a concept unit. Renders the
 * prompt always, and hides the numbered solution steps + final answer
 * behind a "Show solution" reveal so students attempt before checking.
 *
 * Distinct from WorkedExampleCard (which renders a bank PYQ with options +
 * reveal logic). KaTeX-aware everywhere.
 */
export default function WorkedExampleAuthored({ example, presentMode, lang = "en" }: Props) {
  const t = notesText(lang);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div
      className={
        // A soft panel, not a bordered box: it sits inside the concept card,
        // and a border here was the third nested frame on every concept.
        "rounded-xl bg-muted/50 " +
        (presentMode ? "p-8" : "p-3 sm:p-5")
      }
    >
      <p
        className={
          "flex items-center gap-1.5 font-semibold uppercase tracking-wide text-brand-accent " +
          (presentMode ? "text-base sm:text-lg" : "text-xs")
        }
      >
        <NotebookPen
          className={presentMode ? "h-5 w-5" : "h-3.5 w-3.5"}
          aria-hidden
        />
        {t.workedExample}
      </p>

      <div
        className={
          "mt-3 font-serif text-foreground leading-relaxed " +
          (presentMode ? "text-2xl sm:text-3xl" : "text-base")
        }
      >
        <BlockText text={example.prompt} />
      </div>

      {!showSolution ? (
        <button
          type="button"
          onClick={() => setShowSolution(true)}
          aria-expanded={false}
          className="mt-4 inline-flex items-center gap-1.5 rounded-md border bg-background px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
        >
          <ChevronDown className="h-3.5 w-3.5" aria-hidden />
          {t.showSolution}
        </button>
      ) : (
        <>
          <ol
            className={
              "solution-math mt-4 list-decimal space-y-2 pl-6 font-serif text-muted-foreground " +
              (presentMode ? "text-xl sm:text-2xl space-y-3" : "text-sm")
            }
          >
            {example.steps.map((step, i) => (
              <li key={i} className="leading-relaxed">
                <BlockText text={step} />
              </li>
            ))}
          </ol>

          <div
            className={
              "mt-4 inline-flex items-center gap-2 rounded-md bg-emerald-50 dark:bg-emerald-950/30 " +
              (presentMode ? "px-5 py-3 text-2xl sm:text-3xl" : "px-3 py-1.5 text-sm")
            }
          >
            <Lightbulb
              className={
                "text-emerald-700 dark:text-emerald-400 " +
                (presentMode ? "h-6 w-6" : "h-4 w-4")
              }
              aria-hidden
            />
            <span className="font-semibold text-emerald-800 dark:text-emerald-200">
              {t.answerColon}
            </span>
            <span className="font-serif text-emerald-900 dark:text-emerald-100">
              <KatexRenderer text={example.answer} />
            </span>
          </div>
        </>
      )}
    </div>
  );
}
