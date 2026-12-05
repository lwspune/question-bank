/**
 * /api/me/creator: the "Join the creator program" card on /me (migration 0319).
 *
 * GET says which state the card shows:
 *   join     a graduate (stage "college" or a graduate-tier exam) who has not
 *            applied, is not a creator, while seats are left;
 *   pending  applied, waiting for the owner;
 *   rejected the owner said no (the reason is the owner's note, never shown);
 *   none     everyone else, approved applicants included (their creator card,
 *            /api/me/referral, takes over), and the intl site.
 * POST sends the application: the same eligibility, then parseApplication.
 *
 * Service-role reads and writes: the tables have no student grant.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isIntlHost } from "@/lib/sites/intl";
import { readJoinContext, readMyApplication, submitApplication, type JoinContext } from "@/lib/creators/applications";
import {
  CREATOR_JOIN_TITLE,
  CREATOR_RULES_LINE,
  creatorJoinOffer,
  creatorJoinSubtitle,
  isGraduateApplicant,
  normaliseMobile,
  parseApplication,
} from "@/lib/creators/apply";
import { CREATOR_COMMISSION_PCT } from "@/lib/creators/commission";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };
const NONE = { show: "none" as const };

async function sessionUser() {
  try {
    return await getSessionUser();
  } catch {
    return null;
  }
}

const invited = (c: JoinContext) => !c.isCreator && c.seatsLeft > 0 && isGraduateApplicant(c);

export async function GET(request: NextRequest) {
  const user = await sessionUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  if (isIntlHost(request.headers.get("host"))) return NextResponse.json(NONE, { headers: NO_STORE });
  try {
    const admin = createSupabaseAdminClient();
    const [app, ctx] = await Promise.all([readMyApplication(admin, user.id), readJoinContext(admin, user.id)]);
    if (app?.status === "pending") return NextResponse.json({ show: "pending" }, { headers: NO_STORE });
    if (app?.status === "rejected") return NextResponse.json({ show: "rejected" }, { headers: NO_STORE });
    if (app || !invited(ctx)) return NextResponse.json(NONE, { headers: NO_STORE });
    return NextResponse.json(
      {
        show: "join",
        title: CREATOR_JOIN_TITLE,
        subtitle: creatorJoinSubtitle(CREATOR_COMMISSION_PCT),
        offer: creatorJoinOffer(CREATOR_COMMISSION_PCT, ctx.seatCap),
        rules: CREATOR_RULES_LINE,
        mobile: normaliseMobile(ctx.mobile ?? ""),
      },
      { headers: NO_STORE }
    );
  } catch (err) {
    console.error("creator join read failed", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Could not load." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  const user = await sessionUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  if (isIntlHost(request.headers.get("host"))) return NextResponse.json({ error: "Not here." }, { status: 404 });
  const parsed = parseApplication(await request.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  try {
    const admin = createSupabaseAdminClient();
    const ctx = await readJoinContext(admin, user.id);
    if (!invited(ctx)) return NextResponse.json({ error: "The creator program is not open to this account." }, { status: 403 });
    const result = await submitApplication(admin, user.id, parsed.value);
    if (result === "already") return NextResponse.json({ error: "You have already applied." }, { status: 409 });
    return NextResponse.json({ show: "pending" }, { headers: NO_STORE });
  } catch (err) {
    console.error("creator application failed", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Could not send. Try again." }, { status: 503 });
  }
}
