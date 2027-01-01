/**
 * POST /api/admin/learn-videos: the buttons of /dashboard/learn-videos (migration 0409). Superadmin only.
 *   { action: "start", lessonId, captions }                    -> signed addresses to upload to
 *   { action: "finish", lessonId, version, captions, seconds } -> checks the files, makes it live
 *   { action: "remove", lessonId }                             -> the lesson's slides return
 * Reply: { ok: true, data } | { ok: false, error }.
 */
import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { HttpError, requireSuperadmin } from "@/lib/auth";
import { finishVideoUpload, removeVideo, startVideoUpload, VideoError } from "@/lib/learn/videoServer";

const lessonId = z.uuid();
const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("start"), lessonId, captions: z.boolean() }),
  z.object({
    action: z.literal("finish"),
    lessonId,
    version: z.string().regex(/^[0-9]{13}$/),
    captions: z.boolean(),
    seconds: z.number().int().min(5).max(3600),
  }),
  z.object({ action: z.literal("remove"), lessonId }),
]);

const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });

export async function POST(request: NextRequest) {
  try {
    await requireSuperadmin();
    const parsed = Body.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return fail(400, "Invalid request.");
    const body = parsed.data;
    if (body.action === "start") {
      return NextResponse.json({ ok: true, data: await startVideoUpload(body.lessonId, body.captions, Date.now()) });
    }
    revalidatePath(body.action === "finish" ? await finishVideoUpload(body) : await removeVideo(body.lessonId));
    return NextResponse.json({ ok: true, data: null });
  } catch (err) {
    if (err instanceof HttpError || err instanceof VideoError) return fail(err.status, err.message);
    console.error("admin learn-videos route error", err instanceof Error ? err.message : err);
    return fail(500, "Could not save. Try again.");
  }
}
