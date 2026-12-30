import StudyContext from "@/components/StudyContext";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { chapterNotesCopy, chapterNotesLink } from "@/lib/notes/chapterNotesLink";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AppHeader from "@/components/AppHeader";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import Footer from "@/components/Footer";
import { createSupabaseAnonClient, createTypedAnonClient } from "@/lib/supabase/server";
import { BOARD_EXAMS, getExamBySlug } from "@/lib/exam/examContext";
import { boardChapterPyqTitle, boardChapterTitle } from "@/lib/seo/pageTitles";
import {
  resolveBoardChapter,
  getBoardChapter,
  getBoardChapterPyqs,
  getSubjectPaperCounts,
  listBoardChapters,
  listSubjectChapters,
  type BoardChapter,
  type BoardPaperCount,
  type BoardPyqSitting,
} from "@/lib/board/query";
import BoardReader, { type BoardTopPyqs } from "@/app/board/BoardReader";
import { loadChapterTopPyqs } from "@/lib/homework/chapterTop";
import { loadRevisionSheet } from "@/lib/board/revision/registry";
import type { RevisionSheet } from "@/lib/board/revision/types";
import BoardExamsButton from "@/app/board/_components/BoardExamsButton";
import { boardSideNav } from "@/lib/board/boardNav";
import { listExamChapters } from "@/lib/questions/landing";
import BoardRevisionSheet from "@/app/board/_components/BoardRevisionSheet";
import PaperCheckCard from "@/app/board/_components/PaperCheckCard";
import ChapterEndNav from "@/app/board/_components/ChapterEndNav";
import { nextBoardChapter } from "@/lib/board/hub";
import { getPublishedPapers } from "@/lib/questionPapers/query";
import { subjectPapersHref } from "@/lib/answerSheets/promo";
import { hotOnly } from "@/lib/seo/prerenderBudget";
import { getTwinsForQuestions, type QuestionTwins } from "@/lib/crossExam/query";
import { ExamTwinChapterLine, ExamTwinsProvider } from "@/components/crossExam/ExamTwins";
import { HOT_BOARD_CHAPTERS } from "@/lib/seo/prerenderHotPaths";
import ChapterFixLine from "@/components/drill/ChapterFixLine";
import { CHAPTER_FIX_FROM } from "@/lib/drill/from";
import { loadBoardPyqMarks, type BoardMarks } from "@/lib/board/pyqMarks";
import { boardShortName, borrowsSubject, stateChapterSeo } from "@/lib/board/stateBoard";
import type { ExamEntry } from "@/lib/exam/examContext";
import { StepsEligibleProvider } from "@/components/steps/StepsEligible";
import { stepsEligible } from "@/lib/steps/core";

type Params = { examSlug: string; subjectRoute: string; chapterSlug: string };

/**
 * Cached like /notes and /questions. The reader reads nothing per-viewer on the
 * server (the reveal meter and its lock live in the browser), so every chapter
 * is built ahead and refreshed daily. Before 2026-10-04 each visit rendered from
 * the database, 0.4-1.6 s to first byte against ~0.2 s for a cached page, and
 * Clarity recorded the waiting taps as dead clicks.
 *
 * A chapter added after a build renders on its first request and is cached from
 * then on (dynamicParams stays true), and joins the list at the next build.
 * On Vercel only chapters people read are built ahead (179 of 390 had 2+ views in
 * 18 days); the rest render on first visit the same way (TECH_DEBT_SPEC.md 2.3).
 */
export const revalidate = 86400;

export async function generateStaticParams(): Promise<Params[]> {
  try {
    const client = createSupabaseAnonClient();
    const out: Params[] = [];
    for (const exam of BOARD_EXAMS) {
      const subjects = await listBoardChapters(client, exam.examName);
      for (const s of subjects) {
        for (const c of s.chapters) {
          out.push({ examSlug: exam.slug, subjectRoute: c.subjectRoute, chapterSlug: c.chapterSlug });
        }
      }
    }
    return hotOnly(out, (p) => `${p.examSlug}/${p.subjectRoute}/${p.chapterSlug}`, HOT_BOARD_CHAPTERS);
    // A Supabase blip during a build must not fail the deploy; the pages then
    // render on first request instead (the /questions landings' guard).
  } catch {
    return [];
  }
}

