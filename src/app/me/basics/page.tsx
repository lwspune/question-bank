import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import { getSessionUser } from "@/lib/auth";
import { logActivityOnce } from "@/lib/activity/service";
import { surfaceViewedEvent } from "@/lib/activity/views";
import { BACK_PATH } from "@/lib/basics/back";
import { basicsCheckOn } from "@/lib/basics/check";
import { loadBackToBasics } from "@/lib/basics/checkQuery";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { istDayKey } from "@/lib/email/dueNudge";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { BackChapters } from "../BackToBasicsCard";

/** `/me/basics` (2026-12-30, 0398): every idea on this student's Back to basics list. Per student: never cached, never indexed. */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Back to basics", robots: { index: false } };

export default async function BackToBasicsPage() {
  const user = await getSessionUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(BACK_PATH)}`);
  const admin = createSupabaseAdminClient();
  if (!basicsCheckOn(await readChatSettings(admin))) redirect("/me");
  const now = new Date();
  const view = surfaceViewedEvent(user.id, "back_basics", now);
  const [chapters] = await Promise.all([
    loadBackToBasics(admin, user.id),
    logActivityOnce(createSupabaseServerClient(), user.id, { ...view, dedupeKey: `${view.dedupeKey}:list`, metadata: { ...view.metadata, action: "list" } }),
  ]);
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-2xl px-4 pb-24 pt-6 sm:px-6 sm:py-8">
        <Link
          href="/me"
          prefetch={false}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
          Home
        </Link>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Back to basics</h1>
        {chapters.length === 0 ? (
          <p className="mt-2 text-muted-foreground">
            Nothing here now. When you miss a quick question on an idea, it comes here so you can learn it.
          </p>
        ) : (
          <>
            <p className="mb-5 mt-2 text-muted-foreground">
              Ideas you missed in quick questions. Get one right on two different days and it leaves this list.
            </p>
            <div className="rounded-xl border bg-card p-4 sm:p-6">
              <BackChapters chapters={chapters} today={istDayKey(now)} />
            </div>
          </>
        )}
      </main>
    </>
  );
}
