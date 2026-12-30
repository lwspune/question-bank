import { mergeCountsByName } from "@/lib/notes/alsoExams";
import { loadAlsoExamCountsByName } from "@/lib/notes/alsoExamCounts";
import StudyContext from "@/components/StudyContext";
import type { Metadata } from "next";
import { notesChapterDescription, notesChapterTitle } from "@/lib/notes/titles";
import { chapterStart, mockCta, nextChapter } from "@/lib/notes/keepGoing";
import { getExamByName, getExamBySlug } from "@/lib/exam/examContext";
import { examHomeHref as examHomeHrefFor } from "@/lib/exam/examHome";
import NotesKeepGoing from "./NotesKeepGoing";
import NotesLangSwitch from "./NotesLangSwitch";
import NotesMockCard from "./NotesMockCard";
import { mockCopyMr, notesText } from "@/lib/notes/notesText";
import type { NotesLang } from "@/lib/notes/translation";
import { notesAltLangOf, notesHreflang, notesLangPath } from "@/lib/notes/translationIndex";
import NotesTestBar from "./NotesTestBar";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { notesReadingSideNav } from "@/lib/notes/notesNav";
import GuideShell from "@/app/guide/_components/GuideShell";
import ExpandableProse from "@/app/guide/_components/ExpandableProse";
import GuideJsonLd from "@/app/guide/_components/GuideJsonLd";
import { hasSubjectGuide } from "@/lib/guide/guideCatalog";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { getNotesTaxonomy } from "@/lib/notes/taxonomyCache";
import { deriveSummary } from "@/lib/notes/deriveSummary";
import { buildConceptWeightTable } from "@/lib/notes/conceptWeight";
import { loadSubtopicPyqCounts } from "@/lib/notes/subtopicCounts";
import { notesCountKind, notesCountNoun } from "@/lib/notes/countKind";
import { chapterCardBlurb } from "@/lib/notes/cardBlurb";
import type { NotesChapterRegistration } from "@/lib/notes/chapters";
import { FORMULA_CHAPTERS } from "@/lib/formula";
import { formulaChapterHref, formulaPageForNotesChapter } from "@/lib/formula/chapterPages";
import ChapterRevisionSheet from "./ChapterRevisionSheet";
import { notesBreadcrumbs } from "@/lib/notes/breadcrumbs";
import NotesHandoutLink from "./NotesHandoutLink";
import FormulaSheetDownload from "./FormulaSheetDownload";
import { formulaSheetSummaryLine } from "@/lib/notes/formulaSheetSummary";
import { hasFormulaSheet } from "@/lib/export/pdf/formulaSheetHtml";
import { printHandoutHref } from "@/lib/notes/printDoc";
import ConceptWeightTable from "./ConceptWeightTable";
import { listChapterLandings, landingHref } from "@/lib/questions/landing";
import { findChapterLanding } from "@/lib/questions/findLanding";
import { mockCtaCopy, withChapterTest } from "@/lib/mocks/chapterTests";
import { listChapterTests } from "@/lib/mocks/chapterTestsQuery";
import { canonicalFor } from "@/lib/sites/intl";
import BackToQuestionPill from "./BackToQuestionPill";
import { loadChapterTopPyqs } from "@/lib/homework/chapterTop";
import { TOP_PYQS_SUBJECTS } from "@/lib/notes/topPyqsSubjects";
import dynamic from "next/dynamic";
// Loaded only where it renders (TOP_PYQS_SUBJECTS): a static import of this client
// component put 86 kB on every chapter page (325 -> 411 kB, 2026-11-04 deploy). SSR stays on,
// so the HTML is unchanged. tests/notes-landing-top-pyqs-lazy.test.ts.
const NotesTopPyqs = dynamic(() => import("./NotesTopPyqs"));


/**
 * Chapter-agnostic renderer for a /notes chapter landing page. Each chapter's
 * `page.tsx` is a thin wrapper that delegates here with its registration.
 */

