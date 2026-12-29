/**
 * POST /api/teacher/settings — the teacher's name and logo, printed at the top
 * of every Teacher Plan download (migration 0321, TEACHER_SITE_SPEC.md Phase 2).
 *
 * Form data: `name` (text; empty clears it), `logo` (a PNG or JPEG file, 500 KB
 * at most), `removeLogo` ("1"). The file's real type is read from its first
 * bytes, never from what the browser says. Written with the service role after
 * the session check: teachers have no write policy on these columns. Never cached.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isTeacherAccount } from "@/lib/teacher/accounts";
import { readHeaderForm } from "@/lib/export/headerStore";
import { saveTeacherProfile } from "@/lib/teacher/profile";
import { checkAndIncrement } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store, private" } as const;
const fail = (error: string, status: number) => NextResponse.json({ error }, { status, headers: NO_STORE });

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return fail("Sign in first.", 401);
  const form = await readHeaderForm(request);
  if (!form.ok) return fail(form.error, form.status);

  try {
    if (!(await isTeacherAccount(createSupabaseServerClient(), user.id))) {
      return fail("Settings are for teacher accounts.", 403);
    }
    const admin = createSupabaseAdminClient();
    const rl = await checkAndIncrement(admin, `teacher-settings:${user.id}`, { limit: 30, windowMs: 3_600_000 });
    if (!rl.ok) return fail("Too many changes. Please try again later.", 429);
    await saveTeacherProfile(admin, user.id, form.input);
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (e) {
    console.error("teacher settings save failed", e instanceof Error ? e.message : e);
    return fail("Could not save. Please try again.", 500);
  }
}