type Loaded = {
  /** For the "Fix N mistakes in this chapter" line (2026-11-07). */
  chapterId: string;
  /** Whose chapters follow this one: the book's subject, then the state board's own. */
  subjectIds: { book: string | null; pyqs: string | null };
  examName: string;
  displayName: string;
  chapter: BoardChapter;
  pyqSittings: BoardPyqSitting[];
  /** Papers the SUBJECT sat per year — the recurrence strip's divisor. Loaded
   *  here because it is a per-subject fact the chapter's own rows cannot see. */
  paperCounts: BoardPaperCount[];
  /** The chapter's Top 10 PYQs, or null when its subject has no published homework plan. */
  top: BoardTopPyqs | null;
  /** The chapter's quick-revision sheet (2026-11-03), or null. A code file, not a database read. */
  revision: RevisionSheet | null;
  /** Set on a state board's page (lib/board/stateBoard.ts): the book is borrowed, or absent. */
  state?: {
    /** The textbook board this board follows ("cbse-12"), or null for own books. */
    textbookSlug: string | null;
    /** The NCERT chapter is on this page (false: past questions only). */
    hasTextbook: boolean;
    /** "Kerala", for labels. */
    short: string;
  };
};

/**
 * A state board's chapter (2026-12-07): the NCERT chapter of the textbook board
 * it follows, read by name, with THIS board's past questions where the textbook
 * board's page has its own. Exists when either half has questions: an NCERT
 * chapter the board has not asked yet, or a board chapter the book lacks.
 */
async function loadStateChapter(exam: ExamEntry, params: Params): Promise<Loaded | null> {
  const client = createSupabaseAnonClient();
  const textbook = exam.stateBoard?.textbook ? getExamBySlug(exam.stateBoard.textbook) : null;
  const [own, found] = await Promise.all([
    resolveBoardChapter(client, exam.examName, params.subjectRoute, params.chapterSlug),
    textbook ? resolveBoardChapter(client, textbook.examName, params.subjectRoute, params.chapterSlug) : Promise.resolve(null),
  ]);
  // A subject the board teaches from its own book (Karnataka SSLC's Social
  // Science) borrows nothing, even where a chapter name matches NCERT's.
  const subjectName = own?.subjectName ?? found?.subjectName ?? "";
  const book = textbook && borrowsSubject(exam, subjectName) ? textbook : null;
  const borrowed = book ? found : null;
  const names = borrowed ?? own;
  if (!names) return null;

  const [chapter, pyqSittings, paperCounts, top] = await Promise.all([
    borrowed && book
      ? getBoardChapter(client, {
          examId: borrowed.examId,
          chapterId: borrowed.chapterId,
          examName: book.examName,
          subjectName: borrowed.subjectName,
          chapterName: borrowed.chapterName,
        })
      : Promise.resolve(null),
    own ? getBoardChapterPyqs(client, { examId: own.examId, chapterId: own.chapterId }) : Promise.resolve([]),
    own
      ? getSubjectPaperCounts(client, { examId: own.examId, subjectId: own.subjectId, examName: exam.examName })
      : Promise.resolve([]),
    own
      ? loadChapterTopPyqs(client, { examId: own.examId, subjectId: own.subjectId, chapterId: own.chapterId }, "board")
      : Promise.resolve(null),
  ]);
  const pyqCount = pyqSittings.reduce((n, s) => n + s.questions.length, 0);
  if (!chapter && pyqCount === 0) return null;

  return {
    chapterId: own?.chapterId ?? names.chapterId,
    subjectIds: { book: borrowed?.subjectId ?? null, pyqs: own?.subjectId ?? null },
    examName: exam.examName,
    displayName: exam.displayName,
    chapter: chapter ?? {
      examName: exam.examName,
      subjectName: names.subjectName,
      chapterName: names.chapterName,
      total: 0,
      groups: [],
    },
    pyqSittings,
    paperCounts,
    top,
    revision: null,
    state: { textbookSlug: book?.slug ?? null, hasTextbook: chapter !== null, short: boardShortName(exam) },
  };
}

