import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, FileText, History } from "lucide-react";
import GuideShell from "@/app/guide/_components/GuideShell";
import GuideHero from "@/app/guide/_components/GuideHero";
import { getMockExam, getMockExams, mockFamilyOf, mockMenuSubjects, mockSideNav } from "@/lib/mocks/mocksNav";
import { groupMocksForType, mockDownloadHref } from "@/lib/mocks/catalogue";
import { EXAM_REGISTRY, examAltLang, examDefaultLang, getExamByName, type ExamSlug } from "@/lib/exam/examContext";
import { QuestionLangDefaultProvider } from "@/lib/i18n/QuestionLangDefault";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getNotesExamGroup } from "@/lib/notes/notesNav";
import { downloadPageTitle, paperPageHref, paperYearRange, plainPaperTitle } from "@/lib/mocks/paperPage";
import {
  YEAR_NOTES,
  newestSittingLabel,
  openYearKeys,
  paperCountLabel,
  pastPapersFaq,
  pastPapersNextStep,
  yearHeading,
} from "@/lib/mocks/pastPapersPage";
import { loadExamPaperFacts, pastPapersOf } from "@/lib/mocks/paperFactsServer";
import { pastPapersJsonLd, serializeJsonLd } from "@/lib/mocks/pastPapersJsonLd";
import { getSubjectGuides } from "@/lib/guide/guideCatalog";
import PaperDownload from "../../../_components/PaperDownload";
import PastPaperOpenTracker from "../../../_components/PastPaperOpenTracker";
import PaperFactsList from "../../../_components/PaperFactsList";
import PaperTrendCards, { trendsTitle as titleForTrends } from "../../../_components/PaperTrendCards";
import { canonicalFor } from "@/lib/sites/intl";

// Same refresh as the /mock lists beside it.
export const revalidate = 3600;

type Params = { examSlug: string };

/** Every exam, including one with no past papers yet: an honest empty state beats a 404. */
export function generateStaticParams(): Params[] {
  return getMockExams(EXAM_REGISTRY).map((e) => ({ examSlug: e.slug as string }));
}

/** The exam's strategy guides, where it has any: the one guide, or the exam's guide hub. */
function guideHref(slug: ExamSlug): string | null {
  const guides = getSubjectGuides(slug);
  if (guides.length === 0) return null;
  return guides.length === 1 ? guides[0].href : `/guide/${slug}`;
}

export async function generateMetadata(props: { params: Promise<Params> }): Promise<Metadata> {
  const params = await props.params;
  const exam = getMockExam(params.examSlug);
  if (!exam) return {};
  // The words students search (2026-10-15): "previous year question papers",
  // with the years we actually hold.
  const range = paperYearRange(await pastPapersOf(exam.examName));
  const solved = getExamByName(exam.examName)?.pastPaperSolutions === true;
  return {
    title: { absolute: downloadPageTitle(exam.examName, range, solved) },
    description: pageDescription(exam.examName, range, solved),
    alternates: { canonical: canonicalFor(mockDownloadHref(exam.slug)) },
  };
}

/** The meta description, shared with the page's JSON-LD so the two never differ. */
function pageDescription(examName: string, range: string | null, solved: boolean): string {
  return `${examName} previous year question papers${range ? ` from ${range}` : ""}, each exactly as it was set. Every paper is free to read online ${solved ? "with answers and worked solutions" : "with answers"}, or sit it as a timed mock. Your first PDF paper and answer key are free to download.`;
}

const SECTION_TITLE = "text-section font-semibold tracking-tight";
const SUMMARY =
  "flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-card px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden";
const CHEVRON = "h-4 w-4 shrink-0 text-brand-accent transition-transform group-open:rotate-90 motion-reduce:transition-none";

/**
 * One exam's past papers (2026-10-07; facts, trends and FAQ 2026-11-10): each
 * published past paper, grouped by year, with its paper and answer key a tap
 * away, and the facts a student searches for around them, all read from data
 * (lib/mocks/pastPapersPage.ts). The download box is the only per-viewer part,
 * and it asks the browser, so this page stays a cached copy that search
 * engines can read.
 */
