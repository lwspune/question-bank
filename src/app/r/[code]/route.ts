/**
 * GET /r/<code>: a student's invite link (referrals, migration 0249).
 *
 * Parks the invite in an httpOnly `qb_ref` cookie (the code and when it was
 * opened) and sends a signed-out visitor to /signup, tagged
 * utm_source=referral so the first-touch channel records it. The sign-in
 * paths read the cookie and tie a NEW account to the inviter
 * (lib/referrals/service attachReferral), which is also where the code is
 * checked against the database: nothing is read here, so a link costs one
 * session check and no query.
 *
 * A signed-in visitor already has an account, which a referral cannot be
 * for, so they go to their home and nothing is parked.
 *
 * Creator programme (2026-12-04, migration 0316):
 * - `?to=<page>` opens that page of ours instead (referralLanding refuses
 *   anything off the site), signed in or out, so a video about one question
 *   sends viewers to that question. The invite is parked all the same.
 * - A creator's code is tagged utm_source=creator, so the sign-up page does
 *   not promise a friend's 25% off (creator links carry none) and the
 *   creator's sign-ups read as their own channel. That costs one small read
 *   per signed-out click; when it fails the link still works, tagged as an
 *   ordinary invite. The 25% itself is decided at checkout from the
 *   referral's via_creator mark, never from this tag.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isActiveCreatorCode } from "@/lib/creators/service";
import {
  REF_COOKIE,
  REF_COOKIE_DAYS,
  normaliseReferralCode,
  refCookieValue,
  referralLanding,
} from "@/lib/referrals/referral";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest, props: { params: Promise<{ code: string }> }) {
  const { code: raw } = await props.params;
  const code = normaliseReferralCode(raw);
  const origin = new URL(request.url).origin;
  if (!code) return NextResponse.redirect(new URL("/", origin));

  let user = null;
  try {
    user = await getSessionUser();
  } catch {
    user = null;
  }
  const landing = referralLanding(new URL(request.url).searchParams.get("to"));
  if (user) return NextResponse.redirect(new URL(landing ?? "/me", origin));

  let creator = false;
  try {
    creator = await isActiveCreatorCode(createSupabaseAdminClient(), code);
  } catch (e) {
    console.error("referral link: creator lookup failed", e instanceof Error ? e.message : e);
  }

  const to = new URL(landing ?? "/signup", origin);
  to.searchParams.set("utm_source", creator ? "creator" : "referral");
  to.searchParams.set("utm_medium", creator ? "creator" : "referral");
  to.searchParams.set("utm_campaign", creator ? "creator" : "invite");
  const res = NextResponse.redirect(to);
  res.cookies.set(REF_COOKIE, refCookieValue(code, new Date()), {
    httpOnly: true,
    sameSite: "lax",
    secure: origin.startsWith("https:"),
    path: "/",
    maxAge: REF_COOKIE_DAYS * 24 * 60 * 60,
  });
  return res;
}
