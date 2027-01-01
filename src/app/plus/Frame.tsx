import type { ReactNode } from "react";
import Link from "next/link";
import { FromTop } from "./parts";

/** V+'s own full-screen page: no site header, one way out. */
export default function Frame({ place, at, back = "/me", children }: { place: ReactNode; /** Which step this is: a new one starts at its top. */ at: string; /** Where its one link goes. */ back?: string; children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <FromTop key={at} />
      <header className="sticky top-0 z-10 border-b bg-background">
        <div className="mx-auto flex h-14 max-w-2xl items-center justify-between gap-3 px-4 sm:px-6">
          <p className="flex min-w-0 items-baseline gap-2">
            <span className="text-lg font-bold tracking-tight">V+</span>
            <span className="truncate text-sm text-muted-foreground">{place}</span>
          </p>
          <Link
            href={back}
            prefetch={false}
            className="inline-flex min-h-11 shrink-0 items-center rounded-lg px-2 text-sm font-semibold text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {back === "/me" ? "Leave" : "Back"}
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-2xl space-y-4 px-4 pb-24 pt-6 sm:px-6">{children}</main>
    </div>
  );
}
