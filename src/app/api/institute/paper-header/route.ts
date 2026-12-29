/**
 * An institute's name and logo for its papers (migration 0394).
 * GET: what is saved, for any of its staff (the download boxes ask).
 * POST (form: `name`, `logo`, `removeLogo`): its ADMIN saves them. The institute
 * is always the caller's own, from the session, never from the request.
 */
import { NextResponse, type NextRequest } from "next/server";
import { getSessionMember, getSessionUser } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { readHeaderForm } from "@/lib/export/headerStore";
import { readInstituteProfile, saveInstituteHeader } from "@/lib/institute/paperHeader";
import type { PaperHeaderState } from "@/lib/institute/paperHeaderRules";
import { checkAndIncrement } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store, private" } as const;
const fail = (error: string, status: number) => NextResponse.json({ error }, { status, headers: NO_STORE });

export async function GET() {
  try {
    const member = await getSessionMember();
    if (!member) return fail("For institute staff.", 403);
    const profile = await readInstituteProfile(createSupabaseServerClient(), member.orgId);
    const state: PaperHeaderState = {
      name: profile?.displayName ?? null,
      hasLogo: profile?.hasLogo ?? false,
      canEdit: member.role === "ADMIN",
    };
    return NextResponse.json(state, { headers: NO_STORE });
  } catch (e) {
    console.error("institute paper header read failed", e instanceof Error ? e.message : e);
    return fail("Could not load. Please try again.", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const member = await getSessionMember();
    if (!member) return (await getSessionUser()) ? fail("For institute staff.", 403) : fail("Sign in first.", 401);
    if (member.role !== "ADMIN") return fail("Only your institute's admin can change this.", 403);
    const admin = createSupabaseAdminClient();
    const rl = await checkAndIncrement(admin, `institute-header:${member.orgId}`, { limit: 30, windowMs: 3_600_000 });
    if (!rl.ok) return fail("Too many changes. Please try again later.", 429);
    const form = await readHeaderForm(request);
    if (!form.ok) return fail(form.error, form.status);
    await saveInstituteHeader(admin, member.orgId, form.input);
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (e) {
    console.error("institute paper header save failed", e instanceof Error ? e.message : e);
    return fail("Could not save. Please try again.", 500);
  }
}
