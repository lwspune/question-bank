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
import { logoProblem, MAX_LOGO_BYTES, MAX_NAME_CHARS, saveTeacherProfile } from "@/lib/teacher/profile";
import { checkAndIncrement } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store, private" } as const;
const fail = (error: string, status: number) => NextResponse.json({ error }, { status, headers: NO_STORE });

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return fail("Sign in first.", 401);
  // Before reading the upload: a request over the limit costs no work.
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > MAX_LOGO_BYTES + 64_000) return fail("The logo must be 500 KB or smaller.", 413);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("Invalid request.", 400);
  }
  const nameField = form.get("name");
  const logoField = form.get("logo");
  const removeLogo = form.get("removeLogo") === "1";
  if (nameField !== null && typeof nameField !== "string") return fail("Invalid request.", 400);
  if (typeof nameField === "string" && nameField.trim().length > MAX_NAME_CHARS) {
    return fail(`The name must be ${MAX_NAME_CHARS} characters or fewer.`, 400);
  }
  let logo: Buffer | undefined;
  if (logoField instanceof File && logoField.size > 0) {
    if (logoField.size > MAX_LOGO_BYTES) return fail("The logo must be 500 KB or smaller.", 413);
    logo = Buffer.from(await logoField.arrayBuffer());
    const problem = logoProblem(logo);
    if (problem) return fail(problem, 400);
  }

  try {
    if (!(await isTeacherAccount(createSupabaseServerClient(), user.id))) {
      return fail("Settings are for teacher accounts.", 403);
    }
    const admin = createSupabaseAdminClient();
    const rl = await checkAndIncrement(admin, `teacher-settings:${user.id}`, { limit: 30, windowMs: 3_600_000 });
    if (!rl.ok) return fail("Too many changes. Please try again later.", 429);
    await saveTeacherProfile(admin, user.id, {
      ...(typeof nameField === "string" ? { displayName: nameField } : {}),
      ...(logo ? { logo } : removeLogo ? { removeLogo: true } : {}),
    });
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (e) {
    console.error("teacher settings save failed", e instanceof Error ? e.message : e);
    return fail("Could not save. Please try again.", 500);
  }
}
