/**
 * GET /api/billing/download-pass: the Download Pass a download box offers
 * AFTER a student says no to the Premium Pass (2026-11-30,
 * lib/billing/downloadPass). `{ pass: null }` on intl, when none is on sale,
 * or when the plans cannot be read: the box then shows nothing more.
 *
 * Asked by the box only once a reason is tapped, so the first offer never
 * waits on it. The price is the buyer's country price; the order route prices
 * the order again anyway.
 */
import { NextResponse, type NextRequest } from "next/server";
import { passCta } from "@/lib/billing/plans";
import { listActivePlansCached } from "@/lib/billing/plansQuery";
import { downloadPassFor } from "@/lib/billing/downloadPass";
import { planSiteForHost } from "@/lib/sites/intl";
import { readCountry } from "@/lib/acquisition/country";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store, private" } as const;

export async function GET(request: NextRequest) {
  try {
    const site = planSiteForHost(request.headers.get("host"));
    const plan = downloadPassFor(await listActivePlansCached(), site, readCountry(request.headers));
    return NextResponse.json({ pass: passCta(plan) }, { headers: NO_STORE });
  } catch (e) {
    console.error("download pass: plans read failed", e);
    return NextResponse.json({ pass: null }, { headers: NO_STORE });
  }
}
