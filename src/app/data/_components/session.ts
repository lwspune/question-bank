import "server-only";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { loadPortalAccount, type PortalAccount } from "@/lib/dataApi/portalService";

/**
 * The signed-in visitor and their client, for a portal page or action.
 * Signed out goes to /login (on the data host, the portal's own sign-in).
 */
export async function requirePortalAccount(): Promise<{
  account: Exclude<PortalAccount, { kind: "signed-out" }>;
  client: ReturnType<typeof createSupabaseServerClient>;
}> {
  const client = createSupabaseServerClient();
  const account = await loadPortalAccount(client);
  if (account.kind === "signed-out") redirect("/login");
  return { account, client };
}
