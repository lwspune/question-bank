"use server";

import { revalidatePath } from "next/cache";
import { getSessionSuperadmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { checkBlockInput, refusalText } from "@/lib/visitors/edgeBlocks";

export type BlockActionResult = { ok: boolean; message: string };

/**
 * Block a network or TLS fingerprint at CloudFront for 30 days (migration 0366).
 * Superadmin only. The database refuses a protected network, anything a signed-in
 * visit used in the last 7 days and anything not seen in that time; its refusal
 * is shown as it is. CloudFront gets the block within a few minutes, when the
 * sync function next runs.
 */
export async function blockAction(form: FormData): Promise<BlockActionResult> {
  const admin = await getSessionSuperadmin();
  if (!admin) return { ok: false, message: "Not authorized." };
  const input = checkBlockInput({ kind: form.get("kind"), value: form.get("value"), reason: form.get("reason") });
  if (!input.ok) return { ok: false, message: input.error };

  const { error } = await createSupabaseAdminClient()
    .from("edge_blocks")
    .insert({ kind: input.value.kind, value: input.value.value, reason: input.value.reason, created_by: admin.id });
  if (error) {
    if (!/^edge block refused/.test(error.message) && !/edge_blocks_one_open_idx/.test(error.message)) {
      console.error("edge block insert failed", error.message);
    }
    return { ok: false, message: refusalText(error.message) };
  }
  revalidatePath("/dashboard/bots");
  return { ok: true, message: `Blocked for 30 days. CloudFront gets it within a few minutes.` };
}

/** End a block now. CloudFront drops it within a few minutes. */
export async function unblockAction(form: FormData): Promise<BlockActionResult> {
  const admin = await getSessionSuperadmin();
  if (!admin) return { ok: false, message: "Not authorized." };
  const id = Number(form.get("id"));
  if (!Number.isSafeInteger(id) || id <= 0) return { ok: false, message: "Unknown block." };

  const { data, error } = await createSupabaseAdminClient()
    .from("edge_blocks")
    .update({ removed_at: new Date().toISOString(), removed_by: admin.id })
    .eq("id", id)
    .is("removed_at", null)
    .select("id");
  if (error) {
    console.error("edge unblock failed", error.message);
    return { ok: false, message: "The block was not ended. Try again." };
  }
  if (!data?.length) return { ok: false, message: "That block had ended already." };
  revalidatePath("/dashboard/bots");
  return { ok: true, message: "Unblocked. CloudFront drops it within a few minutes." };
}
