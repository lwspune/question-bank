/**
 * One page per question: the pilot (QUESTION_PAGES_SPEC.md section 6, owner
 * 2026-12-01). JEE Mains, the MH HSC 12 board papers and SSC CGL 2025, every
 * question with a worked solution (lib/questionPages/pilot).
 *
 * Why: ChatGPT is the main channel and students paste exact questions into
 * it. A page whose heading IS the stem is the closest match a search can find,
 * and no page of ours was about one question until this.
 *
 * Try first (owner, 2026-12-24, growth registry "question-page-try"): the
 * visitor taps an option or Show answer, then sees the verdict and the full
 * solution (QuestionPageAttempt). Everything is still in the server HTML, so
 * search and AI crawlers read the answer as before; only a person has to tap.
 * The page a visitor ARRIVES on from outside always answers, no sign-in: a
 * ChatGPT visitor comes for this one answer. Question pages reached inside the
 * site use the bank's free answers, and Next question (the page's one filled
 * button) keeps them practising. Until 2026-12-24 the answer was open on load.
 *
 * Built on first visit and kept (never prerendered: a build that reads
 * production has taken the database down twice), refreshed weekly. Google is
 * kept out until the pilot looks healthy (GOOGLE_INDEXES_QUESTION_PAGES); Bing
 * and OpenAI's crawlers may index it.
 */
import type { Metadata } from "next";
import { cache, type ReactNode } from "react";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Check, ClipboardCheck, FileText, Lightbulb, MousePointerClick, Repeat2, Signpost, Target, Timer, Users } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import QuietLink from "@/components/QuietLink";
import { Button } from "@/components/ui/button";
import BlockText from "@/components/math/BlockText";
import KatexRenderer from "@/components/math/KatexRenderer";
import ZoomableImage from "@/components/question/ZoomableImage";
import SolutionViews from "@/components/visuals/SolutionViews";
import AskVButton from "@/components/chat/AskVButton";
import QuestionPageAttempt, { type AttemptOption } from "@/components/question/QuestionPageAttempt";
import { stepsEligible } from "@/lib/steps/core";
import ReportQuestionDialog from "@/app/browse/ReportQuestionDialog";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { formatNumericKey } from "@/lib/questions/formatKey";
import { sourceTag } from "@/lib/questions/sourceTag";
import { DIFFICULTY_LABEL, DIFFICULTY_TEXT } from "@/lib/questions/difficultyPill";
import { landingFilterParams, landingHref } from "@/lib/questions/landing";
import { summariseTwins } from "@/lib/crossExam/summary";
import { getExamBySlug } from "@/lib/exam/examContext";
import { examHomeHref } from "@/lib/exam/examHome";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";
import { examRobots } from "@/lib/seo/examRobots";
import { SITE_URL } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { GOOGLE_INDEXES_QUESTION_PAGES } from "@/lib/questionPages/pilot";
import { mathSafePrefix } from "@/lib/questionPages/slug";
import { questionPageDescription, questionPageRobots, questionPageTitle } from "@/lib/questionPages/meta";
import { questionJsonLd } from "@/lib/questionPages/jsonLd";
import { loadQuestionPage, type PageLink, type QuestionPageData } from "@/lib/questionPages/query";
import { paperLine, paperLinks } from "@/lib/questionPages/extras";

/** Kept a week: a question changes rarely, and crawlers come back to one page months apart. */
export const revalidate = 604800;

/** Nothing at build time: each page is built on its first visit. */
export function generateStaticParams(): Params[] {
  return [];
}

type Params = { examSlug: string; subjectSlug: string; chapterSlug: string; questionSlug: string };
type Props = { params: Promise<Params> };

/** One read per request: generateMetadata and the page share it (React cache, keyed on the four strings). */
const loadOnce = cache((examSlug: string, subjectSlug: string, chapterSlug: string, questionSlug: string) =>
  loadQuestionPage({ examSlug, subjectSlug, chapterSlug, questionSlug })
);

async function load(p: Params) {
  const result = await loadOnce(p.examSlug, p.subjectSlug, p.chapterSlug, p.questionSlug);
  if (result.kind === "notfound") notFound();
  if (result.kind === "redirect") permanentRedirect(result.href);
  return result.data;
}

