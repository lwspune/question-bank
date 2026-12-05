import { ChevronDown } from "lucide-react";

/**
 * A page intro folded behind one line (owner, 2026-12-05: on a phone the
 * paragraph under the title took the first screen). A plain <details>, so
 * the text stays in the server HTML: search engines index collapsed content,
 * and ChatGPT's crawlers read the raw page. Never load this text on a click
 * or render it on the client only; that would take it out of the HTML
 * (tests/know-more.test.ts). The look is the PYQs chapter page's "About this
 * chapter" panel (2026-10-10).
 */
export default function KnowMore({
  summary = "Know more",
  className = "",
  children,
}: {
  summary?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <details className={`group text-sm text-muted-foreground ${className}`}>
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded font-medium hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
        {summary}
        <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="mt-1.5 space-y-1.5">{children}</div>
    </details>
  );
}
