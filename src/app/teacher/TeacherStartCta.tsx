"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useViewerSession } from "@/lib/viewer/useViewerSession";
import { teacherAuthNext } from "@/lib/sites/teacher";

/** The home's call to action, read in the browser so the page stays cached. */
export default function TeacherStartCta() {
  const { session, loading } = useViewerSession();
  if (loading) return <div className="h-10 w-56 rounded-md bg-muted/60" aria-hidden />;
  if (session) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild>
          <Link href="/browse">Make a paper</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/papers">My papers</Link>
        </Button>
      </div>
    );
  }
  // A new account goes straight to the builder.
  const next = encodeURIComponent(teacherAuthNext("/browse"));
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button asChild>
        <Link href={`/signup?next=${next}`}>Create a free teacher account</Link>
      </Button>
      <Button asChild variant="outline">
        <Link href={`/login?next=${encodeURIComponent(teacherAuthNext("/"))}`}>Sign in</Link>
      </Button>
    </div>
  );
}
