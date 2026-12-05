/**
 * GET /api/answer-sheets/status: what the upload box on a (cached, shared)
 * paper page needs to know about the viewer. Signed in? Is their next sheet
 * free, or already paid for, or does it need paying for, and at what price
 * (migration 0317)?
 */
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { readCheckState } from "@/lib/answerSheets/credits";
import { readPaywallSettings } from "@/lib/billing/admin";

export const dynamic = "force-dynamic";

export async function GET() {
  const { data } = await createSupabaseServerClient().auth.getUser();
  if (!data.user) return NextResponse.json({ signedIn: false });
  try {
    const [state, settings] = await Promise.all([
      readCheckState(createSupabaseAdminClient(), data.user.id),
      readPaywallSettings(),
    ]);
    if (settings.kind === "error") throw new Error(settings.message);
    return NextResponse.json({
      signedIn: true,
      freeAvailable: state.freeAvailable,
      ready: state.ready,
      pricePaise: settings.settings.answerCheckPricePaise,
    });
  } catch (e) {
    console.error("answer sheet status", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Could not check your answer sheets." }, { status: 500 });
  }
}
