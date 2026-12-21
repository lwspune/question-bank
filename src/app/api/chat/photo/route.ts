/**
 * POST /api/chat/photo: a signed-in student's photo of a question (migration
 * 0364, V_SPEC.md step 4, 2026-12-21). Multipart, one field `photo`.
 *
 * Needs V's AI, explanations and the photo switch on. Checks the bytes are a
 * JPEG, PNG or WebP of at most 2 MB, holds each student to PHOTOS_PER_HOUR
 * and the site to V's daily answer cap, keeps the photo in the private
 * v-photos bucket, and has Haiku copy the question out. Returns the photo's
 * id and the message for the chat window to send to /api/chat/typed with it.
 * A photo with no question in it is deleted at once; only its read is kept.
 * lib/chat/photo.ts.
 */
import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSessionUser } from "@/lib/auth";
import { checkAndIncrement } from "@/lib/rate-limit";
import { readChatSettings, countAiAnswersToday } from "@/lib/chat/settingsAdmin";
import { readQuestionPhoto } from "@/lib/chat/anthropic";
import {
  NO_QUESTION_LINE,
  PHOTO_MAX_BYTES,
  PHOTO_READ_SCHEMA,
  PHOTO_READ_SYSTEM,
  PHOTOS_PER_HOUR,
  READ_FAILED_LINE,
  checkPhotoUpload,
  parsePhotoRead,
  photoLimitLine,
  photoMessage,
  photoStoragePath,
  photoStudentNote,
} from "@/lib/chat/photo";
import { insertPhoto, removePhotoFiles, uploadPhotoFile } from "@/lib/chat/photoAdmin";

const HOUR_MS = 60 * 60 * 1000;

export async function POST(request: NextRequest) {
  try {
    const admin = createSupabaseAdminClient();
    const settings = await readChatSettings(admin);
    if (!(settings.aiEnabled && settings.explainEnabled && settings.photoEnabled)) {
      return NextResponse.json({ error: "Photo questions are not on right now. Please type the question." }, { status: 404 });
    }
    // Outside a request scope (route tests) the session read throws: treat as signed out.
    let userId: string | null = null;
    try {
      userId = (await getSessionUser())?.id ?? null;
    } catch {
      userId = null;
    }
    if (!userId) return NextResponse.json({ error: "Sign in to send a photo of a question." }, { status: 401 });

    const form = await request.formData().catch(() => null);
    const file = form?.get("photo");
    if (!(file instanceof File)) return NextResponse.json({ error: "Please choose a photo." }, { status: 400 });
    // Refused on its stated size before it is read into memory.
    if (file.size > PHOTO_MAX_BYTES) return NextResponse.json({ error: "That photo is too big. Please send one under 2 MB." }, { status: 400 });
    const bytes = new Uint8Array(await file.arrayBuffer());
    const check = checkPhotoUpload(bytes, file.size);
    if (!check.ok) return NextResponse.json({ error: check.error }, { status: 400 });

    const rl = await checkAndIncrement(admin, `v-photo:${userId}`, { limit: PHOTOS_PER_HOUR, windowMs: HOUR_MS });
    if (!rl.ok) {
      return NextResponse.json({ error: photoLimitLine(rl.retryAfter) }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });
    }
    // V's daily cap is a cost guard; an unreadable count is treated as reached, as in /api/chat/typed.
    const usedToday = await countAiAnswersToday(admin);
    if (usedToday === null || usedToday >= settings.aiAnswersPerDay) {
      return NextResponse.json({ error: "V cannot read photos for the rest of today. Please type the question." }, { status: 503 });
    }

    const id = randomUUID();
    const path = photoStoragePath(userId, id, check.type);
    await uploadPhotoFile(admin, path, bytes, check.type);
    const result = await readQuestionPhoto({
      base64: Buffer.from(bytes).toString("base64"),
      mediaType: check.type,
      system: PHOTO_READ_SYSTEM,
      schema: PHOTO_READ_SCHEMA,
    });
    if (!result.ok) console.error("V photo read failed:", result.error);
    const read = result.ok ? parsePhotoRead(result.text) : null;
    const found = read !== null && read.questions.length > 0;
    try {
      if (!found) await removePhotoFiles(admin, [path]);
      await insertPhoto(admin, {
        id,
        userId,
        storagePath: found ? path : null,
        read: read ?? { questions: [], note: result.ok ? "The reply was not the expected shape." : "The read failed." },
        tokensIn: result.tokensIn,
        tokensOut: result.tokensOut,
      });
    } catch (err) {
      // A photo with no row would never be purged: take the file away too.
      if (found) await removePhotoFiles(admin, [path]).catch(() => {});
      throw err;
    }
    if (!found || read === null) {
      return NextResponse.json({ error: result.ok && read ? NO_QUESTION_LINE : READ_FAILED_LINE }, { status: 422 });
    }
    return NextResponse.json({ ok: true, photoId: id, message: photoMessage(read), note: photoStudentNote(read) }, { status: 200 });
  } catch (err) {
    console.error("chat/photo route error", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