async function load(params: Params): Promise<Loaded | null> {
  const exam = getExamBySlug(params.examSlug);
  if (exam?.stateBoard) return loadStateChapter(exam, params);
  if (!exam?.boardExam) return null;
  const client = createSupabaseAnonClient();
  const resolved = await resolveBoardChapter(client, exam.examName, params.subjectRoute, params.chapterSlug);
  if (!resolved) return null;

  const [chapter, pyqSittings, paperCounts, top, revision] = await Promise.all([
    getBoardChapter(client, {
      examId: resolved.examId,
      chapterId: resolved.chapterId,
      examName: exam.examName,
      subjectName: resolved.subjectName,
      chapterName: resolved.chapterName,
    }),
    getBoardChapterPyqs(client, { examId: resolved.examId, chapterId: resolved.chapterId }),
    getSubjectPaperCounts(client, {
      examId: resolved.examId,
      subjectId: resolved.subjectId,
      examName: exam.examName,
    }),
    // A failed read drops the tab, never the page: the textbook and the board
    // questions are the page, the Top 10 is a view of the second.
    loadChapterTopPyqs(client, { examId: resolved.examId, subjectId: resolved.subjectId, chapterId: resolved.chapterId }, "board"),
    loadRevisionSheet({ examSlug: params.examSlug, subjectRoute: params.subjectRoute, chapterSlug: params.chapterSlug }),
  ]);

  // TEXTBOOK presence still decides whether this page exists — /board is the
  // book reader, and a chapter with PYQs and no textbook rows is one the
  // current book does not have. That is what keeps the 12 old-syllabus MH SSC
  // 10 chapters (Metallurgy, Surds, Carbon Compounds …) off /board without a
  // hand-maintained exclusion list. They stay reachable on /browse.
  if (!chapter) return null;
  return {
    chapterId: resolved.chapterId,
    subjectIds: { book: resolved.subjectId, pyqs: null },
    examName: exam.examName,
    displayName: exam.displayName,
    chapter,
    pyqSittings,
    paperCounts,
    top,
    revision,
  };
}

export async function generateMetadata(props: { params: Promise<Params> }): Promise<Metadata> {
  const params = await props.params;
  const data = await load(params);
  if (!data) return { title: "Board textbook solutions" };
  const { chapter, pyqSittings } = data;
  const title = boardChapterTitle({
    chapterName: chapter.chapterName,
    examDisplay: data.displayName,
    subjectName: chapter.subjectName,
  });
  const pyqCount = pyqSittings.reduce((n, s) => n + s.questions.length, 0);
  if (data.state) {
    const seo = stateChapterSeo({
      examSlug: params.examSlug,
      textbookSlug: data.state.textbookSlug,
      hasTextbook: data.state.hasTextbook,
      pyqCount,
      subjectRoute: params.subjectRoute,
      chapterSlug: params.chapterSlug,
    });
    const asked = `${pyqCount} ${data.displayName} past question${pyqCount === 1 ? "" : "s"} with answers`;
    return {
      title: {
        absolute: (data.state.hasTextbook ? boardChapterTitle : boardChapterPyqTitle)({
          chapterName: chapter.chapterName,
          examDisplay: data.displayName,
          subjectName: chapter.subjectName,
        }),
      },
      description: data.state.hasTextbook
        ? `${chapter.chapterName}: the NCERT textbook's solved examples and exercises with model answers${pyqCount ? `, and ${asked}` : ""}.`
        : `${chapter.chapterName}: ${asked}.`,
      alternates: { canonical: seo.canonical },
      ...(seo.index ? {} : { robots: { index: false, follow: true } }),
    };
  }
  const years = pyqSittings.map((s) => s.year);
  const pyqLine = pyqCount
    ? ` Plus ${pyqCount} solved board past-year questions from ${Math.min(...years)}–${Math.max(...years)}.`
    : "";
  return {
    title: { absolute: title },
    description: `${chapter.chapterName}: every solved example, exercise, and miscellaneous question with model answers, in ${data.displayName} textbook order.${pyqLine}`,
    alternates: { canonical: `/board/${params.examSlug}/${params.subjectRoute}/${params.chapterSlug}` },
  };
}

/**
 * The page's exam twins ("Asked in NDA", migration 0220). Loaded here, not in
 * load(), which generateMetadata also runs. A failed read drops the line, never
 * the page: the book is the page, the line is a note on it.
 */