export default async function MockDownloadList(props: { params: Promise<Params> }) {
  const params = await props.params;
  const exam = getMockExam(params.examSlug);
  if (!exam) notFound();

  const { papers, facts, trends } = await loadExamPaperFacts(exam.slug, exam.examName);
  const range = paperYearRange(papers);
  const groups = groupMocksForType("past-papers", papers);
  const open = openYearKeys(groups);
  const parent = mockFamilyOf(exam.slug);
  const altLang = examAltLang(getExamByName(exam.examName));
  const langDefault = examDefaultLang(getExamByName(exam.examName));
  const solved = getExamByName(exam.examName)?.pastPaperSolutions === true;
  const yearNotes = YEAR_NOTES[exam.slug] ?? {};

  const trendsTitle = titleForTrends(exam.examName, trends);
  const years = [...new Set(papers.map((m) => m.pyqYear).filter((y): y is number => y !== null))];
  const faq = pastPapersFaq({ examName: exam.examName, facts, years, paperCount: papers.length, solved, yearNotes });
  const newest = newestSittingLabel(papers);
  const guide = guideHref(exam.slug);
  const first = groups[0]?.items[0] ?? null;
  const nextStep = pastPapersNextStep({
    examSlug: exam.slug,
    examName: exam.examName,
    newest: first ? { slug: first.slug, title: first.title } : null,
    hasNotes: (getNotesExamGroup(exam.slug)?.subjects.length ?? 0) > 0,
  });

  const heading = `${exam.examName} previous year question papers${range ? ` (${range})` : ""}`;
  const breadcrumbs = [
    { href: "/mock", label: "Mocks" },
    ...(parent ? [{ href: `/mock/exam/${parent.slug}`, label: parent.name }] : []),
    { href: `/mock/exam/${exam.slug}`, label: exam.displayName },
    { label: "Past papers" },
  ];
  // For search engines only: built from the list, trail and FAQ rendered below.
  const jsonLd = pastPapersJsonLd({
    path: mockDownloadHref(exam.slug),
    name: heading,
    description: pageDescription(exam.examName, range, solved),
    papers: groups.flatMap((g) => g.items).map((m) => ({ title: plainPaperTitle(m.title), href: paperPageHref(m.slug) })),
    breadcrumbs,
    faq,
  });

  return (
    <QuestionLangDefaultProvider value={langDefault}>
    <GuideShell guideTitle="Mocks" sideNavLabel="Exams" sideNav={mockSideNav(params.examSlug, mockMenuSubjects(exam.slug, papers))} mineFirst breadcrumbs={breadcrumbs}>
      <script
        type="application/ld+json"
        // Server-rendered from this page's own data; `<` escaped by serializeJsonLd.
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <GuideHero
        eyebrow={`${exam.displayName} · Past papers`}
        title={heading}
        subtitle="Every paper as set. Read free, sit as a timed mock, or download a PDF."
      >
        <div className="flex flex-wrap items-center gap-2">
          {papers.length > 0 && (
            <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-semibold text-brand-accent">
              {paperCountLabel(papers.length)}
            </span>
          )}
          {newest && (
            <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-semibold text-brand-accent">
              Newest: {newest}
            </span>
          )}
          <Link
            href="/mock/attempts"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-control border px-3 text-ui font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <History className="h-4 w-4" aria-hidden />
            My attempts
          </Link>
        </div>
      </GuideHero>

      {groups.length === 0 ? (
        <p className="mt-8 rounded-card border border-dashed p-8 text-center text-ui text-muted-foreground">
          {exam.examName} past papers are coming soon. Check back shortly.
        </p>
      ) : (
        <div className="space-y-10">
          {/* The list first (owner, 2026-12-24): it is what a visitor came for. */}
          <section aria-labelledby="all-papers">
            <h2 id="all-papers" className={SECTION_TITLE}>
              All {paperCountLabel(papers.length)}, newest first
            </h2>
            <PastPaperOpenTracker exam={exam.slug}>
            <div className="mt-4 space-y-3">
              {groups.map((group, gi) => (
                <details key={group.key} open={open.has(group.key)} className="group rounded-card border bg-card">
                  <summary className={SUMMARY}>
                    <ChevronRight className={CHEVRON} aria-hidden />
                    <h3 className="text-body font-semibold">{yearHeading(exam.examName, group.label)}</h3>
                    <span className="ml-auto whitespace-nowrap text-ui text-muted-foreground">
                      {paperCountLabel(group.items.length)}
                    </span>
                  </summary>
                  {yearNotes[Number(group.key)] && (
                    <p className="mx-4 mb-3 rounded-control bg-muted px-3 py-2 text-ui">{yearNotes[Number(group.key)]}</p>
                  )}
                  {/* One card, divided rows (DESIGN_SPEC Rule 5): no box inside the box. */}
                  <ul className="divide-y border-t">
                    {group.items.map((m, mi) => (
                      <li key={m.slug} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <Link
                            href={paperPageHref(m.slug)}
                            data-paper-open="read"
                            data-paper-slug={m.slug}
                            className="text-body font-semibold leading-snug hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {/* The stored title's dashes become commas, as on the paper's own page. */}
                            {plainPaperTitle(m.title)}
                          </Link>
                          <p className="mt-1 flex items-center gap-1.5 text-caption text-muted-foreground">
                            <FileText className="h-3.5 w-3.5" aria-hidden />
                            {m.totalQuestions} questions
                          </p>
                        </div>
                        {/* Phone: Download full width, the other two side by side under it. From sm: one row, Download last. */}
                        <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:items-center">
                          <div className="col-span-2 sm:order-last" data-paper-open="download" data-paper-slug={m.slug}>
                            <PaperDownload
                              slug={m.slug}
                              paperTitle={plainPaperTitle(m.title)}
                              altLang={altLang}
                              variant="row"
                              filled={gi === 0 && mi === 0}
                            />
                          </div>
                          <Link
                            href={paperPageHref(m.slug)}
                            data-paper-open="read"
                            data-paper-slug={m.slug}
                            className={cn(buttonVariants({ variant: "outline" }), "min-h-11 px-3")}
                            aria-label={`Read ${plainPaperTitle(m.title)} online`}
                          >
                            Read online
                          </Link>
                          <Link
                            href={`/mock/${m.slug}`}
                            data-paper-open="mock"
                            data-paper-slug={m.slug}
                            className={cn(buttonVariants({ variant: "outline", size: "wrap" }), "min-h-11 justify-center px-3 text-center")}
                            aria-label={`Sit ${plainPaperTitle(m.title)} as a timed mock`}
                          >
                            Sit as a timed mock
                          </Link>
                        </div>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
            </PastPaperOpenTracker>
          </section>

          {facts.length > 0 && (
            <section aria-labelledby="paper-facts">
              <h2 id="paper-facts" className={SECTION_TITLE}>
                The {exam.examName} {facts.length === 1 ? "paper" : "papers"} at a glance
              </h2>
              <PaperFactsList facts={facts} />
            </section>
          )}

          {trends.length > 0 && (
            <section aria-labelledby="paper-trends">
              <h2 id="paper-trends" className={SECTION_TITLE}>
                {trendsTitle}
              </h2>
              <p className="mt-2 text-ui text-muted-foreground">
                Average questions a paper, counted from every published {exam.examName} past paper.
              </p>
              <PaperTrendCards trends={trends} />
              {guide && (
                <Link
                  href={guide}
                  className="mt-3 inline-flex min-h-11 items-center rounded-control text-ui font-semibold text-brand-accent underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Every chapter, year by year, in the {exam.examName} strategy guides
                </Link>
              )}
            </section>
          )}

          <section aria-labelledby="papers-faq">
            <h2 id="papers-faq" className={SECTION_TITLE}>
              Questions students ask
            </h2>
            <div className="mt-4 space-y-2">
              {faq.map((f, i) => (
                <details key={f.q} open={i === 0} className="group rounded-card border bg-card">
                  <summary className={SUMMARY}>
                    <ChevronRight className={CHEVRON} aria-hidden />
                    <h3 className="text-body font-semibold">{f.q}</h3>
                  </summary>
                  <p className="px-4 pb-4 pl-10 text-ui leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Every page ends in a next step (DESIGN_SPEC Rule 7, 2026-12-25). Inside a tracker, so its mock tap counts as a "mock" open. */}
      <PastPaperOpenTracker exam={exam.slug}>
        <section aria-labelledby="papers-next-step" className="mt-10 rounded-card border bg-card p-6">
          <h2 id="papers-next-step" className={SECTION_TITLE}>
            Next step
          </h2>
          {nextStep.mock && first && (
            <>
              <p className="mt-2 text-ui text-muted-foreground">
                Sit the newest paper on the clock: a timer, a score and every answer checked.
              </p>
              <Link
                href={nextStep.mock.href}
                data-paper-open="mock"
                data-paper-slug={first.slug}
                className={cn(
                  buttonVariants({ variant: "brand", size: "wrap" }),
                  "mt-4 min-h-11 w-full justify-between gap-4 rounded-control py-3 sm:w-auto sm:min-w-72"
                )}
              >
                <span className="text-body font-semibold">{nextStep.mock.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
            </>
          )}
          <div className="mt-4 flex flex-col items-start gap-x-6 sm:flex-row sm:flex-wrap">
            {nextStep.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                prefetch={false}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-control text-ui font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {l.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            ))}
          </div>
        </section>
      </PastPaperOpenTracker>
    </GuideShell>
    </QuestionLangDefaultProvider>
  );
}
