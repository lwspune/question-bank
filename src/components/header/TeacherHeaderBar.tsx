"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BadgeIndianRupee, FilePlus2, Files, LogOut, Settings, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { teacherAuthNext } from "@/lib/sites/teacher";

/**
 * The header on the teacher site, createquestionpaper.pyqvault.com
 * (TEACHER_SITE_SPEC.md): the brand and sign-in. No student surface appears
 * here (no exam tabs, no V, no pass badge).
 */
export default function TeacherHeaderBar({
  email,
  sessionLoading,
}: {
  email: string | null;
  sessionLoading: boolean;
}) {
  const pathname = usePathname() ?? "/";
  // Back to this page after sign-in, through the teacher /welcome. On the
  // teacher host its own pages are served at the root, so /teacher/x is /x.
  const here = pathname.startsWith("/teacher") ? pathname.slice("/teacher".length) || "/" : pathname;
  const signInHref = `/login?next=${encodeURIComponent(teacherAuthNext(here === "/login" || here === "/signup" ? "/" : here))}`;

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/mark-96.png" alt="" aria-hidden width={24} height={24} className="h-6 w-6 shrink-0" />
          <span>PYQ Vault</span>
          <span className="rounded border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            For teachers
          </span>
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          {sessionLoading ? (
            <div className="h-9 w-9 shrink-0 rounded-full bg-muted/60" aria-hidden />
          ) : email ? (
            <TeacherAccountLinks email={email} />
          ) : (
            <Button asChild variant="outline" size="sm">
              <Link href={signInHref}>Sign in</Link>
            </Button>
          )}
        </div>
      </div>
      <nav aria-label="Teacher site" className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6">
        {NAV.map((item) => {
          const active = here === item.href || here.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm sm:px-3 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active ? "bg-brand text-brand-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <item.icon className="hidden h-4 w-4 sm:block" aria-hidden />
              {/* A phone fits four tabs only with the short names (390 px). */}
              <span className="sm:hidden">{item.short}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

/** The teacher site's own pages (Phase 2): served at the root of the teacher host. */
const NAV = [
  { href: "/browse", label: "Make a paper", short: "Make paper", icon: FilePlus2 },
  { href: "/papers", label: "My papers", short: "My papers", icon: Files },
  { href: "/settings", label: "Name and logo", short: "Logo", icon: Settings },
  { href: "/pricing", label: "Teacher Plan", short: "Plan", icon: BadgeIndianRupee },
] as const;

function TeacherAccountLinks({ email }: { email: string }) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function onSignOut() {
    setSigningOut(true);
    try {
      await createSupabaseBrowserClient().auth.signOut();
      toast.success("Signed out");
      router.replace("/");
      router.refresh();
    } catch (err) {
      setSigningOut(false);
      toast.error(err instanceof Error ? err.message : "Sign-out failed");
    }
  }

  return (
    <>
      {/* The student /account page is not a teacher's: name, logo and plan are their own pages. */}
      <span className="hidden max-w-[16rem] items-center gap-1.5 truncate text-sm text-muted-foreground sm:flex" title={email}>
        <User className="h-4 w-4 shrink-0" aria-hidden />
        <span className="truncate">{email}</span>
      </span>
      <Button variant="ghost" size="sm" onClick={onSignOut} disabled={signingOut} aria-label="Sign out">
        <LogOut className="h-4 w-4" aria-hidden />
        <span className="hidden sm:inline">Sign out</span>
      </Button>
    </>
  );
}
