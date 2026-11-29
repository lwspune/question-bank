import type { Metadata } from "next";

/**
 * Metadata for /forgot-password (2026-11-29). Same reasoning as
 * src/app/login/layout.tsx: a "use client" page cannot export metadata, and a
 * form rendered on the client has no search value, so it is not indexed.
 */
export const metadata: Metadata = {
  title: "Reset your password",
  robots: { index: false, follow: true },
};

export default function ForgotPasswordLayout({ children }: { children: React.ReactNode }) {
  return children;
}
