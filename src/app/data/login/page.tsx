import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { loadPortalAccount } from "@/lib/dataApi/portalService";
import PortalShell from "../_components/PortalShell";
import LoginForm from "./LoginForm";

/**
 * The portal's own sign-in: email and password, which we hand to each
 * partner (owner, 2026-12-11). No Google, no sign-up and no reset page: a
 * forgotten password or a new colleague goes through hello@pyqvault.com,
 * until that is automated.
 */
export const metadata = { title: "Sign in" };

export default async function DataLoginPage() {
  const account = await loadPortalAccount(createSupabaseServerClient());
  if (account.kind === "member") redirect("/");
  return (
    <PortalShell active={null} signedIn={account.kind === "no-access"} member={false}>
      <div className="mx-auto max-w-sm">
        <LoginForm signedInAs={account.kind === "no-access" ? account.email : null} />
      </div>
    </PortalShell>
  );
}
