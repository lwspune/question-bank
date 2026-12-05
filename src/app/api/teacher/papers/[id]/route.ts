/**
 * PATCH /api/teacher/papers/<id> — rename a saved paper or replace its
 * questions (in their new order). DELETE removes it. Teacher site, migration
 * 0321. Own session: RLS makes another teacher's paper invisible, so it reads
 * as "not found". Never cached.
 */
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { deletePaper, getPaper, updatePaper } from "@/lib/teacher/papers";
import { parsePaperEdit } from "@/lib/teacher/paperInput";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store, private" } as const;
const Id = z.string().uuid();

type Ctx = { params: Promise<{ id: string }> };

async function ownPaperId(ctx: Ctx): Promise<{ userId: string; id: string } | NextResponse> {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401, headers: NO_STORE });
  const id = Id.safeParse((await ctx.params).id);
  if (!id.success) return NextResponse.json({ error: "Paper not found." }, { status: 404, headers: NO_STORE });
  if (!(await getPaper(createSupabaseServerClient(), id.data))) {
    return NextResponse.json({ error: "Paper not found." }, { status: 404, headers: NO_STORE });
  }
  return { userId: user.id, id: id.data };
}

export async function PATCH(request: NextRequest, ctx: Ctx) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400, headers: NO_STORE });
  }
  const parsed = parsePaperEdit(raw);
  if (!parsed.ok) return NextResponse.json({ error: parsed.message }, { status: 400, headers: NO_STORE });
  try {
    const own = await ownPaperId(ctx);
    if (own instanceof NextResponse) return own;
    await updatePaper(createSupabaseServerClient(), own.id, parsed.value);
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (e) {
    console.error("teacher paper update failed", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Could not save. Please try again." }, { status: 500, headers: NO_STORE });
  }
}

export async function DELETE(_request: NextRequest, ctx: Ctx) {
  try {
    const own = await ownPaperId(ctx);
    if (own instanceof NextResponse) return own;
    await deletePaper(createSupabaseServerClient(), own.id);
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (e) {
    console.error("teacher paper delete failed", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Could not delete. Please try again." }, { status: 500, headers: NO_STORE });
  }
}
