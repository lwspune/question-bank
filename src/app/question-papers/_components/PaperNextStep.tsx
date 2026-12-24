/**
 * The end of a board paper's page (2026-12-24, DESIGN_SPEC Rule 7): the next
 * paper of the subject as the one filled button, more of its papers, the
 * subject's list and its PYQs by chapter. Before it the page ran straight
 * into the footer. Data: lib/questionPapers/paperNav.
 */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PrintedLang } from "@/lib/i18n/bilingual";
import { paperGroupHref, type PaperNextStep as NextStep } from "@/lib/questionPapers/paperNav";
import { paperPageCopy } from "@/lib/questionPapers/paperLanguages";
import PyqsChapterLink from "./PyqsChapterLink";

const TEXT_LINK =
  "inline-flex min-h-11 items-center gap-1.5 rounded-control text-ui font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export default function PaperNextStep({
  step,
  examSlug,
  subjectSlug,
  subjectName,
  lang,
  inLang,
}: {
  step: NextStep;
  examSlug: string;
  subjectSlug: string;
  subjectName: string;
  /** Null = the paper's own URL; a language = its one-language URL. */
  lang: PrintedLang | null;
  /** The subject's papers that have this page's language URL. */
  inLang: ReadonlySet<string>;
}) {
  const copy = paperPageCopy(lang ?? "en");
  const subjectBase = `/question-papers/${examSlug}/${subjectSlug}`;
  const href = (groupSlug: string) => paperGroupHref(subjectBase, groupSlug, lang, inLang);

  return (
    <section
      aria-labelledby="paper-next-step"
      lang={lang ?? undefined}
      className="mt-10 rounded-card border bg-card p-6"
    >
      <h2 id="paper-next-step" className="scroll-mt-24 text-section font-semibold tracking-tight text-foreground">
        {copy.nextStep}
      </h2>

      {step.next && (
        <Link
          href={href(step.next.groupSlug)}
          className={cn(
            buttonVariants({ variant: "brand", size: "wrap" }),
            "mt-4 w-full justify-between gap-4 rounded-control py-3 sm:w-auto sm:min-w-72"
          )}
        >
          <span>
            <span className="block text-caption font-medium opacity-90">
              {step.nextIsNewest ? copy.newestPaper : copy.nextPaper}
            </span>
            <span className="block text-body font-semibold">
              {subjectName} {step.next.label}
            </span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
        </Link>
      )}

      {step.more.length > 0 && (
        <>
          <h3 className="mt-6 text-ui font-semibold text-foreground">{copy.morePapers(subjectName)}</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {step.more.map((p) => (
              <li key={p.groupSlug}>
                <Link
                  href={href(p.groupSlug)}
                  prefetch={false}
                  className="inline-flex min-h-11 items-center rounded-control border bg-background px-3 text-ui font-medium text-foreground transition-colors hover:border-brand-accent/60 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-4 flex flex-col items-start gap-x-6 sm:flex-row sm:flex-wrap">
        <Link href={subjectBase} prefetch={false} className={TEXT_LINK}>
          {copy.allPapers(step.total, subjectName)}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <PyqsChapterLink
          examSlug={examSlug}
          subjectSlug={subjectSlug}
          label={copy.byChapter(subjectName)}
          className={TEXT_LINK}
        />
      </div>
    </section>
  );
}
