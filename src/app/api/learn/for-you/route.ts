/**
 * GET /api/learn/for-you — /learn's "For you" block (growth registry "learn-for-you",
 * 2026-12-24): the signed-in student's chapters to fix with a lesson, the lesson to continue,
 * reviews due and where to start, for their exams that have Learn courses (lib/learn/forYou).
 * The hub is cached and the same for everyone, so this is how one student's block reaches it.
 * Read through the student's own JWT: their profile row (RLS), and learn_my_misses /
 * learn_my_progress, which answer for auth.uid() only. A guest gets 401 and the page shows the
 * signed-out block from the exam cookie.
 * Reply: { ok: true, data: { exams, fix, next, due, start } } | { ok: false, error }.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getExamBySlug } from "@/lib/exam/examContext";
import { EXAM_COOKIE_NAME } from "@/lib/exam/examNav";
import type { BankMiss } from "@/lib/learn/bankChapters";
import { buildForYou, learnExamsFor } from "@/lib/learn/forYou";
import { groupCoursesByExam } from "@/lib/learn/hub";
import type { ConceptProgress, LearnerState, Outline } from "@/lib/learn/lessonState";
import { getOutline, listCourses } from "@/lib/learn/query";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store, private" } as const;

type ProgressRow = { chapter: string; code: string; state: LearnerState; next_review_at: string | null; updated_at: string | null };

const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status, headers: NO_STORE });

export async function GET(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return fail(401, "Sign in to see lessons picked for you.");

  const db = createSupabaseServerClient();
  try {
    const [profile, courses] = await Promise.all([
      db.from("student_profiles").select("target_exams, focus_exam").eq("user_id", user.id).maybeSingle(),
      listCourses(),
    ]);
    if (profile.error) throw new Error(`profile: ${profile.error.message}`);

    const exams = learnExamsFor({
      targets: (profile.data?.target_exams as string[] | null) ?? [],
      focus: (profile.data?.focus_exam as string | null) ?? null,
      cookie: request.cookies.get(EXAM_COOKIE_NAME)?.value ?? null,
      learnExams: new Set(courses.map((c) => c.exam)),
    });
    if (exams.length === 0) return NextResponse.json({ ok: true, data: { exams, fix: [], next: null, due: 0, start: null } }, { headers: NO_STORE });

    const [outlines, progress, ...misses] = await Promise.all([
      // Subject order within each exam (Maths, Physics, Chemistry, Biology), as the hub lists them.
      Promise.all(groupCoursesByExam(courses.filter((c) => exams.includes(c.exam))).flatMap((g) => g.courses).map((c) => getOutline(c.slug))),
      db.rpc("learn_my_progress", { p_chapters: null }),
      ...exams.map((exam) => db.rpc("learn_my_misses", { p_exam: getExamBySlug(exam)?.examName ?? exam })),
    ]);
    const failed = progress.error ?? misses.find((m) => m.error)?.error;
    if (failed) throw new Error(failed.message);

    const learner = new Map<string, ConceptProgress>(
      ((progress.data ?? []) as ProgressRow[]).map((r) => [`${r.chapter}/${r.code}`, { state: r.state, nextReviewAt: r.next_review_at, updatedAt: r.updated_at }]),
    );
    const forYou = buildForYou({
      exams,
      outlines: outlines.filter((o): o is Outline => o !== null),
      missesByExam: Object.fromEntries(exams.map((exam, i) => [exam, ((misses[i].data ?? []) as BankMiss[])])),
      learner,
      now: Date.now(),
    });
    return NextResponse.json({ ok: true, data: { exams, ...forYou } }, { headers: NO_STORE });
  } catch (e) {
    console.error("learn for-you: read failed", e instanceof Error ? e.message : e);
    return fail(500, "Couldn't load lessons picked for you.");
  }
}
