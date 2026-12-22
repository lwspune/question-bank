import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { boundedArray } from "@/lib/validation/boundedArray";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

/**
 * The edge-blocks sync (migration 0366): the AWS function pyqvault-prod-edge-blocks
 * runs every 2 minutes, GETs what CloudFront's key-value store must change (blocks
 * made or ended on /dashboard/bots), writes those keys, and POSTs back the ids that
 * reached it. When nothing is pending it calls AWS not at all: the store's API is
 * billed per call. Bearer CRON_SECRET, the same as the payment check; without it
 * set the route refuses every call.
 */
const NO_STORE = { "cache-control": "no-store" };

function authorized(request: NextRequest): NextResponse | null {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error("edge blocks cron: CRON_SECRET not set");
    return NextResponse.json({ ok: false, error: "not configured" }, { status: 503, headers: NO_STORE });
  }
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401, headers: NO_STORE });
  }
  return null;
}

export async function GET(request: NextRequest) {
  const refused = authorized(request);
  if (refused) return refused;
  const { data, error } = await createSupabaseAdminClient().rpc("edge_blocks_pending", undefined);
  if (error) {
    console.error("edge blocks cron: pending read failed", error.message);
    return NextResponse.json({ ok: false, error: "database" }, { status: 500, headers: NO_STORE });
  }
  const pending = (data ?? {}) as { puts?: unknown[]; deletes?: unknown[] };
  return NextResponse.json({ ok: true, puts: pending.puts ?? [], deletes: pending.deletes ?? [] }, { headers: NO_STORE });
}

const Ids = boundedArray(z.number().int().positive(), 500);
const Ack = z.object({ puts: Ids, deletes: Ids });

export async function POST(request: NextRequest) {
  const refused = authorized(request);
  if (refused) return refused;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad body" }, { status: 400, headers: NO_STORE });
  }
  const parsed = Ack.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "bad body" }, { status: 400, headers: NO_STORE });

  const { data, error } = await createSupabaseAdminClient().rpc("edge_blocks_ack", {
    p_put_ids: parsed.data.puts,
    p_delete_ids: parsed.data.deletes,
  });
  if (error) {
    console.error("edge blocks cron: ack failed", error.message);
    return NextResponse.json({ ok: false, error: "database" }, { status: 500, headers: NO_STORE });
  }
  return NextResponse.json({ ok: true, changed: Number(data ?? 0) }, { headers: NO_STORE });
}
