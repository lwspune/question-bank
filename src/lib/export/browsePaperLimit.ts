import { createHash } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { ExportKind } from "@/lib/export/access";
import type { MockPaperClaim } from "@/lib/export/mockPaperLimit";

/**
 * Papers built on /browse count toward the daily paper limit (owner,
 * 2026-11-28; migration 0299), beside whole past papers (0137) and board
 * papers (0146). Server only.
 *
 * A /browse paper is its SET of questions, so its answer key, the same set
 * again, or the same questions in another order or language cost nothing.
 */
export function browsePaperSetId(questionIds: readonly string[]): string {
  const sorted = Array.from(new Set(questionIds)).sort();
  return createHash("sha256").update(sorted.join(",")).digest("hex");
}

/**
 * Whether a /browse download (filters or picked questions) counts. Only the
 * question paper and the answer key: slides and the tags sheet are staff
 * tools. The staff paper builder sends the same request, and is left out only
 * for staff, so the flag from any other account is just a /browse paper.
 */
export function browseDownloadCounts(input: { kind: ExportKind; isStaff: boolean; fromPaperBuilder: boolean }): boolean {
  if (input.kind !== "paper" && input.kind !== "key") return false;
  return !(input.isStaff && input.fromPaperBuilder);
}

/**
 * Record that this account downloaded this /browse paper today. Service role
 * only (no write policy). The same set again today is a no-op `ok`; a new
 * paper past the limit is `limit`, refused by the trigger (SQLSTATE PT429).
 */
export async function claimBrowsePaperDownload(
  admin: SupabaseClient,
  userId: string,
  setId: string
): Promise<MockPaperClaim> {
  const { error } = await admin
    .from("browse_paper_downloads")
    .upsert({ user_id: userId, set_id: setId }, { onConflict: "user_id,ist_day,set_id", ignoreDuplicates: true });
  if (!error) return { kind: "ok" };
  if (error.code === "PT429") {
    const n = Number(/(\d+)/.exec(error.message)?.[1]);
    return { kind: "limit", limit: Number.isFinite(n) ? n : 0 };
  }
  console.error("browse_paper_downloads claim failed:", error.message);
  return { kind: "error", message: error.message };
}
