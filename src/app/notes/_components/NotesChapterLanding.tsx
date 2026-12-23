import { mergeCountsByName } from "@/lib/notes/alsoExams";
import { loadAlsoExamCountsByName } from "@/lib/notes/alsoExamCounts";
import StudyContext from "@/components/StudyContext";
import type { Metadata } from "next";
import { notesChapterDescription, notesChapterTitle } from "@/lib/notes/titles";
import { chapterStart, mockCta } from "@/lib/notes/keepGoing";
import { getExamByName, getExamBySlug } from "@/lib/exam/examContext";
import { examHomeHref as examHomeHrefFor } from "@/lib/exam/examHome";
import NotesKeepGoing from "./NotesKeepGoing";
import NotesMockCard from "./NotesMockCard";
import NotesTestBar from "./NotesTestBar";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  ListChecks,
  Sigma,
  Sparkles,
} from "lucide-react";
import GuideShell from "@/app/guide/_components/GuideShell";
import GuideHero from "@/app/guide/_components/GuideHero";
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

/** Metadata for a chapter landing — call from the wrapper's metadata export. */
export function buildChapterMetadata(c: NotesChapterRegistration): Metadata {
  return {
    title: { absolute: notesChapterTitle(c) },
    // The SHORT line, not `intro`. The full intro averages 171 words (~1,100
    // chars) against Google's ~155-char truncation, so it shipped cut mid-word
    // on all 84 chapter pages. Led by "Free <subject> notes on <chapter>, with
    // a PDF" (2026-10-15), the words a student searches.
    description: notesChapterDescription(c),
    alternates: { canonical: canonicalFor(routeBase(c)) },
  };
}

type Props = { chapter: NotesChapterRegistration };

