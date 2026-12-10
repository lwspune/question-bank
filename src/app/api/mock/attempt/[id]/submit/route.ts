/**
 * POST /api/mock/attempt/[id]/submit — grade + finalize an attempt. Idempotent
 * (a repeat submit returns the stored result). `reason:"expired"` is sent by the
 * runner's auto-submit when the timer hits zero; "manual" is the Submit button.
 * An "expired" the server's clock does not agree with is refused (409 +
 * `remainingSecs`) and grades nothing.
 */
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { submitAttempt, EarlyExpiryError, MockError } from "@/lib/mocks/service";

const BodySchema = z.object({ reason: z.enum(["manual", "expired"]).optional() });

export async function POST(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  let reason: "manual" | "expired" = "manual";
  try {
    const parsed = BodySchema.safeParse(await req.json());
    if (parsed.success && parsed.data.reason) reason = parsed.data.reason;
  } catch {
    // empty body is fine → manual
  }
  try {
    const db = createSupabaseServerClient();
    const result = await submitAttempt(db, user.id, params.id, reason);
    return NextResponse.json(result);
  } catch (e) {
    // A phone whose clock runs fast said "time is up" early: nothing was graded,
    // and the runner resets its clock from the real seconds left.
    if (e instanceof EarlyExpiryError) {
      return NextResponse.json({ error: e.message, remainingSecs: e.remainingSecs }, { status: e.status });
    }
    if (e instanceof MockError) return NextResponse.json({ error: e.message }, { status: e.status });
    console.error("mock submit error", e);
    return NextResponse.json({ error: "Could not submit the test." }, { status: 500 });
  }
}
