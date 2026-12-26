/**
 * POST /api/chat/forget: "Clear chat" in V's window, signed in (migration
 * 0384). Sets the student's cutoff through their own login
 * (v_forget_my_chats reads auth.uid() alone), so V's memory of earlier chats
 * (lib/chat/chatMemory.ts) holds nothing from before it. The messages stay
 * stored, as /privacy says. Signed out: V keeps no memory, nothing to do.
 */
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSessionUser } from "@/lib/auth";

export const maxDuration = 10;

export async function POST() {
  try {
    let userId: string | null = null;
    try {
      userId = (await getSessionUser())?.id ?? null;
    } catch {
      userId = null;
    }
    if (!userId) return NextResponse.json({ error: "Sign in required." }, { status: 401 });

    const { error } = await createSupabaseServerClient().rpc("v_forget_my_chats");
    if (error) {
      console.error("chat/forget: v_forget_my_chats failed", error.message);
      return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("chat/forget route error", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