export default async function NotesChapterLanding({ chapter }: Props) {
  const base = routeBase(chapter);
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
          subtopicHref: `${base}/${slug}`,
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

  const sideNav = [
    { href: base, label: "Chapter overview" },
    ...meta.subtopicOrder.map((slug) => {
      const n = chapter.notes[slug];
      return { href: `${base}/${slug}`, label: n ? n.title : slug };
    }),
  ];

  // Chapter-wide revision sheet, auto-derived from the same data the
  // per-subtopic summaries use.
  const revisionGroups = meta.subtopicOrder
    .map((slug) => {
      const n = chapter.notes[slug];
      if (!n) return null;
      return {
        subtopicTitle: n.title,
        subtopicHref: `${base}/${slug}`,
        summary: deriveSummary(n),
      };
    })
    .filter((g): g is NonNullable<typeof g> => g !== null);

  return (
    <GuideShell
      guideTitle={`${chapter.examName} ${meta.chapterName} Notes`}
      sideNav={sideNav}
      breadcrumbs={notesBreadcrumbs(chapter)}
    >
      <StudyContext chapterId={chapterTax?.id} />
      <GuideJsonLd
        type="CollectionPage"
        path={base}
        headline={meta.title}
        description={chapterCardBlurb(chapter.chapter)}
      />

      {/* The hero is the ONE surface written for the full intro — it is read by
          someone who has already opened this chapter, and it may say "below"
          about the notes beneath it. Card + metadata take the short blurb.

          Collapsed behind a "Read more" because that full intro is long: a
          median 1,035 chars across the 85 shipped chapters, up to 1,673, which
          is 15-18 phone lines before the reader reaches a single link. CSS
          only — the whole intro stays in the prerendered HTML. */}
      <GuideHero
        eyebrow={`${chapter.subjectDisplay} · Free notes`}
        title={meta.title}
        subtitle={meta.intro}
        collapsibleSubtitle
      />

      {/* The way in, right under the title (UI audit 2026-12-23): at the end of
          the page a phone reached it only after every card and both sheets. */}
      <NotesKeepGoing next={chapterStart(chapter)} prev={null} className="mb-6" />

      {/* Two files. The printable handout: the whole chapter as one A4 PDF for
          teachers to hand out, client-gated on sign-in so this landing stays
          ISR-static. The formula sheet (2026-10-10): the revision sheet below
          as one branded A4 PDF, the pass rule of the paper downloads plus one
          free sheet per account; its box asks the server who is looking. */}
      <div className="mb-6">
        {/* On a phone both files are full-width buttons of one height. */}
        <div className="flex flex-wrap items-center gap-2 max-sm:flex-col max-sm:items-stretch max-sm:[&_a]:flex max-sm:[&_a]:min-h-11 max-sm:[&_a]:w-full max-sm:[&_a]:justify-center max-sm:[&_button]:flex max-sm:[&_button]:min-h-11 max-sm:[&_button]:w-full max-sm:[&_button]:justify-center">
          <NotesHandoutLink
            href={printHandoutHref(chapter.subjectRoute, chapter.chapterSlug)}
            chapterName={meta.chapterName}
            chapter={`${chapter.subjectRoute}/${chapter.chapterSlug}`}
          />
          {hasFormulaSheet(chapter) && (
            <FormulaSheetDownload
              subjectRoute={chapter.subjectRoute}
              chapterSlug={chapter.chapterSlug}
              chapterName={meta.chapterName}
              summary={formulaSheetSummaryLine(revisionGroups.map((g) => g.summary))}
            />
          )}
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">
          The handout has every subtopic, worked example, formula and trap with
          answers shown.
          {hasFormulaSheet(chapter) &&
            " The formula sheet is the chapter’s formulas and traps alone, on one page."}
        </p>
      </div>

      {/* On a phone one sideways row (it was three wrapped lines above the first card). */}
      <div className="scroll-fade-x mb-8 flex items-center gap-2 text-xs max-sm:-mx-1 max-sm:overflow-x-auto max-sm:px-1 max-sm:pb-1 max-sm:pr-8 max-sm:[&>a]:shrink-0 max-sm:[&>a]:py-2 sm:flex-wrap">
        {questionsLanding && (
          <Link
            href={landingHref(questionsLanding)}
            className="group inline-flex items-center gap-1.5 rounded-full border border-input bg-background px-3 py-1 font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:bg-brand/5 hover:text-brand-accent"
          >
            <ListChecks className="h-3.5 w-3.5" aria-hidden />
            <span>
              All {questionsLanding.questionCount.toLocaleString("en-IN")}{" "}
              {questionsLanding.practiceOnly ? "practice" : "past"} questions
            </span>
            <ArrowUpRight
              className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </Link>
        )}
        {guideHref && (
          <Link
            href={guideHref}
            className="group inline-flex items-center gap-1.5 rounded-full border border-input bg-background px-3 py-1 font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:bg-brand/5 hover:text-brand-accent"
          >
            <Compass className="h-3.5 w-3.5" aria-hidden />
            <span>{chapter.subjectDisplay} strategy</span>
            <ArrowUpRight
              className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </Link>
        )}
        <Link
          href={examHomeHref}
          className="group inline-flex items-center gap-1.5 rounded-full border border-input bg-background px-3 py-1 font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:bg-brand/5 hover:text-brand-accent"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden />
          <span>{chapter.examName} home</span>
          <ArrowUpRight
            className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </Link>
        {formulaPage && (
          <Link
            href={formulaChapterHref(formulaPage)}
            className="group inline-flex items-center gap-1.5 rounded-full border border-input bg-background px-3 py-1 font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:bg-brand/5 hover:text-brand-accent"
          >
            <Sigma className="h-3.5 w-3.5" aria-hidden />
            <span>All formulas on one page</span>
            <ArrowUpRight
              className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </Link>
        )}
        {hasFormulaIndex && (
          <Link
            href="/formula"
            className="group inline-flex items-center gap-1.5 rounded-full border border-input bg-background px-3 py-1 font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:bg-brand/5 hover:text-brand-accent"
          >
            <Sigma className="h-3.5 w-3.5" aria-hidden />
            <span>Questions by formula</span>
            <ArrowUpRight
              className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </Link>
        )}
      </div>

      {chapter.tier === "paid" && (
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-brand/30 bg-brand/5 p-4">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
          <p className="text-sm text-foreground">
            <span className="font-semibold">Premium chapter.</span>{" "}
            <span className="text-muted-foreground">
              Each subtopic&apos;s first concepts are free to preview; the full
              worked examples, practice, and checkpoint unlock with access.
            </span>
          </p>
        </div>
      )}

      <section className="mt-2 grid gap-4 sm:mt-4">
        <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          <BookOpen className="h-4 w-4 text-brand-accent" aria-hidden />
          Subtopic notes
        </p>
        <ul className="space-y-3">
          {meta.subtopicOrder.map((slug) => {
            const note = chapter.notes[slug];
            if (!note) {
              return (
                <li
                  key={slug}
                  className="rounded-lg border-2 border-dashed bg-muted/30 p-5 text-muted-foreground"
                >
                  <p className="text-sm font-medium text-foreground">{slug}</p>
                  <p className="mt-1 text-xs">Coming soon.</p>
                </li>
              );
            }
            const subtopicId = chapterTax?.subtopics.get(note.subtopicName);
            const count = subtopicId
              ? countsBySubtopic.get(subtopicId) ?? 0
              : 0;
            return (
              <li key={slug}>
                <Link
                  href={`${base}/${slug}`}
                  className="group flex gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span
                    aria-hidden
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-bold tabular-nums text-brand-accent"
                  >
                    {meta.subtopicOrder.indexOf(slug) + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    {/* The count sits under the title on a phone on every card; a short
                        title used to pull it up beside itself on one card only. */}
                    <div className="flex flex-col gap-y-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-3">
                      <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                        {note.title}
                      </h3>
                      <span className="text-xs tabular-nums text-muted-foreground">
                        <span className="font-semibold text-foreground">{count}</span> {countNoun}
                      </span>
                    </div>
                    <p className="mt-1.5 font-serif text-sm leading-relaxed text-muted-foreground">
                      {note.oneLineDefinition}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1.5 h-4 w-4 shrink-0 text-brand-accent transition-transform group-hover:translate-x-0.5"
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

      {/* The chapter's two study tools, as cards rather than grey rows. The
          revision sheet leads: it is the one a student comes back for. */}
      <div className="mt-10 space-y-4">
        <ChapterRevisionSheet groups={revisionGroups} />
        <ConceptWeightTable
          groups={conceptWeightGroups}
          chapterTotalPyqs={chapterTotalPyqs}
          noun={countNoun}
        />
      </div>

      {/* A real paper to test the chapter on. */}
      {mock && (
        <NotesMockCard
          href={mock.href}
          examDisplay={mock.examDisplay}
          copy={mockCtaCopy(mock)}
          page="chapter"
        />
      )}
      {mock && (
        <NotesTestBar href={mock.href} examDisplay={mock.examDisplay} line={mockCtaCopy(mock).bar} />
      )}
      <BackToQuestionPill />
    </GuideShell>
  );
}
