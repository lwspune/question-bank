/**
 * POST /api/admin/creators: the owner's buttons on /dashboard/creators
 * (migration 0319). Superadmin only; every write is service role.
 *
 *   approve {id}                         an application: creator + handle
 *   reject  {id, reason?}                an application (reason is the owner's)
 *   video   {id, ok, reason?}            mark a video checked or not valid
 *   pass    {userId}                     the free Practice Pass (5 checked videos)
 *   end     {userId}                     end a creator (their pass goes too)
 *   payout  {userId, amount, reference}  rupees sent by UPI, reference once
 */
import { NextResponse, type NextRequest } from "next/server";
import { requireSuperadmin, HttpError } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { approveApplication, grantCreatorPass, rejectApplication, reviewCreatorVideo } from "@/lib/creators/applications";
import { endCreator, recordPayout } from "@/lib/creators/service";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const bad = (error: string) => NextResponse.json({ error }, { status: 400 });
const conflict = (error: string) => NextResponse.json({ error }, { status: 409 });
const text = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);

export async function POST(request: NextRequest) {
  try {
    const owner = await requireSuperadmin();
    const b = ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
    const id = typeof b.id === "string" && UUID.test(b.id) ? b.id : null;
    const userId = typeof b.userId === "string" && UUID.test(b.userId) ? b.userId : null;
    const admin = createSupabaseAdminClient();

    switch (b.action) {
      case "approve": {
        if (!id) return bad("Send an application id.");
        const r = await approveApplication(admin, id);
        return r.ok ? NextResponse.json(r) : conflict(r.error);
      }
      case "reject": {
        if (!id) return bad("Send an application id.");
        return (await rejectApplication(admin, id, text(b.reason, 300)))
          ? NextResponse.json({ ok: true })
          : conflict("That application is already decided.");
      }
      case "video": {
        if (!id || typeof b.ok !== "boolean") return bad("Send a video id and ok.");
        return (await reviewCreatorVideo(admin, id, b.ok, b.ok ? null : text(b.reason, 200)))
          ? NextResponse.json({ ok: true })
          : conflict("No such video.");
      }
      case "pass": {
        if (!userId) return bad("Send the creator.");
        const r = await grantCreatorPass(admin, userId, owner.id);
        return r.ok ? NextResponse.json(r) : conflict(r.error);
      }
      case "end": {
        if (!userId) return bad("Send the creator.");
        return (await endCreator(admin, userId)) ? NextResponse.json({ ok: true }) : conflict("They have already ended.");
      }
      case "payout": {
        if (!userId) return bad("Send the creator.");
        const rupees = Number(typeof b.amount === "string" ? b.amount.replace(/[,\s₹]/g, "") : b.amount);
        if (!Number.isFinite(rupees) || rupees <= 0 || rupees > 1_000_000) return bad("Enter the amount in rupees.");
        const reference = text(b.reference, 100);
        if (!reference) return bad("Enter the UPI reference.");
        try {
          await recordPayout(admin, { creatorId: userId, amountPaise: Math.round(rupees * 100), reference });
        } catch (err) {
          if (err instanceof Error && /duplicate key|unique/.test(err.message)) {
            return conflict("That UPI reference is already recorded.");
          }
          throw err;
        }
        return NextResponse.json({ ok: true });
      }
      default:
        return bad("Unknown action.");
    }
  } catch (err) {
    if (err instanceof HttpError) return NextResponse.json({ error: err.message }, { status: err.status });
    console.error("admin creators route error", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "Could not save." }, { status: 500 });
  }
}
