import type { Metadata } from "next";

/**
 * The partner portal (data.pyqvault.com, 2026-12-11, Phase 4). Served at the
 * data host's root by the middleware (lib/sites/data.ts); www's /data pages
 * 308 there. Nothing here is for search (robots.txt closes the host too).
 */
export const metadata: Metadata = {
  title: { default: "PYQ Vault Data", template: "%s · PYQ Vault Data" },
  robots: { index: false, follow: false },
};

export default function DataPortalLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-background">{children}</div>;
}
