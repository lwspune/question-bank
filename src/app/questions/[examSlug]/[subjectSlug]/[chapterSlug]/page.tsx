/**
 * Public per-chapter question landing page.
 *
 * The cacheable, indexable counterpart to `/browse`. Same questions, addressed
 * by path instead of query string — which is what lets Next cache it (a page
 * reading `searchParams` never can) and what gives Google a real page to rank
 * instead of a single `/browse` URL for the whole bank.
 *
 * Read-only by design: no filters, no download dialog, PUBLIC questions only.
 * Anything beyond that is one click away in the tool itself.
 */
import StudyContext from "@/components/StudyContext";
import Link from "next/link";
import QuietLink from "@/components/QuietLink";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, ChevronDown, ClipboardCheck, Compass, Target } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import QuestionList from "@/app/browse/QuestionList";
import { examRobots } from "@/lib/seo/examRobots";
import { getQuestionResources } from "@/lib/links/questionResources";
import { getPaperLinksForQuestions } from "@/lib/questions/paperLinks";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { getExamBySlug } from "@/lib/exam/examContext";
import { questionsLandingTitle } from "@/lib/seo/pageTitles";
import {
  listChapterLandings,
  getChapterLanding,
  getSiblingLandings,
  loadLandingQuestions,
  loadLandingSubtopics,
  browseHrefFor,
  landingHref,
  LANDING_PAGE_SIZE,
  type ChapterLanding,
} from "@/lib/questions/landing";
import {
  landingLead,
  landingDescription,
  difficultyLine,
  subtopicsLine,
  updatedLine,
} from "@/lib/questions/landingSummary";
import { mockCta } from "@/lib/notes/keepGoing";
import { mockCtaCopy, withChapterTest } from "@/lib/mocks/chapterTests";
import { listChapterTests } from "@/lib/mocks/chapterTestsQuery";
import { examHomeHref } from "@/lib/exam/examHome";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import RememberVisit from "@/components/visits/RememberVisit";
import { canonicalFor } from "@/lib/sites/intl";
import ChapterFixLine from "@/components/drill/ChapterFixLine";
import { chipLabel } from "@/lib/links/chipLabel";
import { CHAPTER_FIX_FROM } from "@/lib/drill/from";
import { loadMoreQuestionLinks, questionPageLinks } from "@/lib/questionPages/query";
import { plainStem } from "@/lib/questionPages/slug";


/** Rebuilt daily; new chapters appear without a deploy. */
export const revalidate = 86400;

/**
 * A SAFETY CEILING, not a selection: every eligible chapter is pre-built.
 *
 * This used to read `.slice(0, 40)` — "pre-build only the busiest chapters, the
 * rest render on first request and are then cached exactly the same way". That
 * reasoning priced the build and never priced the MISS, and the miss turned out
 * to be the expensive half.
 *
 * A page that was never built has no stale copy for ISR to serve, so the first
 * request is a true miss that pays the full render. Measured 2026-09-17 against
 * production: a cold landing page took 1.86-2.60 s, the same URL warm 0.23-0.27 s
 * (`X-Vercel-Cache: HIT`). Googlebot fetches ~4 HTML pages/day across this whole
 * site (Crawl stats: 1,173 requests over 51 days, 17.48% HTML), so it returns to
 * any given landing page months apart — far beyond `revalidate`. Essentially
 * every crawl of this route was therefore paying ~2.5 s, which suppresses crawl
 * rate, which lengthens the gap, which guarantees the next hit is cold too.
 *
 * The build cost the old cap was avoiding does not exist at this size. Measured
 * on the same machine, cold `.next` each time:
 *
 *      cap  40 -> 6m22s   (823 HTML on disk)
 *      cap 150 -> 3m01s   (933)
 *      cap 800 -> 3m51s   (1,413 — all 630 eligible chapters)
 *
 * Build time is dominated by compilation, not by these pages; 590 extra pages
 * cost nothing measurable and produced zero ECONNRESETs. Note the 40-cap run was
 * the SLOWEST of the three, so treat these as "the same, within noise" rather
 * than as a speed-up.
 *
 * The 800 is a ceiling against unbounded growth, not a ranking — 630 chapters
 * qualify today (>= MIN_QUESTIONS_FOR_LANDING). If the taxonomy ever approaches
 * it, raise it deliberately after re-measuring rather than letting it silently
 * truncate the tail again. The sort is kept only so the build order is
 * deterministic.
 */
export async function generateStaticParams() {
  try {
    const landings = await listChapterLandings();
    return [...landings]
      .sort((a, b) => b.questionCount - a.questionCount)
      .slice(0, 800)
      .map((l) => ({
        examSlug: l.examSlug,
        subjectSlug: l.subjectSlug,
        chapterSlug: l.chapterSlug,
      }));
    // A Supabase blip during a build must not fail the DEPLOY — pre-building is
    // an optimisation, not a correctness requirement. Returning nothing means
    // every page renders on first request instead. That is now a much worse
    // outcome than it was under the old 40-cap (see above), but it is still
    // strictly better than a failed deploy. Mirrors the guard on the sitemap's
    // DB read.
  } catch {
    return [];
  }
}

