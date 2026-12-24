import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { boundedArray } from "@/lib/validation/boundedArray";
import { notesRevalidateTargets } from "@/lib/notes/refreshPaths";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Rebuild the pages of notes chapters just published to the database (ARCHITECTURE_SPEC.md 1.4).
 * `npm run notes:publish -- --apply --refresh=<site>` POSTs the chapters it wrote or deleted; each
 * chapter's pages (src/lib/notes/refreshPaths.ts) are marked stale here, so the next visit renders
 * them from the new rows. CloudFront's own copy is cleared by the caller (an invalidation).
 * Bearer CRON_SECRET, the deploy's internal secret; without it set the route refuses every call.
 */
const NO_STORE = { "cache-control": "no-store" };
const SLUG = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
// The registry has about 2,000 chapters; a whole-registry publish fits with room to spare.
const Body = z.object({ chapters: boundedArray(z.object({ subjectRoute: SLUG, chapterSlug: SLUG }), 5000) });

function authorized(request: NextRequest): NextResponse | null {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error("notes revalidate: CRON_SECRET not set");
    return NextResponse.json({ ok: false, error: "not configured" }, { status: 503, headers: NO_STORE });
  }
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers: NO_STORE });
  }
  return null;
}

export async function POST(request: NextRequest) {
  const refused = authorized(request);
  if (refused) return refused;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad body" }, { status: 400, headers: NO_STORE });
  }
  const parsed = Body.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "bad body" }, { status: 400, headers: NO_STORE });

  const targets = notesRevalidateTargets(parsed.data.chapters);
  for (const t of targets) revalidatePath(t.path, t.type);
  return NextResponse.json({ ok: true, paths: targets.length }, { headers: NO_STORE });
}
