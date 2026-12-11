import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { loadPortalAccount, portalDownloadLink } from "@/lib/dataApi/portalService";
import { isDataApiRequestHost } from "@/lib/sites/data";
import { parseSnapshotLang } from "@/lib/dataApi/languages";

/**
 * data.pyqvault.com/download/{exam} and /download/{exam}/{lang} (the
 * middleware rewrites them here, the language as ?lang=): the portal's
 * Download buttons. A signed-in partner login whose company may read
 * the exam today is sent to a 5-minute link to the newest full copy. Not
 * counted against the API's daily limits (the file comes from storage).
 */
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

function text(message: string, status: number) {
  return new NextResponse(message, { status, headers: { ...NO_STORE, "Content-Type": "text/plain; charset=utf-8" } });
}

export async function GET(req: Request, { params }: { params: Promise<{ exam: string }> }) {
  if (!isDataApiRequestHost(req.headers.get("host"))) return text("Not found.", 404);
  const { exam } = await params;
  const lang = parseSnapshotLang(new URL(req.url).searchParams.get("lang"));
  if (!lang.ok) return text("Not found.", 404);
  try {
    const account = await loadPortalAccount(createSupabaseServerClient());
    // Relative: behind the rewrite req.url can name the server's own host, not the data host.
    if (account.kind === "signed-out") return new NextResponse(null, { status: 307, headers: { ...NO_STORE, Location: "/login" } });
    if (account.kind !== "member") return text("This account has no data access.", 403);
    const r = await portalDownloadLink(createSupabaseAdminClient(), { partnerId: account.partner.id, examSlug: exam, lang: lang.lang, now: new Date() });
    if (r.ok) return NextResponse.redirect(r.url, { status: 303, headers: NO_STORE });
    return r.reason === "not_ready"
      ? text("This exam's first copy is built tonight at about 00:30 IST. Try again tomorrow.", 404)
      : text(lang.lang === "en" ? "Your licence does not cover this exam today." : "Your licence does not cover this exam in this language today.", 403);
  } catch (e) {
    console.error("data portal: download failed", e instanceof Error ? e.message : e);
    return text("Something went wrong on our side. Try again in a minute.", 500);
  }
}
