/**
 * POST /api/diagnose/lesson { runId }: the student opened the lesson a verdict named. Stamped
 * once per run, for `npm run diagnose:readout` ("did the verdict lead anywhere").
 */
import type { NextRequest } from "next/server";
import { z } from "zod";
import { diagnoseRoute, done, fail } from "@/lib/diagnose/route";
import { markLessonOpened } from "@/lib/diagnose/service";

export const dynamic = "force-dynamic";

const Body = z.object({ runId: z.uuid() });

export async function POST(request: NextRequest) {
  return diagnoseRoute(request, "lesson", 60, async ({ userId, body, db }) => {
    const parsed = Body.safeParse(body);
    if (!parsed.success) return fail(400, "Invalid request");
    await markLessonOpened(db, userId, parsed.data.runId);
    return done(null);
  });
}
