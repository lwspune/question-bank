import { cn } from "@/lib/utils";
import ExpandableProse from "./ExpandableProse";
import KnowMore from "@/components/KnowMore";

type Props = {
  eyebrow?: string; // e.g. "NDA Mathematics Guide"
  title: string;
  subtitle?: string;
  /**
   * Collapse the subtitle behind a "Read more" (2 lines on a phone, 4 from the
   * `sm` breakpoint up).
   *
   * OPT-IN, deliberately — not a length heuristic inside this component. Some
   * 85 call sites render a one-line subtitle that a heuristic would leave alone
   * today and restyle the day someone lengthened it. Only the /notes chapter
   * hero passes it: its `intro` is the one long-form subtitle on the site, a
   * median 1,035 chars across the 85 shipped chapters.
   *
   * Requires the subtitle to be PLAIN TEXT — see ExpandableProse on why a clamp
   * must not sit over rendered math.
   */
  collapsibleSubtitle?: boolean;
  /**
   * Fold the whole subtitle under a "Know more" line (owner, 2026-12-05: on a
   * phone the intro took the first screen). Every /guide page and the /notes
   * index, exam and subject pages ask for it (tests/know-more.test.ts); the
   * text stays in the HTML. Takes precedence over `collapsibleSubtitle`.
   */
  foldSubtitle?: boolean;
  children?: React.ReactNode; // optional StatBlock or CTA row below the subtitle
  className?: string;
};

// Sans since 2026-11-10: serif is for what a student studies (questions,
// options, solutions, notes teaching text), and a serif line under a sans
// heading in the same card read as two designs.
const SUBTITLE_CLASS =
  "mt-2 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg";
// The same text inside the "Know more" fold, which spaces itself.
const FOLDED_SUBTITLE_CLASS = "max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-lg";

export default function GuideHero({
  eyebrow,
  title,
  subtitle,
  collapsibleSubtitle,
  foldSubtitle,
  children,
  className,
}: Props) {
  return (
    // `hero-soft` (globals.css) is the quiet brand band every page header
    // carries since 2026-10-04; the homepage alone gets the full `hero-brand`.
    // Compact on a phone (2026-11-10): the old padding and 30 px heading left
    // the page's first real link under the fold on /mock/exam/nda.
    <header className={cn("hero-soft mb-5 rounded-2xl px-4 py-4 sm:mb-10 sm:px-8 sm:py-8", className)}>
      {eyebrow && (
        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand-accent sm:mb-2 sm:text-xs">
          {eyebrow}
        </p>
      )}
      <h1 className="text-[26px] font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      {subtitle &&
        (foldSubtitle ? (
          <KnowMore className="mt-2 sm:mt-3">
            <p className={FOLDED_SUBTITLE_CLASS}>{subtitle}</p>
          </KnowMore>
        ) : collapsibleSubtitle ? (
          <ExpandableProse text={subtitle} className={SUBTITLE_CLASS} />
        ) : (
          <p className={SUBTITLE_CLASS}>{subtitle}</p>
        ))}
      {children && <div className="mt-4 sm:mt-6">{children}</div>}
    </header>
  );
}
