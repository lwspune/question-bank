import { notFound } from "next/navigation";
import type { Metadata } from "next";
import KnowMore from "@/components/KnowMore";
import AppHeader from "@/components/AppHeader";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import Footer from "@/components/Footer";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { BOARD_EXAMS, STATE_BOARD_EXAMS, getExamBySlug, isOnBoard } from "@/lib/exam/examContext";
import { listBoardChapters, slugify } from "@/lib/board/query";
import { getPublishedPapers } from "@/lib/questionPapers/query";
import { getPlanLinks } from "@/lib/homework/query";
import { subjectHomework } from "@/lib/homework/links";
import { orderBoardSubjects, papersOnlySubjects, type BoardHubChapterRef } from "@/lib/board/hub";
import BoardHubTabs, { type BoardHubSubject } from "@/app/board/_components/BoardHubTabs";
import BoardExamsButton from "@/app/board/_components/BoardExamsButton";
import { boardSideNav } from "@/lib/board/boardNav";
import BoardContinueCard from "@/app/board/_components/BoardContinueCard";
import { loadStateBoardHub } from "@/lib/board/stateBoardQuery";
import { boardShortName, stateChapterDetail, type StateHubChapter } from "@/lib/board/stateBoard";
import type { BoardHubChapter } from "@/app/board/_components/BoardHubTabs";

type Params = { examSlug: string };

/**
 * Cached like /notes and /questions: nothing here is per-viewer (no session, no
 * cookie), so every class hub is built ahead and refreshed daily. Before
 * 2026-10-04 these rendered on every request, 0.4-1.6 s to first byte.
 */
export const revalidate = 86400;

export function generateStaticParams(): Params[] {
  return [...BOARD_EXAMS, ...STATE_BOARD_EXAMS].map((e) => ({ examSlug: e.slug }));
}

export async function generateMetadata(props: { params: Promise<Params> }): Promise<Metadata> {
  const params = await props.params;
  const exam = getExamBySlug(params.examSlug);
  if (!exam || !isOnBoard(exam)) return { title: "Board" };
  if (exam.stateBoard) {
    const ncert = exam.stateBoard.textbook !== null;
    return {
      title: ncert ? `${exam.displayName} NCERT textbook solutions and past questions` : `${exam.displayName} past questions by chapter`,
      description: ncert
        ? `${exam.displayName} follows the NCERT books: every NCERT chapter with solved examples, exercises and model answers, beside the board's own past questions.`
        : `${exam.displayName} past board questions, chapter by chapter, with answers.`,
      alternates: { canonical: `/board/${params.examSlug}` },
    };
  }
  return {
    title: `${exam.displayName} textbook solutions`,
    description: `${exam.displayName} textbook chapters with solved examples, exercises, and model answers in book order.`,
    alternates: { canonical: `/board/${params.examSlug}` },
  };
}

