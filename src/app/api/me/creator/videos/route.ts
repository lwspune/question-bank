/**
 * POST /api/me/creator/videos: an active creator adds the link of a reel or
 * short they posted (migration 0319). The owner checks each at
 * /dashboard/creators; 5 checked earn the free Practice Pass. Answers the
 * refreshed videos block for the panel.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isIntlHost } from "@/lib/sites/intl";
import { creatorIsActive } from "@/lib/creators/service";
import { addCreatorVideo, creatorPassActive, readCreatorVideos } from "@/lib/creators/applications";
import { creatorVideosBlock, parseVideoUrl } from "@/lib/creators/apply";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (isIntlHost(request.headers.get("host"))) return NextResponse.json({ error: "Not here." }, { status: 404 });
  let user: { id: string } | null = null;
  try {
    user = await getSessionUser();
  } catch {
    user = null;
  }
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const body = (await request.json().catch(() => null)) as { url?: unknown } | null;
  const parsed = parseVideoUrl(typeof body?.url === "string" ? body.url : "");
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  try {
    const admin = createSupabaseAdminClient();
    if (!(await creatorIsActive(admin, user.id))) {
      return NextResponse.json({ error: "Only creators can add videos." }, { status: 403 });
    }
    const result = await addCreatorVideo(admin, user.id, parsed.url);
    if (result === "duplicate") return NextResponse.json({ error: "You have added this video already." }, { status: 409 });
    if (result === "full") {
      return NextResponse.json({ error: "20 videos are waiting for a check. Add more once they are checked." }, { status: 429 });
    }
    const [videos, pass] = await Promise.all([readCreatorVideos(admin, user.id), creatorPassActive(admin, user.id)]);
    return NextResponse.json({ videos: creatorVideosBlock(videos, pass) }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (err) {
    console.error("creator video add failed", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Could not add. Try again." }, { status: 503 });
  }
}
