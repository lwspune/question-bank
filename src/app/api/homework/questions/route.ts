/**
 * POST /api/homework/questions: the questions for a homework being made, from
 * the cart ({ ids }), a saved paper ({ paperId }) or a chapter ({ chapterId,
 * count, markedOnly, batchIds }). A chapter pick is random and leaves out what
 * those batches already had. Everything is read through the caller's client.
 */
import { NextResponse, type NextRequest } from "next/server";
import { requireEditor, HttpError } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isUuid, MAX_HOMEWORK_QUESTIONS, pickFromPool } from "@/lib/homework/core";
import {
  chapterQuestionIds,
  loadPickedQuestions,
  paperQuestionIds,
  questionsAlreadySet,
} from "@/lib/homework/service";

const uuids = (v: unknown): string[] => (Array.isArray(v) ? v.filter(isUuid) : []);

export async function POST(request: NextRequest) {
  try {
    await requireEditor();
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const rls = createSupabaseServerClient();
    let ids: string[];
    let short = false;
    if (isUuid(body?.paperId)) {
      ids = await paperQuestionIds(rls, body.paperId);
    } else if (isUuid(body?.chapterId)) {
      const count = Math.min(MAX_HOMEWORK_QUESTIONS, Math.max(1, Math.floor(Number(body.count) || 10)));
      const [pool, used] = await Promise.all([
        chapterQuestionIds(rls, body.chapterId, body.markedOnly !== false),
        questionsAlreadySet(rls, uuids(body.batchIds)),
      ]);
      for (const id of uuids(body.have)) used.add(id);
      ids = pickFromPool(pool, used, count);
      short = ids.length < count;
    } else {
      ids = uuids(body?.ids).slice(0, 200);
    }
    return NextResponse.json({ questions: await loadPickedQuestions(rls, ids), short });
  } catch (e) {
    if (e instanceof HttpError) return NextResponse.json({ error: e.message }, { status: e.status });
    console.error("homework questions error", e);
    return NextResponse.json({ error: "Could not load the questions. Please try again." }, { status: 500 });
  }
}
