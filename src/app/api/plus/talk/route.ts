/**
 * POST /api/plus/talk: a V+ student writes to V+ at a step of their lesson,
 * typed or as a photo (0403, 0407, lib/plus/talk.ts). Multipart: at (check |
 * teach | question), ref for a check or a question, step for teach, said, photo. Answers { status: "said", turn } or { status: "away" }.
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
const On = z.discriminatedUnion("at", [
  z.object({ at: z.literal("check"), ref: z.uuid() }),
  z.object({ at: z.literal("question"), ref: z.uuid() }),
  z.object({ at: z.literal("teach"), step: z.string().regex(/^[0-9]$/).transform(Number) }),
]);
const Said = z.string().trim().max(SAID_MAX).nullable().transform((s) => s || null);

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
    const on = On.safeParse({ at: form?.get("at"), ref: form?.get("ref"), step: form?.get("step") });
    const said = Said.safeParse(form?.get("said") ?? null);
    if (!on.success || !said.success) return fail("Invalid request.", 400);
    const file = form?.get("photo");
    let photo = null;
    if (file instanceof File) {
      if (file.size > PHOTO_MAX_BYTES) return fail("That photo is too big. Please send one under 2 MB.", 400);
      const bytes = new Uint8Array(await file.arrayBuffer());
      const check = checkPhotoUpload(bytes, file.size);
      if (!check.ok) return fail(check.error, 400);
      photo = { bytes, type: check.type };
    }
    if (!photo && !said.data) return fail("Type something, or add a photo.", 400);

    const lesson = await loadOpenLesson(admin, user.id, now);
    const result = lesson && (await talk(admin, member, lesson, { on: on.data, said: said.data, photo }, now));
    if (!result) return fail("This lesson has moved on. Please open it again.", 409);
    return NextResponse.json({ ok: true, ...result }, { headers: NO_STORE });
  } catch (err) {
    console.error("v+ talk route error", err);
    return fail("Something went wrong.", 500);
  }
}
