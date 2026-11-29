/**
 * A card to an exam's score calculator, on that exam's pages (mocks, notes,
 * /me) in the weeks between the paper and its result (2026-11-29, Homi Bhabha
 * first). Renders nothing for any other exam or after the calculator's
 * `promote.until` date, so a page can carry it unconditionally.
 *
 * Server component, no session read: safe on cached pages. The date check
 * runs at render, so a cached page drops the card at its next refresh.
 */
import Link from "next/link";
import { Calculator, ChevronRight } from "lucide-react";
import { promotedCalculator } from "@/lib/scoreCalc/score";

export default function ScoreCalcPromo({
  examSlugs,
  variant = "dark",
  className = "",
}: {
  examSlugs: readonly string[];
  /** "dark": the lead card (mocks, /me). "outline": a quieter card (notes). */
  variant?: "dark" | "outline";
  className?: string;
}) {
  const calc = promotedCalculator(examSlugs, new Date());
  if (!calc?.promote) return null;
  const dark = variant === "dark";
  return (
    <Link
      href={`/score-calculator/${calc.slug}`}
      className={`flex items-center gap-3 rounded-xl p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
        dark ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border-2 border-brand bg-card hover:bg-accent"
      } ${className}`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${dark ? "bg-brand" : "bg-brand/10"}`}
        aria-hidden
      >
        <Calculator className={`h-5 w-5 ${dark ? "text-brand-foreground" : "text-brand-accent"}`} />
      </span>
      <span className="flex flex-1 flex-col">
        <span className="font-semibold">{calc.promote.title}</span>
        <span className={`text-sm ${dark ? "opacity-80" : "text-muted-foreground"}`}>{calc.promote.line}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
    </Link>
  );
}
