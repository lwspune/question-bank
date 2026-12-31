/**
 * POST /api/plus/talk: a V+ student sends their working, typed or as a photo
 * (0403, lib/plus/talk.ts). Multipart: moment (how | teach), questionId for
 * "how", said, photo. Answers { status: "said", turn } or { status: "away" }.
 *
 * Its own route: it reads the notes, which the taps of a lesson (/api/plus) do not carry.
 */
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { PHOTO_MAX_BYTES, checkPhotoUpload } from "@/lib/chat/photo";
import { loadMember, loadOpenLesson } from "@/lib/plus/query";
import { talk } from "@/lib/plus/talk";
import { SAID_MAX } from "@/lib/plus/tutor";
import { checkAndIncrement } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const maxDuration = 60;
/** An hour. Failed calls count here and not in the student's day. */
const LIMIT = 40;
const Fields = z.object({
  moment: z.enum(["how", "teach"]),
  questionId: z.uuid().nullable(),
  said: z.string().trim().max(SAID_MAX).nullable().transform((s) => s || null),
}).refine((f) => (f.moment === "how") === (f.questionId !== null));

const NO_STORE = { "Cache-Control": "no-store" };
const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status, headers: NO_STORE });

export async function POST(request: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) return fail("Please sign in.", 401);
    const admin = createSupabaseAdminClient();
    const now = new Date();
    // Before the upload is read: only a member may send one.
    const member = await loadMember(admin, user.id);
    if (!member) return fail("Not found.", 404);
    const rl = await checkAndIncrement(admin, `v-plus-talk:${user.id}`, { limit: LIMIT, windowMs: 60 * 60 * 1000 });
    if (!rl.ok) return fail("Too many messages. Please try again in a little while.", 429);

    const form = await request.formData().catch(() => null);
    const fields = Fields.safeParse({ moment: form?.get("moment"), questionId: form?.get("questionId") ?? null, said: form?.get("said") ?? null });
    if (!fields.success) return fail("Invalid request.", 400);
    const file = form?.get("photo");
    let photo = null;
    if (file instanceof File) {
      if (file.size > PHOTO_MAX_BYTES) return fail("That photo is too big. Please send one under 2 MB.", 400);
      const bytes = new Uint8Array(await file.arrayBuffer());
      const check = checkPhotoUpload(bytes, file.size);
      if (!check.ok) return fail(check.error, 400);
      photo = { bytes, type: check.type };
    }
    if (!photo && !fields.data.said) return fail("Type your working, or add a photo of it.", 400);

    const lesson = await loadOpenLesson(admin, user.id, now);
    const result = lesson && (await talk(admin, member, lesson, { ...fields.data, photo }, now));
    if (!result) return fail("This lesson has moved on. Please open it again.", 409);
    return NextResponse.json({ ok: true, ...result }, { headers: NO_STORE });
  } catch (err) {
    console.error("v+ talk route error", err);
    return fail("Something went wrong.", 500);
  }
}
