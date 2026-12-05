/**
 * GET /api/teacher/logo — the signed-in teacher's OWN logo, for the preview on
 * the teacher site's settings page (migration 0321). The bucket is private and
 * read only by the service role, so this route is the one way a teacher sees
 * it, and only theirs: the path is built from the session, never the request.
 */
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { logoMime } from "@/lib/export/teacherHeader";
import { LOGO_BUCKET } from "@/lib/teacher/profile";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse(null, { status: 401 });
  const { data, error } = await createSupabaseAdminClient().storage.from(LOGO_BUCKET).download(`${user.id}/logo`);
  if (error || !data) return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store, private" } });
  const bytes = Buffer.from(await data.arrayBuffer());
  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      "Content-Type": logoMime(bytes) ?? "application/octet-stream",
      "Cache-Control": "no-store, private",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
