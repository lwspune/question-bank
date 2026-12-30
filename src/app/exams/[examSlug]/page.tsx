/**
 * /exams/<slug> — one home page per exam, built from data.
 *
 * Only NDA had a home (/nda, hand-authored with curated previews; it stays,
 * and /exams/nda redirects to it). Every other exam had a guide hub, a notes
 * hub, a mock catalogue and chapter landings, but no page that says "this is
 * JEE Mains on PYQ Vault, here is what we hold" — the page a student or an AI
 * search engine cites for "where can I practise JEE Main PYQs". This route
 * renders that page for every registry exam with public content, from the
 * registry entry, the chapter-landing index and the catalogue count.
 *
 * Cacheable by construction: anon client only, no cookies, no searchParams.
 * The view-model is pure (src/lib/exam/examHome.ts, tests/exam-home.test.ts).
 */
import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPapers } from "@/lib/questionPapers/query";
import { getPublishedMocks } from "@/lib/mocks/query";
import { pastPaperHubLink } from "@/lib/mocks/paperPage";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { getPlanLinks } from "@/lib/homework/query";
import { examHomeworkHref } from "@/lib/homework/links";
import { notFound, redirect } from "next/navigation";
import { ArrowRight, BookOpen, Flame, ClipboardCheck, Compass, Files, FileText, Library, ListChecks, Newspaper, NotebookPen } from "lucide-react";
import { getEvergreenArticle } from "@/lib/blog/articles";
import { syllabusHref } from "@/lib/blog/paths";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import GuideJsonLd from "@/app/guide/_components/GuideJsonLd";
import ExpandableProse from "@/app/guide/_components/ExpandableProse";
import ExamChapterList from "../_components/ExamChapterList";
import { EXAM_REGISTRY, getExamBySlug } from "@/lib/exam/examContext";
import { getCachedExamCatalog } from "@/lib/exam/allExamStats";
import { defaultViewCount } from "@/lib/exam/questionCounts";
import { caExamFor } from "@/lib/currentAffairs/caExams";
import { caText } from "@/lib/currentAffairs/caText";
import { getNotesExamGroup } from "@/lib/notes/notesNav";
import { listChapterLandings } from "@/lib/questions/landing";
import {
  buildExamHome,
  examHomeDescription,
  examHomeHref,
  unlistedQuestions,
  boardLinkLabel,
  type ExamHomeModel,
} from "@/lib/exam/examHome";
import { fitTitle } from "@/lib/seo/title";
import { withArticle } from "@/lib/text/article";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { canonicalFor } from "@/lib/sites/intl";


export const revalidate = 86400;

type Params = { params: Promise<{ examSlug: string }> };

/** Every exam with public content, except NDA (its own hand-built home). */
export function generateStaticParams() {
  return EXAM_REGISTRY.filter((e) => !e.noPublicContent && e.slug !== "nda").map(
    (e) => ({ examSlug: e.slug })
  );
}

async function loadModel(slug: string): Promise<ExamHomeModel | null> {
  const entry = getExamBySlug(slug);
  if (!entry || entry.noPublicContent) return null;
  const [catalog, landings] = await Promise.all([
    getCachedExamCatalog(EXAM_REGISTRY),
    listChapterLandings(),
  ]);
  const item = catalog.exams.find((e) => e.slug === entry.slug);
  const notes = getNotesExamGroup(entry.slug);
  return buildExamHome(entry, landings, {
    examId: item?.examId ?? null,
    // The count the page LABELS (past-year, or practice for a practice-only
    // exam) and the bank button lands on — never the every-kind total, which
    // this page used to call "past-year questions" (UX_REVIEW_TRIAGE.md A1).
    totalPublicQuestions: item ? defaultViewCount(item.counts, item.practiceOnly) : 0,
    pastYearQuestions: item?.practiceOnly ? item.counts.pyq : 0,
    practiceQuestions: item && !item.practiceOnly ? item.counts.practice : 0,
    hasShippedNotes: (notes?.subjects.length ?? 0) > 0,
  });
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const params = await props.params;
  const model = await loadModel(params.examSlug);
  if (!model) return { title: "Exam not found" };
  const title = fitTitle(
    `${model.displayName} ${!model.practiceOnly ? "Previous Year Questions" : model.pastYearQuestions > 0 ? "Previous Year and Practice Questions" : "Practice Questions"}: Papers, Mocks, Notes`
  );
  const description = examHomeDescription(model);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalFor(examHomeHref(model.slug)) },
    openGraph: { title, description, type: "website" },
  };
}

