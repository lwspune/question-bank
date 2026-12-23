/**
 * One page per question: the pilot (QUESTION_PAGES_SPEC.md section 6, owner
 * 2026-12-01). JEE Mains, the MH HSC 12 board papers and SSC CGL 2025, every
 * question with a worked solution (lib/questionPages/pilot).
 *
 * Why: ChatGPT is the main channel and students paste exact questions into
 * it. A page whose heading IS the stem is the closest match a search can find,
 * and no page of ours was about one question until this.
 *
 * The answer and the full solution are shown openly, no sign-in: a ChatGPT
 * visitor comes for this one answer, and a wall in front of it only makes them
 * leave. The next step, "Practise more like this", goes into /browse, where
 * the normal limits apply.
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
        <span className="block text-xs font-medium text-muted-foreground">{dir === "prev" ? "Previous question" : "Next question"}</span>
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

          {/* The hint (migration 0370): no button here, since the answer below is already open
              (this page is read by search and AI crawlers). It sits BEFORE the options, so a
              reader meets the nudge before the marked answer. */}
          {q.hint && (
            <aside className="mt-4 rounded-xl border border-brand-accent/25 bg-brand-accent/5 p-3 text-sm sm:p-4" aria-label="Hint">
              <p className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wide text-brand-accent">
                <Signpost className="h-3.5 w-3.5" aria-hidden />
                Hint
              </p>
              <div className="mt-1.5 font-serif">
                <KatexRenderer text={q.hint} />
              </div>
            </aside>
          )}

          {q.options.length > 0 && (
            <ol className="mt-4 space-y-2 font-serif" aria-label="Options">
              {q.options.map((o) => (
                <li
                  key={o.label}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border-[1.5px] px-3 py-2.5 text-[15px]",
                    o.isCorrect && "border-emerald-400 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-500/10"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-sans text-xs font-bold",
                      o.isCorrect ? "bg-emerald-600 text-white" : "bg-brand-accent/10 text-brand-accent"
                    )}
                  >
                    {o.label}
                  </span>
                  <div className="min-w-0 flex-1 overflow-x-auto [&_.katex]:max-w-full">
                    <KatexRenderer text={o.text} />
                    {o.imageUrl && (
                      <ZoomableImage
                        src={publicImageUrl(supabaseUrl, o.imageUrl)}
                        alt={`Option ${o.label} image`}
                        className="mt-1 max-h-32 w-auto rounded border bg-background"
                      />
                    )}
                  </div>
                  {o.isCorrect && (
                    <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                      Answer
                    </span>
                  )}
                </li>
              ))}
            </ol>
          )}

          {(isNumeric || q.solution) && (
            <section className="mt-4 rounded-xl border border-brand-accent/20 bg-brand-accent/5 p-3 text-sm sm:p-4" aria-label="Solution">
              <SolutionViews
                visual={q.solutionVisual}
                solution={q.solution}
                header={
                  <h2 className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wide text-brand-accent">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden />
                    {isNumeric ? "Answer and solution" : isSubjective ? "Model answer" : "Solution"}
                  </h2>
                }
                lead={
                  isNumeric && (
                    <p className="mt-1.5 font-sans">
                      <span className="text-lg font-semibold tabular-nums">
                        {formatNumericKey(q.numericAnswer ?? null, q.numericAnswerMax ?? null)}
                      </span>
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
          )}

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

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
            <AskVButton questionId={q.id} chose={null} />
            <ReportQuestionDialog questionId={q.id} />
          </div>
        </article>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild variant="brand" size="wrap">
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
