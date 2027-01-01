/**
 * GET /api/learn/video?chapter=<lesson chapter>&concept=<lesson>: the lesson's video, or null
 * (migration 0409). The lesson page is kept at the edge for up to a day; this reply for 30 seconds,
 * and the page asks it on opening, so an uploaded video is live within a minute with no deploy and
 * a removed one is gone as soon. The same for everyone.
 *
 * Reply: { ok: true, data: { video: { id, version, captions, seconds } | null } } | { ok: false, error }.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getLessonVideo } from "@/lib/learn/videoServer";

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const CACHED = { "Cache-Control": "public, s-maxage=30, max-age=0" } as const;
const NO_STORE = { "Cache-Control": "no-store" } as const;

const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status, headers: NO_STORE });

export async function GET(request: NextRequest) {
  const chapter = request.nextUrl.searchParams.get("chapter") ?? "";
  const concept = request.nextUrl.searchParams.get("concept") ?? "";
  if (!SLUG.test(chapter) || !SLUG.test(concept)) return fail(400, "Invalid lesson.");
  try {
    return NextResponse.json({ ok: true, data: { video: await getLessonVideo(chapter, concept) } }, { headers: CACHED });
  } catch (err) {
    console.error("learn video: read failed", chapter, concept, err);
    return fail(500, "Could not check for a video.");
  }
}
