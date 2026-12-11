import { listKeys } from "@/lib/dataApi/portalService";
import { PORTAL_MAX_ACTIVE_KEYS } from "@/lib/dataApi/portal";
import PortalShell, { NoAccess } from "../_components/PortalShell";
import { requirePortalAccount } from "../_components/session";
import { formatIstDateTime } from "../_components/format";
import { CancelKeyButton, NewKeyForm } from "./KeysClient";

export const metadata = { title: "API keys" };

export default async function DataKeysPage() {
  const { account, client } = await requirePortalAccount();
  if (account.kind === "no-access") {
    return (
      <PortalShell active={null} signedIn member={false}>
        <NoAccess email={account.email} />
      </PortalShell>
    );
  }
  const keys = await listKeys(client, account.partner.id);
  const working = keys.filter((k) => k.revoked_at === null);
  const cancelled = keys.filter((k) => k.revoked_at !== null);

  return (
    <PortalShell active="keys" signedIn member>
      <h1 className="text-2xl font-semibold tracking-tight">API keys</h1>
      <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
        Each call carries a key as <code>Authorization: Bearer pqv_live_...</code>. Make one key per environment and keep
        keys on your server, never in an app or web page. A key gives access to every exam in your licence.
      </p>

      <div className="mt-6">
        <NewKeyForm atCap={working.length >= PORTAL_MAX_ACTIVE_KEYS} max={PORTAL_MAX_ACTIVE_KEYS} />
      </div>

      <section aria-labelledby="working" className="mt-8">
        <h2 id="working" className="text-lg font-semibold">
          Working keys <span className="text-sm font-normal text-muted-foreground">({working.length} of {PORTAL_MAX_ACTIVE_KEYS})</span>
        </h2>
        {working.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">No keys yet. Make one above.</p>
        ) : (
          <ul className="mt-3 divide-y rounded-lg border bg-card">
            {working.map((k) => (
              <li key={k.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <div className="font-medium">{k.name}</div>
                  <div className="text-xs text-muted-foreground">
                    <code>{k.key_prefix}...</code> · made {formatIstDateTime(k.created_at)} ·{" "}
                    {k.last_used_at ? <>last used {formatIstDateTime(k.last_used_at)}</> : "never used"}
                  </div>
                </div>
                <CancelKeyButton id={k.id} name={k.name} />
              </li>
            ))}
          </ul>
        )}
      </section>

      {cancelled.length ? (
        <section aria-labelledby="cancelled" className="mt-8">
          <h2 id="cancelled" className="text-lg font-semibold">Cancelled keys</h2>
          <ul className="mt-3 divide-y rounded-lg border bg-card text-sm text-muted-foreground">
            {cancelled.map((k) => (
              <li key={k.id} className="px-4 py-3">
                <span className="text-foreground">{k.name}</span> · <code>{k.key_prefix}...</code> · cancelled{" "}
                {k.revoked_at ? formatIstDateTime(k.revoked_at) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="mt-8 text-sm text-muted-foreground">
        If a key leaks, cancel it here at once and tell us at{" "}
        <a className="text-brand-accent underline" href="mailto:hello@pyqvault.com">hello@pyqvault.com</a>.
      </p>
    </PortalShell>
  );
}
