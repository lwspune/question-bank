"use server";

/**
 * Making and cancelling keys on the partner portal. The company always comes
 * from the caller's own sign-in (requirePortalAccount), never from the
 * browser; the service-role writes in portalService are scoped to it.
 */
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { cancelPartnerKey, createPartnerKey } from "@/lib/dataApi/portalService";
import { requirePortalAccount } from "../_components/session";

export type NewKeyResult = { ok: true; raw: string; name: string } | { ok: false; error: string };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function createKeyAction(name: string): Promise<NewKeyResult> {
  const { account } = await requirePortalAccount();
  if (account.kind !== "member") return { ok: false, error: "This account has no data access." };
  try {
    const r = await createPartnerKey(createSupabaseAdminClient(), { partnerId: account.partner.id, userId: account.userId, name });
    return r.ok ? { ok: true, raw: r.raw, name: r.key.name } : { ok: false, error: r.message };
  } catch (e) {
    console.error("data portal: key create failed", e instanceof Error ? e.message : e);
    return { ok: false, error: "The key could not be made. Try again, or write to hello@pyqvault.com." };
  }
}

export async function cancelKeyAction(keyId: string): Promise<{ ok: boolean; error?: string }> {
  const { account } = await requirePortalAccount();
  if (account.kind !== "member") return { ok: false, error: "This account has no data access." };
  if (typeof keyId !== "string" || !UUID_RE.test(keyId)) return { ok: false, error: "No such key." };
  try {
    const done = await cancelPartnerKey(createSupabaseAdminClient(), { partnerId: account.partner.id, keyId });
    return done ? { ok: true } : { ok: false, error: "That key is already cancelled." };
  } catch (e) {
    console.error("data portal: key cancel failed", e instanceof Error ? e.message : e);
    return { ok: false, error: "The key could not be cancelled. Try again, or write to hello@pyqvault.com." };
  }
}
