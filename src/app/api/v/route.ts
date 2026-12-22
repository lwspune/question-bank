import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSessionUser } from "@/lib/auth";
import { hasSupabaseAuthCookie } from "@/lib/auth-identity";
import { readCountry } from "@/lib/acquisition/country";
import { isLikelyBot } from "@/lib/analytics/botFilter";
import { classifyDevice, parseSiteEventBody, readEdgeFingerprint, siteOf, toSiteEventRow } from "@/lib/analytics/siteEvents";

export const dynamic = "force-dynamic";

/** A real beacon is ~300 bytes; anything far larger is not ours. */
const MAX_BODY = 4000;

/**
 * The visitor counter's endpoint (migration 0318 site_events): one page view
 * or funnel event per request, sent by lib/analytics/siteBeacon with
 * navigator.sendBeacon. Short path on purpose: ad blockers block paths that
 * say "analytics" or "track".
 *
 * ALWAYS 204, no body, whatever happens: a lost count must never surface to a
 * visitor, and a prober learns nothing. The rules live in the pure core
 * (lib/analytics/siteEvents); the country, device, site and account are taken
 * from the request here, never from the body. The session is read only when an
 * auth cookie is present, so a signed-out page view costs no auth call.
 * Service role: the table has no policy at all.
 */
export async function POST(request: NextRequest) {
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return done();

    let body: unknown;
    try {
      body = JSON.parse(text);
    } catch {
      return done();
    }

    const webdriver = typeof body === "object" && body !== null && (body as { wd?: unknown }).wd === true;
    const userAgent = request.headers.get("user-agent");
    if (isLikelyBot(userAgent, webdriver)) return done();

    const parsed = parseSiteEventBody(body);
    if (!parsed.ok) return done();

    let userId: string | null = null;
    if (hasSupabaseAuthCookie(request.cookies.getAll().map((c) => c.name))) {
      try {
        userId = (await getSessionUser())?.id ?? null;
      } catch {
        userId = null; // count the visit anonymously rather than lose it
      }
    }

    const row = toSiteEventRow(parsed.value, {
      country: readCountry(request.headers),
      device: classifyDevice(userAgent),
      site: siteOf(request.headers.get("host")),
      userId,
      ...readEdgeFingerprint(request.headers),
    });

    const { error } = await createSupabaseAdminClient().from("site_events").insert(row);
    if (error) console.error("site_events insert failed", error.message);
  } catch (err) {
    console.error("site_events endpoint failed", err instanceof Error ? err.message : err);
  }
  return done();
}

function done() {
  return new NextResponse(null, { status: 204 });
}