async function loadTwins(questionIds: string[]): Promise<QuestionTwins> {
  try {
    return await getTwinsForQuestions(createTypedAnonClient(), questionIds);
  } catch (e) {
    console.error("board chapter exam twins:", e instanceof Error ? e.message : e);
    return { links: {}, targets: {} };
  }
}

/**
 * Printed marks of the board questions (a student's request, 2026-11-15).
 * Loaded beside the twins, never in load(). A failed read drops the marks,
 * never the page.
 */
async function loadMarks(questionIds: string[]): Promise<Record<string, BoardMarks>> {
  try {
    return await loadBoardPyqMarks(createTypedAnonClient(), questionIds);
  } catch (e) {
    console.error("board chapter marks:", e instanceof Error ? e.message : e);
    return {};
  }
}

/**
 * The next chapter, in the class page's order: the book's chapters, then on a
 * state board the ones the book does not have. A failed read drops the link,
 * never the page.
 */
async function loadNextChapter(ids: Loaded["subjectIds"], chapterSlug: string) {
  const client = createSupabaseAnonClient();
  try {
    const [book, pyqs] = await Promise.all([
      ids.book ? listSubjectChapters(client, ids.book) : [],
      ids.pyqs ? listSubjectChapters(client, ids.pyqs, { pyqs: true }) : [],
    ]);
    const inBook = new Set(book.map((c) => c.chapterSlug));
    return nextBoardChapter([...book, ...pyqs.filter((c) => !inBook.has(c.chapterSlug))], chapterSlug);
  } catch (e) {
    console.error("board chapter next:", e instanceof Error ? e.message : e);
    return null;
  }
}

