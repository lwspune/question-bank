/**
 * POST /api/score/booklet-upload/<id>/submit: the photos are in the bucket;
 * mark the upload sent and tell the owner (migration 0324). The student is the
 * session user; another student's upload id answers 404.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { submitBookletUpload } from "@/lib/scoreCalc/bookletUploadsServer";

const UUID = /^[0-9a-f-]{36}$/;

export async function POST(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) return NextResponse.json({ ok: false, error: "Upload not found." }, { status: 404 });
  const user = await getSessionUser().catch(() => null);
  if (!user) return NextResponse.json({ ok: false, error: "Sign in again to send your photos." }, { status: 401 });
  try {
    const out = await submitBookletUpload(createSupabaseAdminClient(), user.id, id);
    if (out.kind === "not-found") return NextResponse.json({ ok: false, error: "Upload not found." }, { status: 404 });
    if (out.kind === "no-photos") return NextResponse.json({ ok: false, error: "No photos arrived. Try sending them again." }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[booklet-upload/submit]", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, error: "Could not send your photos. Please try again." }, { status: 500 });
  }
}
