"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import type { NotesAltLang, NotesLang } from "@/lib/notes/translation";
import { notesLangPath } from "@/lib/notes/translationIndex";

const NAME: Record<NotesLang, string> = { en: "English", mr: "मराठी" };

/**
 * "English | मराठी" on a notes page written in both (2026-12-30). Two links, not a toggle: each
 * language has its own address, so Google finds both and a shared link opens in the language it
 * was read in. Each name is in its own script, so a reader finds theirs at a glance.
 */
export default function NotesLangSwitch({ path, lang, alt, className }: {
  /** The page's English address. */
  path: string;
  /** The language this page is in. */
  lang: NotesLang;
  /** The second language it is written in. */
  alt: NotesAltLang;
  className?: string;
}) {
  return (
    <nav aria-label="Language / भाषा" className={cn("inline-flex rounded-control border bg-card p-0.5", className)}>
      {(["en", alt] as const).map((l) => {
        const cls = "inline-flex min-h-10 items-center rounded-[calc(var(--radius)-2px)] px-4 text-ui font-semibold";
        return l === lang ? (
          <span key={l} lang={l} aria-current="page" className={cn(cls, "bg-brand text-brand-foreground")}>
            {NAME[l]}
          </span>
        ) : (
          <Link
            key={l}
            href={notesLangPath(path, l)}
            hrefLang={l}
            lang={l}
            prefetch={false}
            onClick={() => trackFunnel("question_lang_switch", { lang: l, via: "notes" })}
            className={cn(cls, "text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}
          >
            {NAME[l]}
          </Link>
        );
      })}
    </nav>
  );
}
