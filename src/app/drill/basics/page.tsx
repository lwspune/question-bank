import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import PremiumLimitCard from "@/components/premium/PremiumLimitCard";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logActivityOnce } from "@/lib/activity/service";
import { surfaceViewedEvent } from "@/lib/activity/views";
import { paywallEvent } from "@/lib/activity/clientEvents";
import { conceptNotesHref, getBasicsPlan } from "@/lib/basics/service";
import { premiumPassCta } from "@/lib/billing/premiumLimits";
import { loadOwnPool } from "@/lib/drill/compose";
import { drillChapterHref } from "@/lib/drill/from";
import { getOwnAllowance, serveMissed } from "@/lib/drill/service";
import { isIntlHost } from "@/lib/sites/intl";
import BasicsRunner from "./BasicsRunner";

/**
 * `/drill/basics?chapter=<id>` (2026-12-29): the basics behind this student's
 * mistakes in one chapter, then one of the questions they missed (lib/basics).
 * Reached from the chapter's page in Fix your mistakes. With no set to offer
 * (all known, nothing waiting, no step-by-step solutions) it is the chapter's
 * ordinary drill. Per student: never cached, never indexed.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Practise the basics",
  robots: { index: false },
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function BasicsPage(props: { searchParams: Promise<{ chapter?: string | string[] }> }) {
  const { chapter } = await props.searchParams;
  const chapterId = typeof chapter === "string" && UUID_RE.test(chapter) ? chapter.toLowerCase() : null;
  if (!chapterId) redirect("/review");
  const user = await getSessionUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/drill/basics?chapter=${chapterId}`)}`);

  const db = createSupabaseServerClient();
  const now = new Date();
  const intl = isIntlHost((await headers()).get("host"));
  const [pool, allowance] = await Promise.all([loadOwnPool(db, user.id, now, intl), getOwnAllowance(db, user.id, now, intl)]);
  const plan = await getBasicsPlan(user.id, chapterId, pool.drillable, now);
  if (!plan) redirect(drillChapterHref("basics", chapterId));

  const waiting = pool.drillable.filter((q) => q.chapterId === chapterId);
  const locked = allowance.kind === "locked";
  const view = surfaceViewedEvent(user.id, "basics", now, chapterId);
  const [final, pass] = await Promise.all([
    serveMissed(db, plan.finalQuestionId, now),
    locked ? premiumPassCta("pyqvault", null) : Promise.resolve(null),
    logActivityOnce(db, user.id, {
      ...view,
      dedupeKey: `${view.dedupeKey}:open:${chapterId}`,
      metadata: {
        ...view.metadata,
        action: "open",
        chapterId,
        questionId: plan.finalQuestionId,
        basics: plan.basics.length,
        own: plan.basics.filter((b) => b.behind.length > 0).length,
      },
    }),
  ]);
  if (locked) await logActivityOnce(db, user.id, paywallEvent("shown", "drill", pass?.urlKey, { userId: user.id, now }));

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-2xl px-4 pb-24 pt-6 sm:px-6 sm:py-8">
        <Link
          href={`/review?chapter=${chapterId}`}
          prefetch={false}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
          {waiting[0].chapter}
        </Link>
        <h1 className="sr-only">Practise the basics: {waiting[0].chapter}</h1>
        <BasicsRunner
          chapterId={chapterId}
          basics={plan.basics}
          notes={Object.fromEntries(plan.basics.map((b) => [b.checkId, conceptNotesHref(b.concept)]))}
          final={locked ? null : final}
          waiting={waiting.length}
          supabaseUrl={process.env.NEXT_PUBLIC_SUPABASE_URL!}
          limitCard={
            allowance.kind === "locked" ? (
              <PremiumLimitCard
                title={`You've done today's ${allowance.limit} free questions`}
                body={`The question you missed is saved, and more come back free tomorrow. ${
                  pass
                    ? `The ${pass.label} gives you unlimited Fix your mistakes for ${pass.length}.`
                    : "A pass gives you unlimited Fix your mistakes."
                }`}
                pass={pass}
                returnTo={`/drill/basics?chapter=${chapterId}`}
              />
            ) : null
          }
        />
      </main>
    </>
  );
}
