/**
 * POST /api/study-feedback — "How was this?" at the end of a drill, a notes
 * checkpoint, a Learn lesson or a download (migration 0314). Upserts the
 * signed-in student's own row on (user, moment, ref) through their JWT, so a
 * re-tap or a comment updates it. Spec: tests/study-feedback-route.test.ts.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { validateStudyFeedback } from "@/lib/feedback/studyMoments";

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });

  const raw = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw || typeof raw !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const v = validateStudyFeedback({ moment: raw.moment, ref: raw.ref, rating: raw.rating, comment: raw.comment });
  if (!v.ok) return NextResponse.json({ error: v.message }, { status: 400 });

  const db = createSupabaseServerClient();
  const { error } = await db
    .from("study_feedback")
    .upsert({ user_id: user.id, ...v.value }, { onConflict: "user_id,moment,ref" });
  if (error) {
    console.error("study feedback save failed", error.message);
    return NextResponse.json({ error: "Could not save. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
