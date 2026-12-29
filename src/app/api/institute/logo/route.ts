/** GET: the caller's OWN institute's logo, for the preview on /account. The bucket is private; the path comes from the session. */
import { getSessionMember } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { instituteLogoResponse } from "@/lib/institute/paperHeader";

export const dynamic = "force-dynamic";

export async function GET() {
  const member = await getSessionMember();
  if (!member) return new Response(null, { status: 403 });
  return instituteLogoResponse(createSupabaseAdminClient(), member.orgId);
}