export default async function ExamHomePage(props: Params) {
  const params = await props.params;
  if (params.examSlug === "nda") redirect("/nda");
  const model = await loadModel(params.examSlug);
  if (!model) notFound();

  const path = examHomeHref(model.slug);
  const description = examHomeDescription(model);
  const kind = model.practiceOnly ? "practice questions" : "previous year questions";

  // Whole board past papers (/question-papers). A failed read only drops the
  // link; the rest of the page does not depend on it.
  const papers = await getPublishedPapers().catch((err) => {
    console.error("exam home: past papers unavailable", err);
    return [];
  });
  const exam = getExamBySlug(model.slug);
  const hasPapers = !!exam && papers.some((p) => p.examName === exam.examName);
  // Daily homework (/homework): the plan, or the list when the exam has several.
  const plans = await getPlanLinks().catch((err) => {
    console.error("exam home: homework plans unavailable", err);
    return [];
  });
  const ca = exam ? caExamFor(exam.slug) : null;
  const homeworkHref = exam ? examHomeworkHref(plans, exam.examName, exam.slug) : null;
  // Whole entrance past papers, free to read (/mock/<slug>/paper, 2026-10-15).
  // A failed read only drops the link, like the two above.
  const mocks = await getPublishedMocks(createSupabaseAnonClient()).catch((err) => {
    console.error("exam home: past papers (mocks) unavailable", err);
    return [];
  });
  const pastPapers = exam ? pastPaperHubLink(model.slug, exam.examName, mocks) : null;
  // The exam's pattern and syllabus page (migration 0263), once its article is
  // published. A failed read only drops the link, like the reads above.
  const syllabus = await getEvergreenArticle(model.slug).catch((err) => {
    console.error("exam home: syllabus article unavailable", err);
    return null;
  });

  const quickLinks = [
    syllabus && {
      href: syllabusHref(model.slug),
      label: `${model.displayName} exam pattern, syllabus and marks`,
      Icon: ListChecks,
    },
    hasPapers && {
      href: `/question-papers/${model.slug}`,
      label: "Whole past question papers, with marks and answers",
      Icon: FileText,
    },
    pastPapers && {
      href: pastPapers.href,
      label: pastPapers.label,
      Icon: Files,
    },
    homeworkHref && {
      href: homeworkHref,
      label: "Most asked PYQs: Top 10 by chapter",
      Icon: Flame,
    },
    model.links.mocks && {
      href: model.links.mocks,
      label: `Sit ${withArticle(model.displayName)} paper as a timed mock`,
      Icon: ClipboardCheck,
    },
    model.links.notes && {
      href: model.links.notes,
      label: `${model.displayName} chapter notes`,
      Icon: NotebookPen,
    },
    ca && {
      href: `/current-affairs/${ca.key}`,
      label: caText("en").forExam(ca.name),
      Icon: Newspaper,
    },
    model.links.guide && {
      href: model.links.guide,
      label: `${model.displayName} strategy guides`,
      Icon: BookOpen,
    },
    model.links.board && {
      href: model.links.board,
      label: boardLinkLabel(model.boardKind ?? "textbook"),
      Icon: Library,
    },
  ].filter((l): l is { href: string; label: string; Icon: typeof BookOpen } => Boolean(l));

  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:p-8">
        <GuideJsonLd
          type="CollectionPage"
          path={path}
          headline={`${model.displayName} on PYQ Vault`}
          description={description}
        />

        <Breadcrumbs items={[{ href: "/questions", label: "Questions" }, { label: model.displayName }]} />

        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          {model.examName}
        </h1>
        {/* Three lines and "Read more" on a phone (UI audit wave 2, 2026-12-23);
            the whole text stays in the HTML for search engines either way. */}
        <div className="mt-2">
          <ExpandableProse mobileOnly text={description} className="max-w-3xl text-muted-foreground" />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {/* On a phone every button is full width and starts at the left. */}
          <Button asChild variant="brand" size="wrap" className="max-sm:w-full max-sm:justify-start">
            <Link href={model.links.bank}>
              <Compass className="mr-1.5 h-4 w-4 shrink-0" />
              Filter all {model.totalQuestions.toLocaleString("en-IN")} {kind}
              <ArrowRight className="ml-1.5 h-4 w-4 shrink-0 max-sm:ml-auto" />
            </Link>
          </Button>
          {quickLinks.map(({ href, label, Icon }) => (
            <Button key={href} asChild variant="outline" size="wrap" className="max-sm:min-h-11 max-sm:w-full max-sm:justify-start">
              <Link href={href}>
                <Icon className="mr-1.5 h-4 w-4 shrink-0" />
                {label}
              </Link>
            </Button>
          ))}
        </div>

        {model.subjects.length === 0 ? (
          <p className="mt-10 rounded-md border p-6 text-muted-foreground">
            Chapter pages appear once a chapter holds at least 15 public
            questions. Until then, the whole bank is one click away above.
          </p>
        ) : (
          model.subjects.map((subject) => (
            <section key={subject.name} className="mt-8 sm:mt-10">
              <h2 className="text-xl font-semibold tracking-tight">
                {subject.name}
                <span className="ml-2 text-sm font-normal text-muted-foreground max-sm:mt-0.5 max-sm:ml-0 max-sm:block">
                  {subject.questionCount.toLocaleString("en-IN")} {kind} in{" "}
                  {subject.chapters.length}{" "}
                  {subject.chapters.length === 1 ? "chapter page" : "chapter pages"}
                </span>
              </h2>
              <ExamChapterList
                subjectName={subject.name}
                chapters={subject.chapters.map((c) => ({ href: c.href, name: c.name, questionCount: c.questionCount }))}
              />
            </section>
          ))
        )}
        {model.subjects.length > 0 && unlistedQuestions(model) > 0 && (
          <p className="mt-8 text-sm text-muted-foreground">
            A chapter gets its own page once it holds 15 questions. The other{" "}
            {unlistedQuestions(model).toLocaleString("en-IN")} {kind} are in{" "}
            <Link href={model.links.bank} className="text-brand-accent underline underline-offset-4">
              the full bank
            </Link>
            .
          </p>
        )}
      </main>
      <Footer />
    </>
  );
}
