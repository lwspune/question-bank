import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notesText } from "@/lib/notes/notesText";
import type { NotesLang } from "@/lib/notes/translation";
import type { NavLink } from "@/lib/notes/keepGoing";

/**
 * "Keep going" — the way on at the end of a notes page. Server-rendered and
 * identical for every visitor, so it lives in the prerendered HTML (and gives
 * crawlers a next/previous chain through every chapter). Links come from
 * src/lib/notes/keepGoing.ts.
 */
export default function NotesKeepGoing({
  next,
  prev,
  className = "mt-12",
  variant = "card",
  lang = "en",
}: {
  next: NavLink | null;
  prev: NavLink | null;
  /** Spacing; a chapter landing puts it under the title, not at the end. */
  className?: string;
  /**
   * "primary": the chapter page's one filled button (DESIGN_SPEC.md Rule 1,
   * 2026-12-24), the kicker as its label and the topic name under it, one
   * link with the same words as the card. A topic page keeps the card.
   */
  variant?: "card" | "primary";
  lang?: NotesLang;
}) {
  if (!next && !prev) return null;
  return (
    <nav aria-label={notesText(lang).keepGoing} className={className}>
      {next && variant === "primary" && (
        <Link
          href={next.href}
          className="flex min-h-16 items-center gap-3 rounded-control bg-brand px-4 py-3 text-brand-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:inline-flex sm:px-5"
        >
          <span className="flex-1">
            <span className="block text-body font-semibold">{next.kicker}</span>
            <span className="mt-0.5 block text-ui opacity-90">{next.label}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
        </Link>
      )}
      {next && variant === "card" && (
        <Link
          href={next.href}
          className="group flex items-center gap-4 rounded-lg border-2 border-brand/40 bg-brand/5 p-5 transition-colors hover:border-brand hover:bg-brand/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex-1">
            <span className="block text-xs font-semibold uppercase tracking-wide text-brand-accent">{next.kicker}</span>
            <span className="mt-1 block text-lg font-semibold tracking-tight">{next.label}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-brand-accent transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}
      {prev && (
        <Link
          href={prev.href}
          className="mt-3 inline-flex items-center gap-1.5 rounded px-1 text-sm text-muted-foreground hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          <span>
            {prev.kicker}: {prev.label}
          </span>
        </Link>
      )}
    </nav>
  );
}
