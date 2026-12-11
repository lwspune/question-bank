import Link from "next/link";
import type { ReactNode } from "react";
import { Database } from "lucide-react";
import { cn } from "@/lib/utils";
import SignOutButton from "./SignOutButton";

/**
 * The portal's frame: its own header (not PYQ Vault's student AppHeader: a
 * partner's staff never need the bank, notes or mocks), the nav for a partner
 * login, and the page. Links are the data host's own addresses.
 */
export type PortalTab = "overview" | "keys" | "changes" | "reports" | "docs";

const NAV: { tab: PortalTab; href: string; label: string }[] = [
  { tab: "overview", href: "/", label: "Overview" },
  { tab: "keys", href: "/keys", label: "API keys" },
  { tab: "changes", href: "/changes", label: "Changes" },
  { tab: "reports", href: "/reports", label: "Reports" },
  { tab: "docs", href: "/docs", label: "Docs" },
];

export default function PortalShell({
  active,
  signedIn,
  member,
  children,
}: {
  active: PortalTab | null;
  /** Show Sign out. */
  signedIn: boolean;
  /** Show the signed-in pages in the nav (a partner login). */
  member: boolean;
  children: ReactNode;
}) {
  const nav = member ? NAV : NAV.filter((n) => n.tab === "docs");
  return (
    <>
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-8">
          <Link
            href={member ? "/" : "/docs"}
            className="flex items-center gap-2 rounded-md text-[15px] font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Database className="h-5 w-5 text-brand-accent" aria-hidden />
            PYQ Vault Data
          </Link>
          <nav aria-label="Portal" className="order-3 flex w-full gap-1 overflow-x-auto sm:order-none sm:w-auto">
            {nav.map((n) => (
              <Link
                key={n.tab}
                href={n.href}
                aria-current={active === n.tab ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-md px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active === n.tab ? "bg-brand/10 font-medium text-brand-accent" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto">
            {signedIn ? (
              <SignOutButton />
            ) : (
              <Link href="/login" className="rounded-md px-3 py-1.5 text-sm font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Sign in
              </Link>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8">{children}</main>
    </>
  );
}

/** A signed-in account with no company behind it. */
export function NoAccess({ email }: { email: string | null }) {
  return (
    <div className="rounded-lg border bg-card p-6">
      <h1 className="text-xl font-semibold">This account has no data access</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {email ? <>You are signed in as {email}. </> : null}
        It is not linked to a company with a data licence. If it should be, write to{" "}
        <a className="text-brand-accent underline" href="mailto:hello@pyqvault.com">hello@pyqvault.com</a>.
      </p>
    </div>
  );
}
