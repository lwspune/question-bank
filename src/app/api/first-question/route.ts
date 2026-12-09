import { NextResponse, type NextRequest } from "next/server";
import { getSessionMember, getSessionUser, isSuperadmin } from "@/lib/auth";
import { createSupabaseAnonClient, createSupabaseServerClient } from "@/lib/supabase/server";
import { firstQuestionEligible, parseFirstQuestionRequest, pickFirstMcq } from "@/lib/firstQuestion/rules";
import { logActivityOnce } from "@/lib/activity/service";
import { getExamBySlug } from "@/lib/exam/examContext";
import { getQuestionOfDayId } from "@/lib/daily/service";
import { istDayKey } from "@/lib/email/dueNudge";
import { getTakeableMockBySlug } from "@/lib/mocks/query";
import { mockPaperExport } from "@/lib/mocks/paperExport";
import { getBoardPaperForExport } from "@/lib/questionPapers/query";
import { EMPTY_FILTERS, buildSearchParams, parseFilters } from "@/lib/questions/filters";
import { queryQuestions, queryQuestionsByIds, type QuestionRow } from "@/lib/questions/query";
import { slugifyName } from "@/lib/questions/slugs";
import { slugify } from "@/lib/slug";
import { isTeacherHost } from "@/lib/sites/teacher";

/**
 * POST /api/first-question (experiment "first-question", 2026-12-09): the one
 * question a new account is shown right after its first download, or after the
 * welcome screen's exam step. Pure rules: lib/firstQuestion/rules.
 *
 * The server decides who gets a card (signed in, not staff, within 24 hours of
 * sign-up, in the card half), so the page only asks. 204 means "no card".
 * The question is read with the student's own client, through RLS like any
 * bank card. Each card served is recorded once per question (surface_viewed,
 * surface "first_question", ref = the question): the readout's only way to
 * tell the card's answer from the rest, since the answer itself is recorded as
 * an ordinary bank answer.
 */

const LOOK_AHEAD = 10;

export async function POST(request: NextRequest) {
  const req = parseFirstQuestionRequest(await request.json().catch(() => null));
  if (!req) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  // Never on the teacher site: its downloads are teachers' papers.
  if (isTeacherHost(request.headers.get("host"))) return new NextResponse(null, { status: 204 });
  const user = await getSessionUser();
  if (!user) return new NextResponse(null, { status: 204 });
  const isStaff = (await getSessionMember()) !== null || (await isSuperadmin(user.id));
  if (!firstQuestionEligible({ userId: user.id, createdAt: user.createdAt, isStaff, now: Date.now() })) {
    return new NextResponse(null, { status: 204 });
  }

  const db = createSupabaseServerClient();
  let question: QuestionRow | null = null;
  let nextHref: string | null = null;
  try {
    if (req.place === "welcome") {
      const exam = getExamBySlug(req.exam);
      if (!exam) return new NextResponse(null, { status: 204 });
      const { data: row } = await db.from("exams").select("id").eq("name", exam.examName).maybeSingle();
      const id = row ? await getQuestionOfDayId(exam.slug, row.id as string, istDayKey(new Date())) : null;
      question = id ? pickFirstMcq(await queryQuestionsByIds(db, [id])) : null;
      if (question?.subject && question.chapter) {
        nextHref = `/questions/${exam.slug}/${slugifyName(question.subject.name)}/${slugifyName(question.chapter.name)}`;
      }
    } else if ("mockSlug" in req) {
      const mock = await getTakeableMockBySlug(db, req.mockSlug);
      const paper = mock ? mockPaperExport(mock) : null;
      if (mock && paper?.ok) {
        const ids = paper.questionIds.slice(0, LOOK_AHEAD);
        question = pickFirstMcq(inOrder(ids, await queryQuestionsByIds(db, ids)));
        nextHref = `/mock/${mock.slug}`;
      }
    } else if ("board" in req) {
      const exam = getExamBySlug(req.board.exam);
      const paper = exam?.boardExam ? await getBoardPaperForExport(createSupabaseAnonClient(), exam.examName, req.board.slug) : null;
      if (paper) {
        const ids = paper.items.map((it) => it.questionId).slice(0, LOOK_AHEAD);
        question = pickFirstMcq(inOrder(ids, await queryQuestionsByIds(db, ids)));
        if (paper.subjectName) nextHref = `/question-papers/${req.board.exam}/${slugify(paper.subjectName)}/${paper.groupSlug}`;
      }
    } else if ("questionIds" in req) {
      question = pickFirstMcq(inOrder(req.questionIds, await queryQuestionsByIds(db, req.questionIds)));
    } else {
      // The download's own filters, re-read through /browse's parser (the body is untrusted).
      const filters = parseFilters(buildSearchParams({ ...EMPTY_FILTERS, ...req.filters, page: 1 }));
      const result = await queryQuestions(db, null, { ...filters, format: "mcq", page: 1 }, LOOK_AHEAD);
      question = pickFirstMcq(result.rows);
    }
  } catch (err) {
    console.error("first-question: load failed", err);
    return new NextResponse(null, { status: 204 });
  }
  if (!question) return new NextResponse(null, { status: 204 });

  await logActivityOnce(db, user.id, {
    kind: "surface_viewed",
    refId: question.id,
    refKind: "question",
    metadata: { surface: "first_question", place: req.place },
    dedupeKey: `first_question:${user.id}:${question.id}`,
  });
  return NextResponse.json({ question, nextHref });
}

/** Rows back in the order the paper prints them (a read by ids returns them in any order). */
function inOrder(ids: readonly string[], rows: readonly QuestionRow[]): QuestionRow[] {
  const byId = new Map(rows.map((q) => [q.id, q]));
  return ids.map((id) => byId.get(id)).filter((q): q is QuestionRow => !!q);
}
