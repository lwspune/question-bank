/**
 * POST /api/score/booklet-upload/start  { calculator, code, files: [{ type, size }] }
 *
 * A signed-in student starts sending photos of a booklet code we cannot mark
 * yet (migration 0324). Returns one signed upload link per photo; the browser
 * uploads straight to the private bucket, then calls ../[id]/submit.
 * Checked before anything is read (validateBookletStart); rate-limited per student.
 *
 * Replies: 200 { ok: true, uploadId, uploads } | 200 { ok: true, alreadySent: true }
 *          4xx/5xx { ok: false, error } written for the student.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { checkAndIncrement } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { validateBookletStart, type BookletCalculator } from "@/lib/scoreCalc/bookletUploads";
import { getBookletOrders, startBookletUpload } from "@/lib/scoreCalc/bookletUploadsServer";
import { RIMC_SITTING } from "@/lib/scoreCalc/rimc";

function fail(status: number, error: string) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(request: NextRequest) {
  const raw = await request.json().catch(() => null);
  const user = await getSessionUser().catch(() => null);
  if (!user) return fail(401, "Sign in to send your booklet photos, so we can email you when your code is ready.");

  const calc = (raw as { calculator?: string } | null)?.calculator as BookletCalculator | undefined;
  let marked: string[] = [...RIMC_SITTING.liveCodes];
  try {
    if (calc === "rimc") marked = [...marked, ...Object.keys(await getBookletOrders("rimc"))];
  } catch (e) {
    console.error("[booklet-upload/start] orders read failed", e);
  }
  const parsed = validateBookletStart(raw, marked);
  if (!parsed.ok) return fail(400, parsed.error);

  const admin = createSupabaseAdminClient();
  const rl = await checkAndIncrement(admin, `booklet-upload:user:${user.id}`, { limit: 10, windowMs: 60 * 60 * 1000 });
  if (!rl.ok) return fail(429, "Too many tries. Try again in an hour.");

  try {
    const out = await startBookletUpload(admin, user.id, parsed.value);
    if (out.kind === "already-sent") return NextResponse.json({ ok: true, alreadySent: true });
    return NextResponse.json({ ok: true, uploadId: out.uploadId, uploads: out.uploads });
  } catch (e) {
    console.error("[booklet-upload/start]", e instanceof Error ? e.message : e);
    return fail(500, "Could not start the upload. Please try again.");
  }
}