export default async function BoardChapterPage(props: { params: Promise<Params> }) {
  const params = await props.params;
  const data = await load(params);
  if (!data) notFound();
  const { chapter } = data;
  const pyqCount = data.pyqSittings.reduce((n, s) => n + s.questions.length, 0);
  // Own notes, or the NCERT textbook board's for a state board that follows it (2026-12-14).
  const chapterNotes = chapterNotesLink(getExamBySlug(params.examSlug), chapter.subjectName, chapter.chapterName);
  const notesCopy = chapterNotes ? chapterNotesCopy(chapterNotes) : null;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  // Every question on the page: the book's, then the board papers'. The Top 10
  // tab shows a subset of the board papers' questions.
  const questionIds = [
    ...chapter.groups.flatMap((g) => g.blocks.flatMap((b) => b.questions.map((q) => q.id))),
    ...data.pyqSittings.flatMap((s) => s.questions.map((q) => q.id)),
  ];
  const pyqIds = [
    ...data.pyqSittings.flatMap((s) => s.questions.map((q) => q.id)),
    ...(data.top?.slots ?? []).flatMap((s) => s.questions.map((q) => q.id)),
  ];
  const [twins, printedMarks, papers, examChapters, next] = await Promise.all([
    loadTwins(questionIds),
    loadMarks(pyqIds),
    // Answer-sheet checking (2026-12-04). A failed read only loses the card.
    getPublishedPapers().catch((err) => {
      console.error("board chapter: past papers unavailable", err);
      return [];
    }),
    // The Exams menu's subjects. A failed read leaves this chapter's own.
    listExamChapters(params.examSlug).catch((err) => {
      console.error("board chapter: menu subjects unavailable", err);
      return [];
    }),
    loadNextChapter(data.subjectIds, params.chapterSlug),
  ]);
  const menuSubjects = [
    ...new Map([
      [params.subjectRoute, chapter.subjectName] as const,
      ...examChapters.map((c) => [c.subjectSlug, c.subjectName] as const),
    ]),
  ].map(([subjectRoute, subjectName]) => ({ subjectRoute, subjectName }));
  const papersHref = subjectPapersHref(papers, params.examSlug, data.examName, chapter.subjectName);

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="mb-4 flex items-center justify-between gap-2">
        <Breadcrumbs
          className="min-w-0 flex-1"
          items={[
            { href: "/board", label: "Board" },
            { href: `/board/${params.examSlug}`, label: data.displayName },
            { label: chapter.chapterName },
          ]}
        />
        <BoardExamsButton items={boardSideNav(params.examSlug, menuSubjects, params.subjectRoute)} />
        </div>

        <header className="mb-8">
          <p className="text-xs font-medium uppercase tracking-wide text-brand-accent">
            {chapter.subjectName} ·{" "}
            {data.state ? (data.state.hasTextbook ? "NCERT textbook" : "Past questions") : "Textbook solutions"}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">{chapter.chapterName}</h1>
          {data.state ? (
            <StateChapterIntro
              displayName={data.displayName}
              subjectName={chapter.subjectName}
              short={data.state.short}
              ncertBoard={data.state.textbookSlug !== null}
              hasTextbook={data.state.hasTextbook}
              textbookTotal={chapter.total}
              pyqCount={pyqCount}
            />
          ) : (
          <p className="mt-1.5 text-sm text-muted-foreground">
            {pyqCount > 0
              ? "Every textbook question in book order, plus the board's past questions."
              : "Every textbook question, in the order the book teaches them."}
            <span className="text-muted-foreground/70"> · {chapter.total} questions</span>
          </p>
          )}
          {chapterNotes && notesCopy && (
            <div className="mt-3">
              <Link
                href={chapterNotes.href}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium text-brand-accent transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <BookOpen className="h-4 w-4" aria-hidden />
                {notesCopy.button}
              </Link>
              {notesCopy.note && <p className="mt-1 text-xs text-muted-foreground">{notesCopy.note}</p>}
            </div>
          )}
        </header>

        <ExamTwinsProvider twins={twins} supabaseUrl={supabaseUrl}>
          <ExamTwinChapterLine questionIds={questionIds} />
          <StudyContext chapterId={data.chapterId} />

          {/* Signed in with mistakes waiting from this chapter (2026-11-07). Browser-only. */}
          <ChapterFixLine chapterId={data.chapterId} from={CHAPTER_FIX_FROM.board} className="mb-4" />

          <StepsEligibleProvider value={stepsEligible(data.examName, chapter.subjectName)}>
          <BoardReader
            groups={chapter.groups}
            pyqSittings={data.pyqSittings}
            paperCounts={data.paperCounts}
            top={data.top}
            revision={data.revision ? { node: <BoardRevisionSheet sheet={data.revision} /> } : null}
            supabaseUrl={supabaseUrl}
            chapterName={chapter.chapterName}
            examName={data.examName}
            printedMarks={printedMarks}
          />
          </StepsEligibleProvider>
        </ExamTwinsProvider>

        <ChapterEndNav
          examSlug={params.examSlug}
          subjectRoute={params.subjectRoute}
          subjectName={chapter.subjectName}
          next={next}
        />
        {papersHref && <PaperCheckCard href={papersHref} />}
      </main>
      <Footer />
    </>
  );
}

/**
 * The line under a state board chapter's title, and the band that says whose
 * book this is, so a student who came from their own board's hub is not left
 * wondering why the textbook half matches CBSE's.
 */
function StateChapterIntro({
  displayName,
  subjectName,
  short,
  ncertBoard,
  hasTextbook,
  textbookTotal,
  pyqCount,
}: {
  displayName: string;
  subjectName: string;
  short: string;
  ncertBoard: boolean;
  hasTextbook: boolean;
  textbookTotal: number;
  pyqCount: number;
}) {
  const asked = `${pyqCount} question${pyqCount === 1 ? "" : "s"} ${short} has asked from this chapter`;
  return (
    <>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {hasTextbook
          ? `${textbookTotal} textbook questions with model answers${pyqCount > 0 ? `, and ${asked}` : ""}.`
          : `The ${asked}, with answers.`}
      </p>
      {ncertBoard && (
        <p className="mt-3 flex items-start gap-2 rounded-lg border border-brand-accent/30 bg-brand-accent/5 px-3 py-2 text-sm text-foreground">
          <span className="mt-px shrink-0 rounded-full bg-brand-accent/10 px-2 py-0.5 text-xs font-semibold text-brand-accent">
            NCERT
          </span>
          <span>
            {hasTextbook
              ? `${displayName} uses the NCERT ${subjectName} book, so this is the book's own chapter.`
              : `This chapter is not in the current NCERT ${subjectName} book, but ${short} still asks it. These are its past questions.`}
          </span>
        </p>
      )}
    </>
  );
}