const routeBase = (c: NotesChapterRegistration) =>
  `/notes/${c.subjectRoute}/${c.chapterSlug}`;

/** A quick link under the downloads: blue text, a 44 px row (Rules 3, 10). */
const QUICK_LINK =
  "inline-flex min-h-11 items-center gap-1 text-ui font-semibold text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** hreflang for a chapter written in two languages; nothing for the rest, whose metadata is unchanged. */
export function notesAlternates(c: NotesChapterRegistration, path: string, lang: NotesLang): Metadata["alternates"] {
  const alt = notesAltLangOf(c.subjectRoute, c.chapterSlug);
  return {
    canonical: canonicalFor(notesLangPath(path, lang)),
    ...(alt ? { languages: notesHreflang(path, alt) } : {}),
  };
}

/** Metadata for a chapter landing — call from the wrapper's metadata export. */
export function buildChapterMetadata(c: NotesChapterRegistration, lang: NotesLang = "en"): Metadata {
  return {
    title: { absolute: notesChapterTitle(c) },
    // The SHORT line, not `intro`. The full intro averages 171 words (~1,100
    // chars) against Google's ~155-char truncation, so it shipped cut mid-word
    // on all 84 chapter pages. Led by "Free <subject> notes on <chapter>, with
    // a PDF" (2026-10-15), the words a student searches.
    description: notesChapterDescription(c),
    alternates: notesAlternates(c, routeBase(c), lang),
  };
}

type Props = {
  chapter: NotesChapterRegistration;
  /** The language the chapter was loaded in (translation.ts). */
  lang?: NotesLang;
};

