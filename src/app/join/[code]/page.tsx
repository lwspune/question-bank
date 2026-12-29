import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { getSessionUser } from "@/lib/auth";
import { readJoinTarget } from "@/lib/batches/invitesAdmin";
import { joinPath } from "@/lib/batches/joinLink";
import { normalizeJoinCode } from "@/lib/batches/joinCode";
import JoinClass from "./JoinClass";

/**
 * /join/<code>: the link a teacher shares so students join their batch
 * (codes: migration 0085; the link: 0396). It names the institute and says what
 * joining shows the teacher BEFORE the button, as the account page does. One
 * page per class, so never indexed.
 */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Join your class", robots: { index: false, follow: false } };

export default async function JoinPage(props: { params: Promise<{ code: string }> }) {
  const { code: raw } = await props.params;
  const code = normalizeJoinCode(raw);
  if (!code) notFound();
  const [target, user] = await Promise.all([readJoinTarget(code), getSessionUser().catch(() => null)]);
  if (!target) notFound();
  const next = encodeURIComponent(joinPath(code));

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-xl px-4 py-8 sm:px-6">
        <section className="rounded-lg border bg-card p-6">
          <h1 className="break-words text-xl font-semibold">Join {target.batchName}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{target.orgName}</p>
          {target.open ? (
            <>
              <p className="mt-4 text-sm">
                Your teacher sets homework here and you get your marks as soon as you hand it in. It&apos;s free.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Teachers at {target.orgName} will see your homework, mock test results and progress. You can leave at any
                time from your account page.
              </p>
              <div className="mt-6">
                {user ? (
                  <JoinClass code={code} />
                ) : (
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button asChild variant="brand" className="h-11">
                      <Link href={`/signup?next=${next}`}>Sign up free to join</Link>
                    </Button>
                    <Button asChild variant="outline" className="h-11">
                      <Link href={`/login?next=${next}`}>I have an account</Link>
                    </Button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm">This class isn&apos;t taking new students right now. Ask your teacher.</p>
          )}
        </section>
      </main>
    </>
  );
}
