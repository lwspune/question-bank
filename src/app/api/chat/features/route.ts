/**
 * GET /api/chat/features — which of V's switchable features are on, for the
 * "Ask V" buttons on question cards (2026-10-19, migration 0168) and V's own
 * "Plan my week" button (2026-10-20, migration 0170; the button gave way to
 * "How's my progress" on 2026-10-27, 0191, which needs no AI). The cards
 * sit on cached pages that carry nothing per visitor, so they ask once per
 * page load. Public and cached at the edge for a minute: a switch reaches
 * every page within about a minute, and most loads never reach a function.
 *
 * READ LIVE, NEVER FROM THE BUILD (2026-10-19). The first deploy kept answering
 * {explain:false} after the switch was saved, while /api/chat/question (which
 * reads its request) saw it on: a GET that ignores its request can be built as
 * static and its database read cached. So it takes the request and opts out of
 * Next's caches explicitly; the minute at the edge is the only cache.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { askBoxOn } from "@/lib/questions/askBox";
import { basicsCheckOn } from "@/lib/basics/check";
import { studyOn } from "@/lib/study/core";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export async function GET(_request: NextRequest) {
  const s = await readChatSettings(createSupabaseAdminClient());
  return NextResponse.json(
    {
      explain: s.aiEnabled && s.explainEnabled,
      plan: s.aiEnabled && s.planEnabled,
      progress: s.progressEnabled,
      // "Try it first" (0353, 2026-12-15) leads to an explanation, so it needs explanations on too.
      tryFirst: s.aiEnabled && s.explainEnabled && s.tryFirst,
      // "How did you get it?" (0354, 2026-12-15) also leads to an explanation.
      askFirst: s.aiEnabled && s.explainEnabled && s.askFirst,
      // V remembers the slip (0355): slips come from the answer to the working, so it needs ask-first on too.
      rememberSlip: s.aiEnabled && s.explainEnabled && s.askFirst && s.rememberSlip,
      // Photo questions (0364, 2026-12-21): a photo leads to an explanation, so it needs explanations on too.
      photo: s.aiEnabled && s.explainEnabled && s.photoEnabled,
      // "How did you get it?" box on the question card (2026-12-26, lib/questions/askBox): sends to V, so it needs explanations on.
      askBox: askBoxOn(s),
      // The five later feature previews (0383, 2026-12-26, lib/featurePreview): no AI call, their own switch.
      previews: s.featurePreviews,
      // V offers three basics after "How did you get it?" (0398, lib/basics/check).
      basicsCheck: basicsCheckOn(s),
      // V knows what is on the screen (0400, lib/chat/onScreen): it leads to an explanation.
      screen: s.aiEnabled && s.explainEnabled && s.knowsScreen,
      // Study with V (0401, lib/study): the button to /study. No AI call.
      study: studyOn(s),
    },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
  );
}