function titleOf(d: QuestionPageData): string {
  return questionPageTitle({
    stem: d.question.text,
    examDisplay: getExamBySlug(d.landing.examSlug)?.displayName ?? d.landing.examName,
    year: d.question.pyqYear,
    sitting: d.sitting,
  });
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const d = await load(await props.params);
  const title = titleOf(d);
  const description = questionPageDescription({ stem: d.question.text, format: d.question.questionFormat });
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: d.canonical },
    openGraph: { title, description, type: "article" },
    robots: questionPageRobots(examRobots(d.landing.examSlug), GOOGLE_INDEXES_QUESTION_PAGES),
  };
}

function JsonLd({ payload }: { payload: unknown }) {
  return (
    <script
      type="application/ld+json"
      // Built from the bank's own PUBLIC question; JSON.stringify inside a script tag, "<" escaped.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}

function breadcrumbLd(d: QuestionPageData, title: string) {
  const items = [
    { name: "Questions", path: "/questions" },
    { name: d.landing.examName, path: examHomeHref(d.landing.examSlug) },
    { name: `${d.landing.subjectName}: ${d.landing.chapterName}`, path: landingHref(d.landing) },
    { name: title, path: d.canonical },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  };
}

/** A linked question's stem as maths, two lines at most: cut before any maths the 400-character read left open. */
function StemPreview({ text }: { text: string }) {
  return (
    <span className="line-clamp-2 font-serif [&_.katex]:max-w-full">
      <KatexRenderer text={mathSafePrefix(text)} />
    </span>
  );
}

function NeighbourLink({ link, dir }: { link: PageLink; dir: "prev" | "next" }) {
  return (
    <Link
      href={link.href}
      className={cn(
        "flex min-w-0 flex-1 items-center gap-2 rounded-lg border bg-card p-3 text-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        dir === "next" && "justify-end text-right"
      )}
    >
      {dir === "prev" && <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />}
      <span className="min-w-0">
        <span className="block text-xs font-medium text-muted-foreground">{dir === "prev" ? "Previous in this paper" : "Next in this paper"}</span>
        <StemPreview text={link.text} />
      </span>
      {dir === "next" && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />}
    </Link>
  );
}

export default async function QuestionPage(props: Props) {
  const d = await load(await props.params);
  const { question: q, landing } = d;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const title = titleOf(d);
  const tag = sourceTag(q);
  const isNumeric = q.questionFormat === "numeric";
  const isSubjective = q.questionFormat === "subjective";
  const twins = d.twins.length ? summariseTwins(d.twins, landing.examName) : null;

  const examDisplay = getExamBySlug(landing.examSlug)?.displayName ?? landing.examName;
  const paper = paperLinks(d.paperHref);
  const practise = landingFilterParams(landing);
  if (q.subtopic) practise.set("subtopicIds", q.subtopic.id);

  const facts: { key: string; icon: typeof Repeat2; body: ReactNode }[] = [];
  if (q.repeat) {
    facts.push({
      key: "repeat",
      icon: Repeat2,
      body: (
        <>
          <strong className="font-semibold text-foreground">{q.repeat.lead}</strong>
          {q.repeat.rest}{" "}
          <QuietLink href={q.repeat.href} className="font-medium text-brand-accent underline-offset-2 hover:underline">
            {q.repeat.linkText}
          </QuietLink>
        </>
      ),
    });
  }
  if (d.pct) facts.push({ key: "pct", icon: Users, body: d.pct });
  if (d.wrongPick) facts.push({ key: "wrong-pick", icon: MousePointerClick, body: d.wrongPick });
  if (d.weight) facts.push({ key: "weight", icon: Target, body: d.weight });
  if (d.subtopicWeight) facts.push({ key: "subtopic-weight", icon: Target, body: d.subtopicWeight });
  if (twins) {
    facts.push({
      key: "twins",
      icon: Repeat2,
      body: (
        <>
          <strong className="font-semibold text-foreground">{twins.label}</strong>
          {twins.detail ? `: ${twins.detail}` : ""}
        </>
      ),
    });
  }

  // The answer area (QuestionPageAttempt): every part is rendered here, on the
  // server, so search reads the same HTML as before; the tap only shows it.
  const attemptOptions: AttemptOption[] = q.options.map((o) => ({
    label: o.label,
    isCorrect: o.isCorrect,
    body: (
      <>
        <KatexRenderer text={o.text} />
        {o.imageUrl && (
          <ZoomableImage src={publicImageUrl(supabaseUrl, o.imageUrl)} alt={`Option ${o.label} image`} className="mt-1 max-h-32 w-auto rounded border bg-background" />
        )}
      </>
    ),
  }));
  const hasSolution = isNumeric || Boolean(q.solution);
  /** The solution box; `withSteps` opens it on Step by step (needs a track), used once answered. */
  const solutionSection = (withSteps: boolean) => (
    <section className="mt-4 rounded-xl border border-brand-accent/20 bg-brand-accent/5 p-3 text-sm sm:p-4" aria-label="Solution">
      <SolutionViews
        visual={q.solutionVisual}
        solution={q.solution}
        steps={withSteps}
        track={withSteps ? { questionId: q.id, surface: "bank" } : undefined}
        header={
          <h2 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wide text-brand-accent">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden />
            {isNumeric ? "Answer and solution" : isSubjective ? "Model answer" : "Solution"}
          </h2>
        }
        lead={
          isNumeric && (
            <p className="mt-1.5 font-sans">
              <span className="text-lg font-semibold tabular-nums">{formatNumericKey(q.numericAnswer ?? null, q.numericAnswerMax ?? null)}</span>
            </p>
          )
        }
        still={
          <>
            {q.solution && (
              /* BlockText, not KatexRenderer: a pipe-table in a solution must render as a table. */
              <div className="mt-1.5 space-y-2 font-serif">
                <BlockText text={q.solution} solution />
              </div>
            )}
            {q.solutionImageUrl && (
              <div className="pt-3">
                <ZoomableImage src={publicImageUrl(supabaseUrl, q.solutionImageUrl)} alt="Solution diagram" className="max-h-64 w-auto rounded border" />
              </div>
            )}
          </>
        }
      />
    </section>
  );
  const solutionBox = hasSolution ? solutionSection(false) : null;
  const stepsBox = hasSolution && stepsEligible(q.exam.name, q.subject.name) ? solutionSection(true) : null;
  const afterAnswer = (
    <>
          {facts.length > 0 && (
            <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
              {facts.map((f) => (
                <li key={f.key} className="flex items-start gap-2">
                  <f.icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
                  <span>{f.body}</span>
                </li>
              ))}
            </ul>
          )}

          {d.traps.length > 0 && (
            <section className="mt-4 rounded-xl border border-amber-300/60 bg-amber-50 p-3 text-sm dark:border-amber-500/40 dark:bg-amber-500/10" aria-label="Common traps">
              <h2 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
                Common traps
              </h2>
              <ul className="mt-2 space-y-2">
                {d.traps.map((t) => (
                  <li key={t.title}>
                    <p className="font-semibold text-foreground">
                      <KatexRenderer text={t.title} />
                    </p>
                    <div className="text-muted-foreground">
                      <KatexRenderer text={t.body} />
                    </div>
                    <Link href={t.href} prefetch={false} className="text-xs font-medium text-brand-accent underline-offset-2 hover:underline">
                      In the notes
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
    </>
  );
  const nextButton = d.nextInChapter
    ? {
        href: d.nextInChapter.href,
        label: d.nextInChapter.sameTopic && q.subtopic ? `Next question: ${q.subtopic.name}` : `Next question: ${landing.chapterName}`,
        to: d.nextInChapter.sameTopic ? ("topic" as const) : ("chapter" as const),
      }
    : null;

  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:p-8">
        <JsonLd
          payload={questionJsonLd({
            url: `${SITE_URL}${d.canonical}`,
            stem: q.text,
            chapter: landing.chapterName,
            format: q.questionFormat,
            options: q.options,
            answerText: isNumeric ? formatNumericKey(q.numericAnswer ?? null, q.numericAnswerMax ?? null) : isSubjective ? q.solution : null,
            solution: q.solution,
          })}
        />
        <JsonLd payload={breadcrumbLd(d, title)} />

        <Breadcrumbs
          items={[
            { href: "/questions", label: "Questions" },
            { href: pyqsExamHref(landing.examSlug), label: landing.examName },
            { href: landingHref(landing), label: landing.chapterName },
          ]}
        />

        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          <span className="rounded-full bg-brand-accent/10 px-2 py-0.5 font-semibold text-brand-accent">{tag.label}</span>
          <span>{landing.subjectName}</span>
          <span aria-hidden>·</span>
          <span className={cn("font-semibold", DIFFICULTY_TEXT[q.difficulty])}>{DIFFICULTY_LABEL[q.difficulty]}</span>
        </p>

        <article className="mt-3 rounded-xl border bg-card p-4 sm:p-6">
          <h1 className="font-serif text-lg font-normal leading-relaxed [&_.katex]:max-w-full overflow-x-auto">
            <BlockText text={q.text} />
          </h1>

          {q.context && (
            <div className="mt-3 font-serif text-sm italic text-muted-foreground">
              <BlockText text={q.context} />
            </div>
          )}

          {q.imageUrl && (
            <div className="mt-3">
              <ZoomableImage src={publicImageUrl(supabaseUrl, q.imageUrl)} alt="Question diagram" className="max-h-72 w-auto rounded border" />
            </div>
          )}

          <QuestionPageAttempt
            questionId={q.id}
            examName={q.exam.name}
            chapterName={landing.chapterName}
            format={isNumeric ? "numeric" : isSubjective ? "subjective" : "mcq"}
            options={attemptOptions}
            hint={q.hint ?? null}
            solution={solutionBox}
            stepsSolution={stepsBox}
            after={afterAnswer}
            next={nextButton}
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
            <AskVButton questionId={q.id} chose={null} />
            <ReportQuestionDialog questionId={q.id} />
          </div>
        </article>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild variant="outline" size="wrap">
            <QuietLink href={`/browse?${practise.toString()}`}>
              Practise more like this
              <ArrowRight className="ml-1.5 h-4 w-4 shrink-0" />
            </QuietLink>
          </Button>
          {d.notes && (
            <Button asChild variant="outline" size="wrap">
              <Link href={d.notes.href}>
                <BookOpen className="mr-1.5 h-4 w-4 shrink-0" />
                {d.notes.label}
              </Link>
            </Button>
          )}
        </div>

        {q.pyqYear !== null && (
          <section className="mt-6 rounded-xl border bg-card p-4" aria-label="The paper">
            <p className="flex items-center gap-2 text-sm font-medium">
              <ClipboardCheck className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
              {paperLine({ questionNumber: q.questionNumber, examDisplay, sitting: d.sitting, year: q.pyqYear })}
            </p>
            {paper && (
              <div className="mt-3 flex flex-wrap gap-2">
                <Button asChild variant="outline" size="wrap">
                  <Link href={paper.read} prefetch={false}>
                    <FileText className="mr-1.5 h-4 w-4 shrink-0" />
                    Read the full paper
                  </Link>
                </Button>
                {paper.mock && (
                  <Button asChild variant="outline" size="wrap">
                    <Link href={paper.mock} prefetch={false}>
                      <Timer className="mr-1.5 h-4 w-4 shrink-0" />
                      Take it as a timed mock
                    </Link>
                  </Button>
                )}
              </div>
            )}
          </section>
        )}

        {(d.prev || d.next) && (
          <nav className="mt-6 flex gap-2" aria-label="This paper">
            {d.prev ? <NeighbourLink link={d.prev} dir="prev" /> : <span className="flex-1" />}
            {d.next ? <NeighbourLink link={d.next} dir="next" /> : <span className="flex-1" />}
          </nav>
        )}

        {d.similar.items.length > 0 && (
          <section className="mt-8">
            <h2 className="text-sm font-medium text-muted-foreground">
              {d.similar.kind === "repeat"
                ? "The same question in other papers"
                : `More from ${q.subtopic?.name ?? landing.chapterName}`}
            </h2>
            <ul className="mt-3 space-y-2">
              {d.similar.items.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="block rounded-lg border bg-card p-3 text-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <StemPreview text={s.text} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-8 text-sm">
          <Link href={landingHref(landing)} className="font-medium text-brand-accent underline-offset-2 hover:underline">
            All {landing.questionCount} {landing.chapterName} questions
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
