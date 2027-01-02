import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import JoinTerms from "@/components/batches/JoinTerms";
import { Button } from "@/components/ui/button";
import JoinClass from "@/app/join/[code]/JoinClass";
import NotNow from "./NotNow";
import { getSessionUser } from "@/lib/auth";
import { readAppClass } from "@/lib/batches/invitesAdmin";
import { APP_CLASS, APP_HOME, APP_JOIN_SKIP_COOKIE, appStartPath, appStartView } from "@/lib/institute/appStart";

/**
 * /app/open/<slug>: the first page of an institute's Android app
 * (lib/institute/appStart). Asks once to join the institute, else Home. It is
 * read on every launch, so a failed read opens Home rather than an error.
 */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Welcome", robots: { index: false, follow: false } };

async function readTarget(slug: string, userId: string | null) {
  if (!Object.hasOwn(APP_CLASS, slug)) return null;
  try {
    return await readAppClass(APP_CLASS[slug], userId);
  } catch (err) {
    console.error("app start: class not read", err);
    return null;
  }
}

export default async function AppOpenPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const [user, jar] = await Promise.all([getSessionUser().catch(() => null), cookies()]);
  const target = await readTarget(slug, user?.id ?? null);
  const view = appStartView({ target, signedIn: !!user, skipped: jar.has(APP_JOIN_SKIP_COOKIE) });
  if (!target || view === "home") redirect(APP_HOME);
  const next = encodeURIComponent(appStartPath(slug));

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-xl px-4 py-8 sm:px-6">
        <section className="rounded-lg border bg-card p-6">
          <h1 className="break-words text-xl font-semibold">
            {user ? `Join ${target.orgName}` : `Welcome, ${target.orgName} students`}
          </h1>
          <JoinTerms orgName={target.orgName} />
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            {user ? (
              <>
                <JoinClass code={target.code} next={APP_HOME} label={`Join ${target.orgName}`} />
                <NotNow />
              </>
            ) : (
              <>
                <Button asChild variant="brand" className="h-11">
                  <Link href={`/signup?next=${next}`}>Sign up free to join</Link>
                </Button>
                <Button asChild variant="outline" className="h-11">
                  <Link href={`/login?next=${next}`}>I have an account</Link>
                </Button>
              </>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