export default async function NotesChapterLanding({ chapter, lang = "en" }: Props) {
  const t = notesText(lang);
  const base = routeBase(chapter);
  const path = notesLangPath(base, lang);
  const topicHref = (slug: string) => notesLangPath(`${base}/${slug}`, lang);
  const altLang = notesAltLangOf(chapter.subjectRoute, chapter.chapterSlug);
  // Only a subject with a strategy guide links one (JEE Chemistry has none yet).
  const guideHref = hasSubjectGuide(chapter.subjectRoute) ? `/guide/${chapter.subjectRoute}` : null;
  const paperCta = mockCta(chapter.examName);
  // Chapters whose solutions have been classified by identity get a link to the
  // formula index. Derived from the registry, so a chapter picks this up the
  // day its tags land — nothing to remember here.
  const hasFormulaIndex = FORMULA_CHAPTERS.some(
    (c) => c.chapterSlug === chapter.chapterSlug
  );
  // The chapter's formula page (2026-10-10), when it clears the thin-page floor.
  const formulaPage = formulaPageForNotesChapter(chapter.subjectRoute, chapter.chapterSlug);
  // Was `/${examName.toLowerCase()}`, which only ever resolved for NDA —
  // "/mht-cet" and "/jee mains" were dead links on every other exam's notes.
  const examHomeHref = examHomeHrefFor(getExamByName(chapter.examName)?.slug ?? "nda");
  const meta = chapter.chapter;
  // What the page calls them; meta.chapterName and chapter.subjectName stay the bank's own names.
  const chapterLabel = meta.displayName ?? meta.chapterName;
  const subjectLabel = meta.displaySubject ?? chapter.subjectDisplay;

  // The chapter's public /questions page. Notes are the most-cited pages we
  // have, and they linked to the question bank only through /browse, which
  // robots.ts disallows. A failed lookup renders no link, never a guessed one.
  const questionsLanding = findChapterLanding(
    await listChapterLandings().catch(() => []),
    {
      examName: chapter.examName,
      subjectName: chapter.subjectName,
      chapterName: meta.chapterName,
    }
  );

  const supabase = createSupabaseAnonClient();
  const taxonomy = await getNotesTaxonomy(
    supabase,
    chapter.examName,
    chapter.subjectName
  );
  const chapterTax = taxonomy.chapters.get(meta.chapterName);
  // The chapter's own test when it has one, else the exam's past papers.
  const mock = withChapterTest(
    paperCta,
    chapterTax ? (await listChapterTests()).get(chapterTax.id) : undefined,
    meta.chapterName
  );

  // The chapter's Top 10 PYQs. A failed read drops the section, never the page.
  const top =
    chapterTax && TOP_PYQS_SUBJECTS.has(chapter.subjectRoute)
      ? await loadChapterTopPyqs(
          supabase,
          { examId: taxonomy.examId, subjectId: taxonomy.subjectId, chapterId: chapterTax.id },
          "notes"
        )
      : null;

  const subtopicIds = meta.subtopicOrder
    .map((slug) => chapter.notes[slug]?.subtopicName)
    .map((name) => (name && chapterTax ? chapterTax.subtopics.get(name) : null))
    .filter((id): id is string => Boolean(id));

  // Per-subtopic PYQ counts, aggregated in Postgres. This used to fetch ONE ROW
  // PER QUESTION in the chapter and tally them here — 9,858 bytes / 170 rows on
  // NDA Maths "Matrices & Determinants" to render five integers, re-run for all
  // 83 chapter landings on every build. It also carried the PostgREST 1000-row
  // cap: past 1000 PYQs in a chapter the counts would silently under-report.
  const countKind = notesCountKind(chapter.examName);
  const countNoun = notesCountNoun(countKind);
  const ownCounts =
    chapterTax && subtopicIds.length > 0
      ? await loadSubtopicPyqCounts(supabase, {
          chapterId: chapterTax.id,
          examId: taxonomy.examId,
          subjectId: taxonomy.subjectId,
          subtopicIds,
          kind: countKind,
        })
      : new Map<string, number>();
  // A chapter serving more exams (lib/notes/alsoExams.ts) counts their questions too: the concept
  // tags below span every exam, so a one-exam total would push the weight shares past 100%.
  const countsBySubtopic =
    chapterTax && chapter.alsoExams?.length
      ? mergeCountsByName(
          ownCounts,
          chapterTax.subtopics,
          await loadAlsoExamCountsByName(supabase, {
            alsoExams: chapter.alsoExams,
            subjectName: chapter.subjectName,
            chapterName: meta.chapterName,
            kind: countKind,
          })
        )
      : ownCounts;

  // Per-concept PYQ counts for the weightage table. Tags are keyed by
  // subtopic_slug (globally unique) — RLS scopes anon to tags on PUBLIC
  // questions only, matching the questions-table counts above.
  const countsByConcept = new Map<string, number>();
  if (meta.subtopicOrder.length > 0) {
    const { data } = await supabase
      .from("question_concept_tags")
      .select("subtopic_slug, concept_slug")
      .in("subtopic_slug", meta.subtopicOrder as string[]);
    for (const row of data ?? []) {
      const r = row as { subtopic_slug: string; concept_slug: string };
      const k = `${r.subtopic_slug}::${r.concept_slug}`;
      countsByConcept.set(k, (countsByConcept.get(k) ?? 0) + 1);
    }
  }
  const chapterTotalPyqs = Array.from(countsBySubtopic.values()).reduce(
    (a, n) => a + n,
    0
  );
  const conceptWeightGroups = buildConceptWeightTable(
    meta.subtopicOrder
      .map((slug) => {
        const n = chapter.notes[slug];
        if (!n) return null;
        return {
          subtopicTitle: n.title,
          subtopicHref: topicHref(slug),
          concepts: n.concepts.map((c) => ({
            slug: c.slug,
            name: c.name,
            count: countsByConcept.get(`${slug}::${c.slug}`) ?? 0,
          })),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null),
    chapterTotalPyqs
  );

  const sideNav = notesReadingSideNav(chapter.examName, t.thisChapter, [
    { href: path, label: t.chapterOverview },
    ...meta.subtopicOrder.map((slug) => {
      const n = chapter.notes[slug];
      return { href: topicHref(slug), label: n ? n.title : slug };
    }),
  ]);

  // Chapter-wide revision sheet, auto-derived from the same data the
  // per-subtopic summaries use.
  const revisionGroups = meta.subtopicOrder
    .map((slug) => {
      const n = chapter.notes[slug];
      if (!n) return null;
      return {
        subtopicTitle: n.title,
        subtopicHref: topicHref(slug),
        summary: deriveSummary(n),
      };
    })
    .filter((g): g is NonNullable<typeof g> => g !== null);

  // The page's facts line: topics, questions, and how many are from past papers.
  const topicCount = meta.subtopicOrder.length;
  const facts: string[] = [t.topics(topicCount)];
  if (chapterTotalPyqs > 0) facts.push(t.count(chapterTotalPyqs.toLocaleString("en-IN"), t.noun(countNoun)));
  if (
    questionsLanding &&
    !questionsLanding.practiceOnly &&
    countNoun === "questions" &&
    questionsLanding.questionCount > 0 &&
    questionsLanding.questionCount < chapterTotalPyqs
  ) {
    facts.push(t.fromPastPapers(questionsLanding.questionCount.toLocaleString("en-IN")));
  }

  // The two folds render only with content; the card around them follows.
  const hasRevision = revisionGroups.some(
    (g) => g.summary.formulas.length + g.summary.traps.length + g.summary.references.length > 0
  );
  const hasWeights = conceptWeightGroups.some((g) => g.concepts.length > 0);

  const mockCopy = mock ? (lang === "en" ? mockCtaCopy(mock) : mockCopyMr(mock, chapterLabel)) : null;
  // The card above the button names the chapter, so the button says only what it does
  // (as on the /questions chapter page).
  const testLabel = mock && mockCopy ? (mock.kind === "chapter" ? t.chapterTest : mockCopy.button) : "";
  const next = nextChapter(chapter, undefined, lang);
  const nextLink = next ? (
    <Link
      href={next.href}
      className="mt-2 flex min-h-11 items-center gap-1.5 text-ui font-semibold text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span>
        {next.kicker}: {next.label}
      </span>
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
    </Link>
  ) : null;

  return (
    <GuideShell
      guideTitle={lang === "en" ? `${chapter.examName} ${meta.chapterName} Notes` : chapterLabel}
      sideNav={sideNav}
      sideNavLabel={t.topicsButton}
      landingHref={path}
      breadcrumbs={notesBreadcrumbs(chapter, undefined, lang)}
      wide
    >
      <StudyContext chapterId={chapterTax?.id} />
      <GuideJsonLd
        type="CollectionPage"
        path={path}
        headline={meta.title}
        description={chapterCardBlurb(chapter.chapter)}
        inLanguage={lang === "en" ? undefined : `${lang}-IN`}
      />

      {/* Redesigned 2026-12-24 (DESIGN_SPEC.md, owner OK on the mockup): no hero
          box, ONE filled button (the way into topic 1), downloads and links as
          quiet controls, the topics as rows of one card, a Next step card at
          the bottom. From `xl` the downloads, links and test sit in a right
          column. One copy of everything in the HTML at every width (Rule 13). */}
      <div
        {...(lang === "en" ? {} : { lang, "data-notes-lang": lang })}
        className="xl:grid xl:grid-cols-[minmax(0,1fr)_18rem] xl:gap-x-8"
      >
        <header className="min-w-0 xl:col-start-1">
          <p className="text-caption font-semibold uppercase tracking-wide text-muted-foreground">
            {subjectLabel} · {t.freeNotes}
          </p>
          <h1 className="mt-1 text-title font-bold tracking-tight md:text-title-lg">{meta.title}</h1>
          {facts.length > 0 && <p className="mt-1.5 text-ui text-muted-foreground">{facts.join(" · ")}</p>}
          {altLang && <NotesLangSwitch path={base} lang={lang} alt={altLang} className="mt-3" />}
          {/* The full intro is in the HTML; CSS clamps it (tests/notes-hero-collapsible.test.ts).
              It is read by someone who has opened this chapter, so it may say
              "below"; card + metadata take the short blurb. */}
          <ExpandableProse
            text={meta.intro}
            className="mt-3 max-w-2xl text-body leading-relaxed text-muted-foreground"
            moreLabel={t.readMore}
            lessLabel={t.readLess}
          />
          {/* The page's one filled button (Rule 1). */}
          <NotesKeepGoing next={chapterStart(chapter, lang)} prev={null} className="mt-3" variant="primary" lang={lang} />
        </header>

        <aside
          aria-label={t.moreForChapter}
          className="mt-5 xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:mt-0 xl:self-start xl:rounded-card xl:border xl:bg-card xl:p-5"
        >
          <p className="hidden text-body font-semibold xl:block">{t.moreForChapter}</p>
          {/* Two files. The printable handout (client-gated on sign-in, so this
              page stays ISR-static) and the formula sheet (one free sheet per
              account, then the pass; its box asks the server who is looking).
              Both ask for sign-in only after the tap (Rule 11). */}
          <div className="flex gap-2 sm:max-w-md xl:mt-3 xl:max-w-none xl:flex-col">
            <div className="min-w-0 flex-1">
              <NotesHandoutLink
                href={printHandoutHref(chapter.subjectRoute, chapter.chapterSlug)}
                chapterName={meta.chapterName}
                chapter={`${chapter.subjectRoute}/${chapter.chapterSlug}`}
                lang={lang}
              />
            </div>
            {hasFormulaSheet(chapter) && (
              <div className="min-w-0 flex-1">
                <FormulaSheetDownload
                  subjectRoute={chapter.subjectRoute}
                  chapterSlug={chapter.chapterSlug}
                  chapterName={meta.chapterName}
                  summary={formulaSheetSummaryLine(revisionGroups.map((g) => g.summary))}
                  buttonVariant="outline"
                  buttonLabel={t.formulaSheet}
                  buttonClassName="h-11 w-full gap-2"
                />
              </div>
            )}
          </div>
          <p className="mt-2 text-caption leading-relaxed text-muted-foreground">
            {t.pdfLine}
            {hasFormulaSheet(chapter) && t.sheetLine}
          </p>

          {/* Plain links that wrap (Rule 8): the sideways chip row hid the
              second and later links off the screen on a phone. */}
          <ul className="mt-1 flex flex-wrap gap-x-5 xl:mt-3 xl:flex-col xl:border-t xl:pt-1">
            {questionsLanding && (
              <li>
                <Link href={landingHref(questionsLanding)} className={QUICK_LINK}>
                  {t.allQuestions(questionsLanding.questionCount.toLocaleString("en-IN"), questionsLanding.practiceOnly)}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                </Link>
              </li>
            )}
            {guideHref && (
              <li>
                <Link href={guideHref} className={QUICK_LINK}>
                  {chapter.subjectDisplay} strategy
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                </Link>
              </li>
            )}
            <li>
              <Link href={examHomeHref} className={QUICK_LINK}>
                {t.examHome(chapter.examName)}
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
              </Link>
            </li>
            {formulaPage && (
              <li>
                <Link href={formulaChapterHref(formulaPage)} className={QUICK_LINK}>
                  All formulas on one page
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                </Link>
              </li>
            )}
            {hasFormulaIndex && (
              <li>
                <Link href="/formula" className={QUICK_LINK}>
                  Questions by formula
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                </Link>
              </li>
            )}
          </ul>

          {/* Wide screens only: the test beside the notes, outlined, since the
              start button is the filled one on this screen (Rule 1). The
              filled one is the Next step card at the bottom. */}
          {mock && mockCopy && (
            <div className="mt-3 hidden border-t pt-4 xl:block">
              <Link
                href={mock.href}
                prefetch={false}
                className={cn(buttonVariants({ variant: "outline" }), "h-11 w-full")}
              >
                {testLabel}
              </Link>
              {mock.kind === "chapter" && (
                <p className="mt-2 text-caption text-muted-foreground">
                  {t.testFacts(mock.questions, mock.minutes)}
                </p>
              )}
            </div>
          )}
        </aside>

        <div className="min-w-0 xl:col-start-1">
          {chapter.tier === "paid" && (
            <div className="mt-6 flex items-start gap-3 rounded-card border bg-card p-4">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              <p className="text-ui text-foreground">
                <span className="font-semibold">Premium chapter.</span>{" "}
                <span className="text-muted-foreground">
                  Each subtopic&apos;s first concepts are free to preview; the full
                  worked examples, practice, and checkpoint unlock with access.
                </span>
              </p>
            </div>
          )}

          <section className="mt-8">
            <p className="text-section font-semibold tracking-tight">{t.subtopicNotes}</p>
            {/* One card, a row per topic (Rule 5). The description is clamped
                on a phone only, and always in the HTML. */}
            <ul className="mt-3 divide-y overflow-hidden rounded-card border bg-card">
              {meta.subtopicOrder.map((slug, i) => {
                const note = chapter.notes[slug];
                if (!note) {
                  return (
                    <li key={slug} className="px-4 py-3.5 text-muted-foreground sm:px-5">
                      <p className="text-ui font-medium text-foreground">{slug}</p>
                      <p className="mt-1 text-caption">Coming soon.</p>
                    </li>
                  );
                }
                const subtopicId = chapterTax?.subtopics.get(note.subtopicName);
                const count = subtopicId ? countsBySubtopic.get(subtopicId) ?? 0 : 0;
                return (
                  <li key={slug}>
                    <Link
                      href={topicHref(slug)}
                      className="group flex gap-3 px-4 py-3.5 transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:gap-4 sm:px-5 sm:py-4"
                    >
                      <span
                        aria-hidden
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-caption font-semibold tabular-nums text-foreground"
                      >
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        {/* The count sits under the title on a phone, beside it from sm up. */}
                        <div className="flex flex-col gap-y-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-3">
                          <h3 className="text-body font-semibold tracking-tight">
                            {note.title}
                          </h3>
                          <span className="shrink-0 text-caption tabular-nums text-muted-foreground">
                            <span className="font-semibold text-foreground">{count}</span> {t.noun(countNoun)}
                          </span>
                        </div>
                        <p className="mt-1 font-serif text-ui leading-relaxed text-muted-foreground line-clamp-2 sm:line-clamp-none">
                          {note.oneLineDefinition}
                        </p>
                      </div>
                      <ChevronRight
                        className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          {top && (
            <NotesTopPyqs
              top={top}
              examName={chapter.examName}
              chapterName={meta.chapterName}
              supabaseUrl={process.env.NEXT_PUBLIC_SUPABASE_URL!}
            />
          )}

          {/* The chapter's two study tools, two folds of one card. The revision
              sheet leads: it is the one a student comes back for. */}
          {(hasRevision || hasWeights) && (
            <section className="mt-8">
              <p className="text-section font-semibold tracking-tight">{t.revise}</p>
              <div className="mt-3 divide-y overflow-hidden rounded-card border bg-card">
                <ChapterRevisionSheet groups={revisionGroups} lang={lang} />
                <ConceptWeightTable
                  groups={conceptWeightGroups}
                  chapterTotalPyqs={chapterTotalPyqs}
                  noun={countNoun}
                  lang={lang}
                />
              </div>
            </section>
          )}

          {/* The Next step: a real paper to test the chapter on, then the next chapter. */}
          {mock && mockCopy ? (
            <NotesMockCard
              href={mock.href}
              examDisplay={mock.examDisplay}
              copy={{ ...mockCopy, button: testLabel }}
              page="chapter"
              variant="next"
              after={nextLink}
              lang={lang}
            />
          ) : (
            nextLink && <div className="mt-8">{nextLink}</div>
          )}
        </div>
      </div>

      {mock && mockCopy && (
        <NotesTestBar href={mock.href} examDisplay={mock.examDisplay} line={mockCopy.bar} lang={lang} />
      )}
      <BackToQuestionPill />
    </GuideShell>
  );
}
