/** POST /api/current-affairs/score: a signed-in student keeps the latest score of a test (their own row, RLS, 0399). */
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const Body = z
  .object({
    testKey: z.string().regex(/^(20\d{2}-(0[1-9]|1[0-2])(:w[1-6])?|mix:[a-z]{2,12})$/),
    score: z.number().int().min(0),
    total: z.number().int().min(1).max(100),
  })
  .refine((b) => b.score <= b.total);

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { testKey, score, total } = parsed.data;
  const { error } = await createSupabaseServerClient()
    .from("current_affairs_scores")
    .upsert({ user_id: user.id, test_key: testKey, score, total, taken_at: new Date().toISOString() }, { onConflict: "user_id,test_key" });
  if (error) {
    console.error("current affairs score save error", error.message);
    return NextResponse.json({ error: "Could not save your score." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
