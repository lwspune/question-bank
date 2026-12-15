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
import { cache } from "react";
import StudyContext from "@/components/StudyContext";
import Link from "next/link";
import QuietLink from "@/components/QuietLink";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, ChevronDown, ClipboardCheck, Compass, Dumbbell, SlidersHorizontal } from "lucide-react";
import GuideShell from "@/app/guide/_components/GuideShell";
import { Button } from "@/components/ui/button";
import { examRobots } from "@/lib/seo/examRobots";
import { getQuestionResources, resolveResourcesById } from "@/lib/links/questionResources";
import { chapterNotesCopy, chapterNotesLink } from "@/lib/notes/chapterNotesLink";
import { getPaperLinksForQuestions } from "@/lib/questions/paperLinks";
import { createSupabaseAnonClient, createTypedAnonClient } from "@/lib/supabase/server";
import { examAltLang, getExamBySlug } from "@/lib/exam/examContext";
import { questionsLandingTitle } from "@/lib/seo/pageTitles";
import {
  listChapterLandings,
  getChapterLanding,
  getSiblingLandings,
  loadLandingSubtopics,
  browseHrefFor,
  landingHref,
  listExamChapters,
  listExamsWithChapters,
  MIN_QUESTIONS_FOR_LANDING,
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
import RememberVisit from "@/components/visits/RememberVisit";
import { canonicalFor } from "@/lib/sites/intl";
import ChapterFixLine from "@/components/drill/ChapterFixLine";
import { chipLabel } from "@/lib/links/chipLabel";
import { CHAPTER_FIX_FROM } from "@/lib/drill/from";
import { loadMoreQuestionLinks, questionPageLinks } from "@/lib/questionPages/query";
import { displayStem } from "@/lib/questionPages/slug";
import { loadChapterWeights } from "@/lib/me/startNextServer";
import type { ChapterWeight } from "@/lib/me/startNext";
import { buildExamSubjects, nextChapterByMarks, chapterWeightLines, toExamChapterInputs } from "@/lib/pyqs/examChapters";
import { chapterMarksLine, topicLine } from "@/lib/pyqs/topics";
import { loadChapterTopics } from "@/lib/pyqs/chapterServer";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";
import { pyqsSideNav } from "@/lib/pyqs/pyqsNav";
import { getSubjectChapterTopSlug } from "@/lib/homework/query";
import { topChapterHref } from "@/lib/homework/links";
import { slugify } from "@/lib/slug";
import type { ChapterTopic } from "@/app/questions/_components/ChapterTopics";
import ChapterQuestions from "@/app/questions/_components/ChapterQuestions";
import { yearChoices, yearsBetween } from "@/lib/pyqs/yearChoices";
import { practiceLink } from "@/lib/pyqs/practiceLink";
import { chapterLangSwitch } from "@/lib/pyqs/langSwitch";
import { QuestionLangDefaultProvider } from "@/lib/i18n/QuestionLangDefault";
import KnowMore from "@/components/KnowMore";
import ChapterProgress from "@/app/questions/_components/ChapterProgress";
import RememberPyqChapter from "@/app/questions/_components/RememberPyqChapter";
import ImportantQuestionsCard from "@/app/questions/_components/ImportantQuestionsCard";
import { importantCardRows, showsImportantCard, type ImportantRow } from "@/lib/questions/importantCard";
import { loadChapterTopPyqs } from "@/lib/homework/chapterTop";
import { boardMarksLabel, loadBoardPyqMarks } from "@/lib/board/pyqMarks";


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

  const important = showsImportantCard(landing.examSlug) ? await loadImportantCard(landing) : null;
  const title = questionsLandingTitle({
    chapterName: landing.chapterName,
    examDisplay: getExamBySlug(landing.examSlug)?.displayName ?? landing.examName,
    subjectName: landing.subjectName,
    practiceOnly: landing.practiceOnly,
    importantQuestions: important !== null,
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
          const text = displayStem(l.text);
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

/** The chapter's Top 10 PYQs page, where its subject has a published homework plan; null otherwise or on a failed read. */
async function loadTopTenHref(landing: ChapterLanding): Promise<string | null> {
  try {
    const planSlug = await getSubjectChapterTopSlug(createSupabaseAnonClient(), {
      examId: landing.examId,
      subjectId: landing.subjectId,
      chapterId: landing.chapterId,
    });
    return planSlug ? topChapterHref(planSlug, slugify(landing.chapterName)) : null;
  } catch (e) {
    console.error("questions top 10 read failed", landing.chapterId, e instanceof Error ? e.message : e);
    return null;
  }
}

/**
 * The Top 10 important questions card's rows (2026-12-07, trial exams in
 * lib/questions/importantCard.ts): the plan's Top 10, cut to stem + asked line
 * + marks on the server so the page carries a few KB, not the full questions.
 * Null on no plan or a failed read: the card goes, never the page. Cached per
 * render, so the title (generateMetadata) and the page share one read.
 */
function loadImportantCard(landing: ChapterLanding) {
  // Keyed on primitives: React's cache compares arguments by identity.
  return importantCardFor(landing.examId, landing.subjectId, landing.chapterId, landing.chapterName);
}

const importantCardFor = cache(async function importantCardFor(
  examId: string,
  subjectId: string,
  chapterId: string,
  chapterName: string
): Promise<{ rows: ImportantRow[]; href: string } | null> {
  const ids = { examId, subjectId, chapterId };
  const top = await loadChapterTopPyqs(createSupabaseAnonClient(), ids, "questions");
  if (!top) return null;
  let marks: Record<string, string> = {};
  try {
    const firsts = top.slots.flatMap((s) => (s.questions[0] ? [s.questions[0].id] : []));
    const printed = await loadBoardPyqMarks(createTypedAnonClient(), firsts);
    marks = Object.fromEntries(Object.entries(printed).map(([id, m]) => [id, boardMarksLabel(m)]));
  } catch (e) {
    // Marks are a detail of the row: the card stays without them.
    console.error("questions important card marks:", chapterId, e instanceof Error ? e.message : e);
  }
  const rows = importantCardRows(top.slots, marks);
  return rows.length > 0 ? { rows, href: topChapterHref(top.planSlug, slugify(chapterName)) } : null;
});

/** The chapter after this one by marks a paper, in its subject (the exam page's order). */
async function loadNextChapter(
  landing: ChapterLanding,
  weights: readonly ChapterWeight[]
): Promise<{ name: string; href: string; line: string; byMarks: boolean } | null> {
  try {
    const rows = await listExamChapters(landing.examSlug);
    const subjects = buildExamSubjects(toExamChapterInputs(rows, MIN_QUESTIONS_FOR_LANDING), weights);
    const next = nextChapterByMarks(subjects, landing.chapterId);
    if (!next) return null;
    const noun = landing.practiceOnly ? "questions" : "PYQs";
    const marks = chapterWeightLines(next.weight)?.marks;
    return {
      name: next.name,
      href: next.href,
      line: marks ? `${marks} · ${next.count} ${noun}` : `${next.count} ${noun}`,
      // An exam with no published papers orders its chapters by size, not marks.
      byMarks: Boolean(marks),
    };
  } catch (e) {
    console.error("questions next chapter failed", landing.chapterId, e instanceof Error ? e.message : e);
    return null;
  }
}

export default async function ChapterQuestionsPage(props: Params) {
  const params = await props.params;
  const landing = await getChapterLanding(
    params.examSlug,
    params.subjectSlug,
    params.chapterSlug
  );
  if (!landing) notFound();

  const kind = landing.practiceOnly ? "practice" : "pyq";
  const noun = landing.practiceOnly ? "questions" : "PYQs";
  const [chapter, siblings, subtopics, chapterTests, weights, topTenHref, examsWithChapters, important] = await Promise.all([
    loadChapterTopics(landing.chapterId, kind),
    getSiblingLandings(landing),
    loadLandingSubtopics(landing),
    listChapterTests(),
    landing.practiceOnly ? Promise.resolve([] as ChapterWeight[]) : loadChapterWeights(landing.examId),
    // The trial exams show the Top 10 as a card; the rest keep the button.
    showsImportantCard(landing.examSlug) ? Promise.resolve(null) : loadTopTenHref(landing),
    // The Exams menu; a failed read leaves it with All exams only, never fails the page.
    listExamsWithChapters().catch(() => [] as string[]),
    showsImportantCard(landing.examSlug) ? loadImportantCard(landing) : Promise.resolve(null),
  ]);
  const rows = [...chapter.rows.values()];
  // Each question's source pill opens the paper it came from.
  const paperLinks = await getPaperLinksForQuestions(createSupabaseAnonClient(), rows);
  // Each pilot question links its own page (QUESTION_PAGES_SPEC.md): decided from these rows, no read.
  const pageLinks = questionPageLinks(rows, landingHref(landing));
  // The chapter's other questions with a page, so every one is a link away from here.
  const [moreLinks, next] = await Promise.all([
    loadMoreQuestionLinks(landing, new Set(rows.map((q) => q.id))),
    loadNextChapter(landing, weights),
  ]);

  // The chapter's weight at its heaviest paper (as the exam page lists it).
  const weight = weights
    .filter((w) => w.chapterId === landing.chapterId)
    .reduce<ChapterWeight | null>((best, w) => (!best || w.marksPerPaper > best.marksPerPaper ? w : best), null);
  const marksLine = chapterMarksLine({
    weight,
    count: landing.questionCount,
    noun,
    minYear: landing.practiceOnly ? null : landing.profile?.minYear ?? null,
    maxYear: landing.practiceOnly ? null : landing.profile?.maxYear ?? null,
  });

  const topics: ChapterTopic[] = chapter.topics.map((t, i) => ({
    subtopicId: t.subtopicId,
    name: t.name,
    line: topicLine({ count: t.count, chapterCount: landing.questionCount, weight, noun }),
    count: t.count,
    rows: t.questionIds.slice(0, chapter.plan[i]).flatMap((id) => chapter.rows.get(id) ?? []),
  }));
  // The chapter's topic order; the line above the topics is counted per view.
  const taught = chapter.topics.some((t) => t.subtopicId !== null && t.taught);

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

  const years = landing.practiceOnly
    ? { ranges: [], more: [] }
    : yearChoices(yearsBetween(landing.profile?.minYear ?? null, landing.profile?.maxYear ?? null));

  const examEntry = getExamBySlug(landing.examSlug);
  const practice = practiceLink(landing, { boardExam: examEntry?.boardExam === true });
  // English · second language · Both, where a question here is translated (2026-12-11).
  const langSwitch = chapterLangSwitch({ exam: examEntry, rows });

  // Reuse the same chapter→notes/guide mapping the /browse cards use, so a
  // rename stays a one-place fix rather than drifting between surfaces.
  const resources = getQuestionResources({
    examName: landing.examName,
    subjectName: landing.subjectName,
    chapterName: landing.chapterName,
    subtopicName: null,
  });
  // The chapter's notes, or the NCERT textbook board's for a board that follows
  // it (2026-12-14). getQuestionResources needs a subtopic to find notes, so it
  // never gave this chapter-level row one.
  const chapterNotes = chapterNotesLink(examEntry, landing.subjectName, landing.chapterName);
  const notesCopy = chapterNotes ? chapterNotesCopy(chapterNotes) : null;

  return (
    <GuideShell
      guideTitle={landing.practiceOnly ? "Questions" : "PYQs"}
      sideNavLabel="Exams"
      sideNav={pyqsSideNav(examsWithChapters, landing.examSlug)}
      mineFirst
      wide
      breadcrumbs={[
        { href: pyqsExamHref(landing.examSlug), label: landing.examName },
        { href: pyqsExamHref(landing.examSlug), label: landing.practiceOnly ? "Questions" : "PYQs" },
        { label: landing.subjectName },
      ]}
    >
      <div className="max-w-4xl">
        <RememberVisit
          href={landingHref(landing)}
          title={`${landing.examName} ${landing.subjectName}: ${landing.chapterName}`}
          kind="chapter"
        />
        <RememberPyqChapter
          examSlug={landing.examSlug}
          href={landingHref(landing)}
          title={`${landing.chapterName} · ${landing.subjectName}`}
        />

        <h1 className="text-3xl font-semibold tracking-tight">
          {landing.chapterName}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {marksLine.marks && <strong className="font-semibold text-foreground">{marksLine.marks}</strong>}
          {marksLine.marks && " · "}
          {marksLine.rest}
        </p>
        {/* Folded (owner, 2026-10-10; the lead joined it 2026-12-05): on a
            phone these lines pushed the first question below the fold.
            <details> keeps them in the HTML, so the facts search engines and
            ChatGPT quote are still on the page. */}
        <KnowMore summary="About this chapter" className="mt-2">
          <p>{landingLead(landing)}</p>
          {headerLines.length > 0 && (
            <ul className="space-y-0.5">
              {headerLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
        </KnowMore>

        <ChapterProgress chapterId={landing.chapterId} kind={kind} total={landing.questionCount} />

        {/* The Fix line, for a signed-in student with mistakes waiting from
            this chapter; nothing for anyone else. Swapped in the browser, so
            the cached copy is the same for everyone. The sentence it used to
            replace ("Try each question… Sign in…") went 2026-12-06 (owner:
            not needed, and it asked signed-in students to sign in). */}
        <StudyContext chapterId={landing.chapterId} />
        {rows.length > 0 && (
          <ChapterFixLine chapterId={landing.chapterId} from={CHAPTER_FIX_FROM.questions} className="mt-6" />
        )}

        {important && (
          <ImportantQuestionsCard
            rows={important.rows}
            href={important.href}
            exam={landing.examSlug}
            subject={landing.subjectSlug}
          />
        )}

        <div className="mt-6">
          {rows.length === 0 ? (
            <p className="rounded-md border p-6 text-muted-foreground">
              No public questions here yet.
            </p>
          ) : (
            <QuestionLangDefaultProvider value={langSwitch?.defaultLang ?? null}>
              <ChapterQuestions
                langSwitch={langSwitch?.alt ?? null}
                taught={taught}
                ranges={years.ranges}
                more={years.more}
                topTenHref={topTenHref ?? null}
                countHeading={important !== null}
                topics={topics}
                chapterId={landing.chapterId}
                kind={kind}
                examId={landing.examId}
                subjectId={landing.subjectId}
                maxYear={landing.practiceOnly ? null : landing.profile?.maxYear ?? null}
                altLang={examAltLang(examEntry)}
                chapter={{ examSlug: landing.examSlug, subjectSlug: landing.subjectSlug, chapterSlug: landing.chapterSlug }}
                resourcesById={resolveResourcesById(rows)}
                paperLinks={Object.fromEntries(paperLinks)}
                pageLinks={Object.fromEntries(pageLinks)}
                supabaseUrl={process.env.NEXT_PUBLIC_SUPABASE_URL!}
              />
            </QuestionLangDefaultProvider>
          )}
        </div>

        {/* The chapter's other ways in, moved here from the top (owner,
            2026-12-06) so a phone's first screen reaches the questions. They
            stay links on every chapter page, which search engines and
            ChatGPT read. */}
        <nav aria-label="More for this chapter" className="mt-8">
          <h2 className="section-title mb-3">More for this chapter</h2>
          <div className="flex flex-wrap gap-2">
            {notesCopy && chapterNotes && (
              <Button asChild variant="outline" size="wrap" className={PHONE_CHIP}>
                <Link href={chapterNotes.href} aria-label={notesCopy.chipFull}>
                  <BookOpen className="mr-1.5 h-4 w-4 shrink-0" />
                  <ChipText full={notesCopy.chipFull} short={notesCopy.chipShort} />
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
            {practice && (
              <Button asChild variant="outline" size="wrap" className={PHONE_CHIP}>
                {/* Quiet: off a board exam it opens a filtered /browse, a live render. */}
                <QuietLink href={practice.href} aria-label={`Practice questions (${practice.count})`}>
                  <Dumbbell className="mr-1.5 h-4 w-4 shrink-0" aria-hidden />
                  <ChipText full={`Practice questions (${practice.count})`} short={`Practice (${practice.count})`} />
                </QuietLink>
              </Button>
            )}
            <Button asChild variant="outline" size="wrap" className={PHONE_CHIP}>
              {/* Quiet (2026-11-28): a filtered /browse is a live render, so it
                  is fetched on a tap, never just because it is on screen. */}
              <QuietLink href={browseHrefFor(landing)} aria-label={`More filters for all ${landing.questionCount} in the question bank`}>
                <SlidersHorizontal className="mr-1.5 h-4 w-4 shrink-0" />
                <ChipText full="More filters" short="Filters" />
              </QuietLink>
            </Button>
          </div>
        </nav>

        {next && (
          <Link
            href={next.href}
            prefetch={false}
            className="mt-8 flex items-center gap-3 rounded-xl bg-primary px-4 py-3.5 text-primary-foreground transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold uppercase tracking-wide opacity-80">{next.byMarks ? "Next chapter by marks" : "Next chapter"}</span>
              <span className="block text-[15px] font-semibold">{next.name}</span>
              <span className="block text-sm opacity-80">{next.line}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        )}

        {moreLinks.length > 0 && <MoreQuestions links={moreLinks} />}

        <SiblingLinks siblings={siblings} />
      </div>
    </GuideShell>
  );
}
