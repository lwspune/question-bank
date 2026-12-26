/**
 * POST /api/feature-preview/claim — may this signed-in student see a feature's
 * preview now? (owner, 2026-12-26; migration 0382; lib/featurePreview.)
 *
 * One step answers AND records: an insert into feature_previews that does
 * nothing when the row is already there, so the answer is yes exactly once per
 * account and feature, across devices and tabs. The other half of the split
 * (lib/featurePreview/rules previewArm) gets no and nothing is written; its
 * students are found again in SQL from user_id. The browser keeps the answer
 * (localStorage) so it asks at most once per device.
 *
 * Body { feature }. Answers { ok: true, show } or { ok: false, error }.
 */
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSessionUser, isSuperadmin } from "@/lib/auth";
import { checkAndIncrement } from "@/lib/rate-limit";
import { FEATURE_IDS } from "@/lib/featurePreview/catalog";
import { previewArmFor } from "@/lib/featurePreview/rules";

export const maxDuration = 10;

const HOUR_MS = 60 * 60 * 1000;
const CLAIM_LIMIT = 30; // per account per hour: one claim per feature per device is the normal use

const Body = z.object({ feature: z.enum(FEATURE_IDS) });

export async function POST(request: NextRequest) {
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Unknown feature." }, { status: 400 });
  const { feature } = parsed.data;

  const user = await getSessionUser().catch(() => null);
  if (!user) return NextResponse.json({ ok: false, error: "Sign in first." }, { status: 401 });

  try {
    const admin = createSupabaseAdminClient();
    const rl = await checkAndIncrement(admin, `feature-preview:${user.id}`, { limit: CLAIM_LIMIT, windowMs: HOUR_MS });
    if (!rl.ok) {
      return NextResponse.json(
        { ok: false, error: "Too many requests." },
        { status: 429, headers: { "Retry-After": String(rl.retryAfter) } }
      );
    }

    const arm = previewArmFor({ userId: user.id, isSuperadmin: await isSuperadmin(user.id) });
    if (arm === "none") return NextResponse.json({ ok: true, show: false });

    const { data, error } = await admin
      .from("feature_previews")
      .upsert({ user_id: user.id, feature }, { onConflict: "user_id,feature", ignoreDuplicates: true })
      .select("feature");
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true, show: (data ?? []).length > 0 });
  } catch (err) {
    console.error("[feature-preview/claim]", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "Could not check that just now." }, { status: 500 });
  }
}