type Params = {
  params: Promise<{ examSlug: string; subjectSlug: string; chapterSlug: string }>;
};

export async function generateMetadata(props: Params): Promise<Metadata> {
  const params = await props.params;
  const landing = await getChapterLanding(
    params.examSlug,
    params.subjectSlug,
    params.chapterSlug
  );
  if (!landing) return { title: "Questions not found" };

  const title = questionsLandingTitle({
    chapterName: landing.chapterName,
    examDisplay: getExamBySlug(landing.examSlug)?.displayName ?? landing.examName,
    subjectName: landing.subjectName,
    practiceOnly: landing.practiceOnly,
  });
  // The same sentence the page opens with, so the <meta> tag and the first
  // screen state the same facts (count, papers, years).
  const description = landingDescription({ chapterName: landing.chapterName, lead: landingLead(landing) });

  // An exam whose figures must stay out of image search (registry noImageIndex).
  const robots = examRobots(landing.examSlug);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalFor(landingHref(landing)) },
    openGraph: { title, description, type: "website" },
    ...(robots ? { robots } : {}),
  };
}

function SiblingLinks({ siblings }: { siblings: ChapterLanding[] }) {
  if (siblings.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="text-sm font-medium text-muted-foreground">
        More chapters in this subject
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {siblings.map((s) => (
          <li key={s.chapterId}>
            <Link
              href={landingHref(s)}
              className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {s.chapterName}
              <span className="text-xs text-muted-foreground">
                {s.questionCount}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * Every other question of the chapter that has a page of its own (the
 * question-page pilot, QUESTION_PAGES_SPEC.md). Folded, so a student scrolls
 * past one line; the links are in the HTML either way, which is the point:
 * a crawler reaches each question page from its chapter. Not preloaded.
 */
function MoreQuestions({ links }: { links: { href: string; text: string }[] }) {
  return (
    <details id="more-questions" className="group mt-10 scroll-mt-20">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
        More questions with full solutions ({links.length})
        <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <ul className="mt-3 space-y-1.5 text-sm">
        {links.map((l) => {
          const text = plainStem(l.text);
          return (
            <li key={l.href}>
              <Link href={l.href} prefetch={false} className="line-clamp-1 text-brand-accent underline-offset-2 hover:underline">
                {text.length > 110 ? `${text.slice(0, 110).replace(/\s+\S*$/, "")}…` : text}
              </Link>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

/**
 * On a phone the chapter's buttons are compact pills (2026-11-07, owner OK'd
 * on a mockup): three full-width buttons took three rows above the questions.
 * From sm up they are the usual buttons.
 */
const PHONE_CHIP = "max-sm:min-h-9 max-sm:rounded-full max-sm:px-3 max-sm:py-1.5 max-sm:text-[13px]";

/** The short label on a phone, the full one from sm up (the link's aria-label carries the full one). */
function ChipText({ full, short }: { full: string; short: string }) {
  return (
    <>
      <span className="sm:hidden">{short}</span>
      <span className="hidden sm:inline">{full}</span>
    </>
  );
}

export default async function ChapterQuestionsPage(props: Params) {
  const params = await props.params;
  const landing = await getChapterLanding(
    params.examSlug,
    params.subjectSlug,
    params.chapterSlug
  );
  if (!landing) notFound();

  const [questions, siblings, subtopics, chapterTests] = await Promise.all([
    loadLandingQuestions(landing),
    getSiblingLandings(landing),
    loadLandingSubtopics(landing),
    listChapterTests(),
  ]);
  // Each question's source pill opens the paper it came from.
  const paperLinks = await getPaperLinksForQuestions(createSupabaseAnonClient(), questions.rows);
  // Each pilot question links its own page (QUESTION_PAGES_SPEC.md): decided from these rows, no read.
  const pageLinks = questionPageLinks(questions.rows, landingHref(landing));
  // The chapter's other questions with a page, so every one is a link away from here.
  const moreLinks = await loadMoreQuestionLinks(landing, new Set(questions.rows.map((q) => q.id)));

  // The quotable header: every line is a fact the bank can back, and a line
  // the bank cannot back is null and simply not rendered.
  const headerLines = [
    difficultyLine(landing.profile),
    subtopicsLine(subtopics),
    updatedLine(landing.lastAdded),
  ].filter((s): s is string => s !== null);
  // The chapter's own test when it has one, else the exam's past papers.
  const mock = withChapterTest(
    landing.practiceOnly ? null : mockCta(landing.examName),
    chapterTests.get(landing.chapterId),
    landing.chapterName
  );

  // Reuse the same chapter→notes/guide mapping the /browse cards use, so a
  // rename stays a one-place fix rather than drifting between surfaces.
  const resources = getQuestionResources({
    examName: landing.examName,
    subjectName: landing.subjectName,
    chapterName: landing.chapterName,
    subtopicName: null,
  });

  const showing = Math.min(questions.rows.length, LANDING_PAGE_SIZE);
  const hasMore = questions.totalCount > showing;

  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:p-8">
        <RememberVisit
          href={landingHref(landing)}
          title={`${landing.examName} ${landing.subjectName}: ${landing.chapterName}`}
          kind="chapter"
        />
        <Breadcrumbs
          items={[
            { href: "/questions", label: "Questions" },
            { href: examHomeHref(landing.examSlug), label: landing.examName },
            { label: landing.subjectName },
          ]}
        />

        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          {landing.chapterName}
        </h1>
        <p className="mt-2 text-muted-foreground">{landingLead(landing)}</p>
        {/* Folded (owner, 2026-10-10): on a phone these lines pushed the first
            question below the fold. <details> keeps them in the HTML, so the
            facts search engines and ChatGPT quote are still on the page. */}
        {headerLines.length > 0 && (
          <details className="group mt-2 text-sm text-muted-foreground">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded font-medium hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
              About this chapter
              <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <ul className="mt-1.5 space-y-0.5">
              {headerLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </details>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild variant="brand" size="wrap" className={PHONE_CHIP}>
            <Link href={browseHrefFor(landing)}>
              Filter all {landing.questionCount} in the question bank
              <ArrowRight className="ml-1.5 h-4 w-4 shrink-0" />
            </Link>
          </Button>
          {resources.notes && (
            <Button asChild variant="outline" size="wrap" className={PHONE_CHIP}>
              <Link href={resources.notes.href} aria-label={resources.notes.label}>
                <BookOpen className="mr-1.5 h-4 w-4 shrink-0" />
                <ChipText full={resources.notes.label} short={chipLabel(resources.notes.label)} />
              </Link>
            </Button>
          )}
          {resources.guide && (
            <Button asChild variant="outline" size="wrap" className={PHONE_CHIP}>
              <Link href={resources.guide.href} aria-label={resources.guide.label}>
                <Compass className="mr-1.5 h-4 w-4 shrink-0" />
                <ChipText full={resources.guide.label} short={chipLabel(resources.guide.label)} />
              </Link>
            </Button>
          )}
          {mock && (
            <Button asChild variant="outline" size="wrap" className={PHONE_CHIP}>
              <Link href={mock.href} aria-label={mockCtaCopy(mock).short}>
                <ClipboardCheck className="mr-1.5 h-4 w-4 shrink-0" />
                <ChipText full={mockCtaCopy(mock).short} short={mockCtaCopy(mock).chip} />
              </Link>
            </Button>
          )}
        </div>

        {/* The product's promise, where most new students first land (54% of
            sign-ups in October 2026 started on a chapter page). Same for every
            visitor, so the page stays cached. A signed-in student with mistakes
            waiting from this chapter sees the Fix line IN ITS PLACE (2026-11-07):
            the sentence asks them to sign in, which they have. Swapped in the
            browser, so the cached copy is the sentence for everyone. */}
        <StudyContext chapterId={landing.chapterId} />
        {questions.rows.length > 0 && (
          <ChapterFixLine chapterId={landing.chapterId} from={CHAPTER_FIX_FROM.questions} className="mt-6">
            <p className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
              <Target className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
              <span>
                Try each question before you open its answer. Sign in, and the ones you get wrong
                come back in Fix your mistakes until you get them right.
              </span>
            </p>
          </ChapterFixLine>
        )}

        <div className="mt-4">
          {questions.rows.length === 0 ? (
            <p className="rounded-md border p-6 text-muted-foreground">
              No public questions here yet.
            </p>
          ) : (
            <QuestionList
              questions={questions.rows}
              pageOffset={0}
              canEdit={false}
              isLoggedIn={false}
              supabaseUrl={process.env.NEXT_PUBLIC_SUPABASE_URL!}
              includeExam={false}
              breadcrumbFixed={{ subject: true, chapter: true }}
              paperLinks={paperLinks}
              pageLinks={pageLinks}
            />
          )}
        </div>

        {hasMore && (
          <div className="mt-8 rounded-md border p-6 text-center">
            <p className="text-muted-foreground">
              Showing the first {showing} of {questions.totalCount}.
            </p>
            <Button asChild className="mt-3" variant="brand">
              {/* Quiet (2026-11-28): a filtered /browse is a live render, and
                  this button was preloaded on every chapter page view. */}
              <QuietLink href={browseHrefFor(landing)}>
                See all {questions.totalCount} questions
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </QuietLink>
            </Button>
          </div>
        )}

        {moreLinks.length > 0 && <MoreQuestions links={moreLinks} />}

        <SiblingLinks siblings={siblings} />
      </main>
      <Footer />
    </>
  );
}
