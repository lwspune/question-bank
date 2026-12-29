/**
 * GET /api/homework/taxonomy?exam=<id> | ?subject=<id>: the subjects of an exam
 * or the chapters of a subject, for the chapter picker on Set homework. The
 * cached public lists /browse uses.
 */
import { NextResponse, type NextRequest } from "next/server";
import { requireEditor, HttpError } from "@/lib/auth";
import { isUuid } from "@/lib/homework/core";
import { listChapters, listSubjects } from "@/lib/questions/taxonomy";

export async function GET(request: NextRequest) {
  try {
    await requireEditor();
    const exam = request.nextUrl.searchParams.get("exam");
    const subject = request.nextUrl.searchParams.get("subject");
    if (isUuid(exam)) return NextResponse.json({ items: await listSubjects(exam) });
    if (isUuid(subject)) return NextResponse.json({ items: await listChapters(subject) });
    return NextResponse.json({ error: "exam or subject is required" }, { status: 400 });
  } catch (e) {
    if (e instanceof HttpError) return NextResponse.json({ error: e.message }, { status: e.status });
    console.error("homework taxonomy error", e);
    return NextResponse.json({ error: "Could not load the list. Please try again." }, { status: 500 });
  }
}
