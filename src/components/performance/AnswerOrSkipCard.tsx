import Link from "next/link";
import { ArrowRight, Clock, TrendingDown, TrendingUp } from "lucide-react";
import { breakEvenText, MIN_ANSWERS, penaltyText, type AnswerOrSkip, type AosChapter } from "@/lib/performance/answerOrSkip";
import { formatMarks } from "@/lib/email/mockReport";
import { goPracticeHref, type TaxonomyLinks } from "@/lib/performance/links";
import { drillChapterHref } from "@/lib/drill/from";

/**
 * Answer or skip on /performance (2026-12-03): where answering has earned this
 * student marks and where it has cost them, in the subject on screen. The
 * rules live in lib/performance/answerOrSkip; this only draws them.
 */
export default function AnswerOrSkipCard({
  data,
  exam,
  subject,
  links,
}: {
  data: AnswerOrSkip;
  exam: string;
  subject: string;
  links: TaxonomyLinks;
}) {
  const kept = Math.max(0, data.earned - data.givenBack);
  const backPct = data.earned > 0 ? Math.round((data.givenBack / data.earned) * 100) : 0;
  const keptWidth = data.earned > 0 ? (kept / data.earned) * 100 : 0;
  const nothing = data.tryMore.length + data.costing.length + data.quick.length === 0;
  const mocks = data.mocks === 1 ? "mock" : "mocks";
  const be = breakEvenText(data.m, data.nm);

  return (
    <section className="space-y-5 rounded-xl border bg-card p-6" aria-labelledby="answer-or-skip-heading">
      <div className="space-y-1">
        <h2 id="answer-or-skip-heading" className="text-lg font-semibold">
          Answer or skip
        </h2>
        <p className="text-sm text-muted-foreground">
          From your {data.mocks} {exam} {subject} {mocks}. Here a wrong answer costs {penaltyText(data.m, data.nm)}, so an
          answer that&rsquo;s right more than {be} earns marks.
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-sm">
          You earned <strong>{formatMarks(data.earned)}</strong> marks and gave <strong>{formatMarks(data.givenBack)}</strong>{" "}
          back to wrong answers.
        </p>
        <div
          className="flex h-3 overflow-hidden rounded-full bg-muted"
          role="img"
          aria-label={`${formatMarks(kept)} marks kept, ${formatMarks(data.givenBack)} given back`}
        >
          <span className="bg-brand" style={{ width: `${keptWidth}%` }} />
          <span className="bg-amber-600" style={{ width: `${100 - keptWidth}%` }} />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Kept {formatMarks(kept)}</span>
          <span>
            Given back {formatMarks(data.givenBack)} ({backPct}%)
          </span>
        </div>
        {data.blank > 0 && (
          <p className="text-sm text-muted-foreground">
            You read and left <strong className="text-foreground">{data.blank}</strong> of {data.total} questions blank.
          </p>
        )}
      </div>

      {data.tryMore.length > 0 && (
        <Group icon={TrendingUp} tone="text-brand-accent" title="Try more of these">
          {data.tryMore.map((c) => (
            <Row key={c.chapter} chapter={c} badge={tenths(c)}>
              {c.right} of {c.right + c.wrong} right, and {c.blank} left blank.
            </Row>
          ))}
          <p className="text-xs text-muted-foreground">
            You&rsquo;re well above {be} here. Even a half-sure answer in these chapters is likely to earn marks.
          </p>
        </Group>
      )}

      {data.costing.length > 0 && (
        <Group icon={TrendingDown} tone="text-red-600 dark:text-red-400" title="Costing you marks so far">
          {data.costing.map((c) => (
            <Row
              key={c.chapter}
              chapter={c}
              badge={`${formatMarks(c.net)} marks`}
              link={{
                href: links.chapters[c.chapter]
                  ? drillChapterHref("answer_or_skip", links.chapters[c.chapter])
                  : goPracticeHref(exam, subject, c.chapter),
                label: `Fix ${c.chapter} before you answer more here`,
              }}
            >
              {c.right} right, {c.wrong} wrong.
            </Row>
          ))}
        </Group>
      )}

      {data.quick.length > 0 && (
        <Group icon={Clock} tone="text-amber-700 dark:text-amber-400" title="Quick guesses">
          {data.quick.map((c) => (
            <Row
              key={c.chapter}
              chapter={c}
              badge={tenths(c)}
              link={{ href: goPracticeHref(exam, subject, c.chapter), label: `Practise ${c.chapter}` }}
            >
              Most answers here take under {Math.ceil(c.medianSecs ?? 0)} seconds, and {c.right} of {c.right + c.wrong} were
              right. That&rsquo;s guessing, not knowing. Speed isn&rsquo;t the problem: learn the chapter first.
            </Row>
          ))}
        </Group>
      )}

      {nothing && <p className="text-sm text-muted-foreground">No chapter stands out yet. Keep answering where you&rsquo;re sure.</p>}

      {data.thin > 0 && (
        <p className="text-xs text-muted-foreground">
          {data.thin === 1 ? "1 more chapter has" : `${data.thin} more chapters have`} fewer than {MIN_ANSWERS} answers. They&rsquo;ll
          show here once they do.
        </p>
      )}
    </section>
  );
}

function tenths(c: AosChapter): string {
  return `${Math.round((c.right / (c.right + c.wrong)) * 10)} in 10 right`;
}

function Group({
  icon: Icon,
  tone,
  title,
  children,
}: {
  icon: typeof Clock;
  tone: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <h3 className={`flex items-center gap-2 text-sm font-semibold ${tone}`}>
        <Icon className="h-4 w-4" aria-hidden="true" />
        {title}
      </h3>
      {children}
    </div>
  );
}

function Row({
  chapter,
  badge,
  link,
  children,
}: {
  chapter: AosChapter;
  badge: string;
  link?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1 rounded-lg border p-3">
      <div className="flex items-baseline justify-between gap-3">
        <strong className="text-sm">{chapter.chapter}</strong>
        <span className="shrink-0 text-xs text-muted-foreground">{badge}</span>
      </div>
      <p className="text-sm text-muted-foreground">{children}</p>
      {link && (
        <Link
          href={link.href}
          prefetch={false}
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {link.label}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
