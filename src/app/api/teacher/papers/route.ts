/**
 * POST /api/teacher/papers — save a new paper on the teacher site (migration
 * 0321, TEACHER_SITE_SPEC.md Phase 2). Body: { title, questionIds? }.
 *
 * Written with the teacher's own session: RLS keeps the row theirs and lets
 * only a teacher account save; the table holds the 200-question and title
 * limits, a trigger the 500-paper cap. Never cached.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isTeacherAccount } from "@/lib/teacher/accounts";
import { createPaper } from "@/lib/teacher/papers";
import { parseNewPaper } from "@/lib/teacher/paperInput";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store, private" } as const;

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Sign in to save a paper." }, { status: 401, headers: NO_STORE });

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400, headers: NO_STORE });
  }
  const parsed = parseNewPaper(raw);
  if (!parsed.ok) return NextResponse.json({ error: parsed.message }, { status: 400, headers: NO_STORE });

  const db = createSupabaseServerClient();
  try {
    if (!(await isTeacherAccount(db, user.id))) {
      return NextResponse.json({ error: "Saving papers is for teacher accounts." }, { status: 403, headers: NO_STORE });
    }
    const paper = await createPaper(db, user.id, parsed.value);
    return NextResponse.json({ ok: true, paper }, { headers: NO_STORE });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error("teacher paper create failed", message);
    const full = /at most 500 papers/.test(message);
    return NextResponse.json(
      { error: full ? "You have 500 saved papers. Delete one to save another." : "Could not save. Please try again." },
      { status: full ? 409 : 500, headers: NO_STORE }
    );
  }
}