export default async function BoardExamHub(props: { params: Promise<Params> }) {
  const params = await props.params;
  const exam = getExamBySlug(params.examSlug);
  if (!exam || !isOnBoard(exam)) notFound();
  if (exam.stateBoard) return <StateBoardHub examSlug={params.examSlug} />;

  const client = createSupabaseAnonClient();
  const subjects = orderBoardSubjects(await listBoardChapters(client, exam.examName));
  // Whole past papers per subject (/question-papers). A failed read only loses
  // the links: the chapters are the page.
  const papers = await getPublishedPapers().catch((err) => {
    console.error("board hub: past papers unavailable", err);
    return [];
  });
  // Daily homework plans (/homework). A failed read only loses the cards.
  const plans = await getPlanLinks().catch((err) => {
    console.error("board hub: homework plans unavailable", err);
    return [];
  });
  const paperCount = (subjectName: string) =>
    papers.filter((p) => p.examName === exam.examName && p.subjectName === subjectName).length;
  const hubSubjects: BoardHubSubject[] = subjects.map((s) => ({
    subjectRoute: s.subjectRoute,
    subjectName: s.subjectName,
    ...(paperCount(s.subjectName) > 0 && {
      papers: {
        href: `/question-papers/${params.examSlug}/${slugify(s.subjectName)}`,
        count: paperCount(s.subjectName),
      },
    }),
    ...(subjectHomework(plans, exam.examName, s.subjectName) && {
      homework: subjectHomework(plans, exam.examName, s.subjectName)!,
    }),
    chapters: s.chapters.map((c) => ({
      chapterSlug: c.chapterSlug,
      name: c.name,
      count: c.count,
      href: `/board/${params.examSlug}/${c.subjectRoute}/${c.chapterSlug}`,
    })),
  }));
  // Subjects with past papers but no textbook chapters (HSC English, SSC
  // Marathi First Language): a tab with only the papers link, after the rest.
  hubSubjects.push(
    ...papersOnlySubjects(papers, exam.examName, params.examSlug, subjects.map((s) => s.subjectName)).map((s) => ({
      ...s,
      chapters: [],
    }))
  );
  // chapter id -> where Continue sends a student, for this exam's chapters only.
  const chapterRefs: Record<string, BoardHubChapterRef> = Object.fromEntries(
    subjects.flatMap((s) =>
      s.chapters.map((c) => [
        c.chapterId,
        { href: `/board/${params.examSlug}/${c.subjectRoute}/${c.chapterSlug}`, name: c.name, subjectName: s.subjectName },
      ])
    )
  );

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <Breadcrumbs className="min-w-0 flex-1" items={[{ href: "/board", label: "Board" }, { label: exam.displayName }]} />
          <BoardExamsButton items={boardSideNav(exam.slug, hubSubjects)} />
        </div>

        <header className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{exam.displayName}: Textbook</h1>
          <KnowMore className="mt-1.5">
            <p>
              Read each chapter the way the book teaches it: solved examples, then exercises, then the miscellaneous
              set. Every question has a model answer.
            </p>
          </KnowMore>
        </header>

        {hubSubjects.length === 0 ? (
          <p className="rounded-lg border border-dashed bg-muted/20 px-4 py-8 text-center text-sm text-muted-foreground">
            Chapters are being prepared. Check back soon.
          </p>
        ) : (
          <>
            <BoardContinueCard chapters={chapterRefs} />
            {/* Chapters within a subject are in BOOK order (scripts/board/order.ts;
                re-run `npm run board:order` after an ingest). */}
            <BoardHubTabs examSlug={params.examSlug} subjects={hubSubjects} />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

/**
 * A state board's hub (2026-12-07, lib/board/stateBoard.ts): its chapters under
 * subject tabs. An NCERT board lists every NCERT chapter in book order, each
 * opening this board's own chapter page (the book's questions + this board's
 * past questions), and the board's chapters the book lacks apart. An own-books
 * board lists past questions only.
 */
async function StateBoardHub({ examSlug }: { examSlug: string }) {
  const exam = getExamBySlug(examSlug)!;
  const client = createSupabaseAnonClient();
  const [{ hub, textbook }, papers, plans] = await Promise.all([
    loadStateBoardHub(client, exam),
    getPublishedPapers().catch((err) => {
      console.error("board hub: past papers unavailable", err);
      return [];
    }),
    getPlanLinks().catch((err) => {
      console.error("board hub: homework plans unavailable", err);
      return [];
    }),
  ]);
  const short = boardShortName(exam);
  const href = (c: StateHubChapter) => `/board/${examSlug}/${c.subjectRoute}/${c.chapterSlug}`;
  const toLink = (c: StateHubChapter): BoardHubChapter => ({
    chapterSlug: c.chapterSlug,
    name: c.name,
    count: (c.textbookCount ?? 0) + c.pyqCount,
    href: href(c),
    detail: stateChapterDetail(c, short),
  });
  const paperCount = (subjectName: string) =>
    papers.filter((p) => p.examName === exam.examName && p.subjectName === subjectName).length;
  const hubSubjects: BoardHubSubject[] = hub.map((s) => {
    const main = s.ncert.length > 0 ? s.ncert : s.other;
    const rest = s.ncert.length > 0 ? s.other : [];
    const homework = subjectHomework(plans, exam.examName, s.subjectName);
    return {
      subjectRoute: s.subjectRoute,
      subjectName: s.subjectName,
      ...(paperCount(s.subjectName) > 0 && {
        papers: {
          href: `/question-papers/${examSlug}/${slugify(s.subjectName)}`,
          count: paperCount(s.subjectName),
        },
      }),
      ...(homework && { homework }),
      chapters: main.map(toLink),
      ...(rest.length > 0 && { other: { heading: "Not in the current NCERT book", chapters: rest.map(toLink) } }),
    };
  });
  // Continue: a board question answered from this board's chapters or the
  // borrowed NCERT chapters opens this board's page for that chapter.
  const chapterRefs: Record<string, BoardHubChapterRef> = {};
  for (const s of hub) {
    for (const c of [...s.ncert, ...s.other]) {
      const ref = { href: href(c), name: c.name, subjectName: s.subjectName };
      if (c.stateChapterId) chapterRefs[c.stateChapterId] = ref;
      if (c.textbookChapterId) chapterRefs[c.textbookChapterId] = ref;
    }
  }

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <Breadcrumbs className="min-w-0 flex-1" items={[{ href: "/board", label: "Board" }, { label: exam.displayName }]} />
          <BoardExamsButton items={boardSideNav(exam.slug, hubSubjects)} />
        </div>

        <header className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {exam.displayName}: {textbook ? "Textbook" : "Past questions"}
          </h1>
          <KnowMore className="mt-1.5">
            <p>
              {textbook
                ? `${exam.displayName} uses the NCERT books. Each chapter has the NCERT book's solved examples and exercises with model answers, then the questions ${short} has asked from it.`
                : `${exam.displayName} uses its own textbooks, so this page has the board's past questions, chapter by chapter, with answers.`}
            </p>
          </KnowMore>
        </header>

        {hubSubjects.length === 0 ? (
          <p className="rounded-lg border border-dashed bg-muted/20 px-4 py-8 text-center text-sm text-muted-foreground">
            Chapters are being prepared. Check back soon.
          </p>
        ) : (
          <>
            <BoardContinueCard chapters={chapterRefs} />
            <BoardHubTabs examSlug={examSlug} subjects={hubSubjects} />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
