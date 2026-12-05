import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { Check } from "lucide-react";
import TeacherHeader from "@/components/header/TeacherHeader";
import TeacherFooter from "@/components/footer/TeacherFooter";
import { Button } from "@/components/ui/button";
import { formatPrice, teacherSitePlan } from "@/lib/billing/plans";
import { listActivePlansCached } from "@/lib/billing/plansQuery";
import { readCountry } from "@/lib/acquisition/country";
import { TEACHER_ORIGIN, teacherAuthNext } from "@/lib/sites/teacher";
import { getTeacherViewer } from "@/lib/teacher/viewer";
import { teacherIndexing } from "@/lib/teacher/landing";
import BuyTeacherPlan from "./BuyTeacherPlan";

/**
 * The Teacher Plan (createquestionpaper.pyqvault.com/pricing, TEACHER_SITE_SPEC.md
 * Phase 2): the one plan the teacher site sells (scope `teacher`). Its price,
 * length and words are DATA in public.plans, edited at /dashboard/pricing;
 * this page shows whatever the active plan says, or "opens soon" when none is
 * on sale. www's /pricing never shows it (TEACHER_SITE_SPEC: firstOffer).
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Teacher Plan",
  alternates: { canonical: `${TEACHER_ORIGIN}/pricing` },
  ...teacherIndexing(),
};

export default async function TeacherPricingPage() {
  const [viewer, plans, head] = await Promise.all([getTeacherViewer(), listActivePlansCached(), headers()]);
  // At the buyer's country price, the one the order route will charge.
  const plan = teacherSitePlan(plans, readCountry(head));

  return (
    <>
      <TeacherHeader />
      <main className="mx-auto max-w-xl px-4 pb-16 pt-8 sm:px-6">
        <h1 className="text-2xl font-bold tracking-tight">Teacher Plan</h1>
        {!plan ? (
          <p className="mt-4 rounded-xl border bg-card p-6 text-sm">
            The Teacher Plan opens soon. Until then, every teacher account can download one paper and its answer key
            free.
          </p>
        ) : (
          <section className="mt-6 rounded-2xl border bg-card p-6 shadow-sm" aria-labelledby="teacher-plan-name">
            <h2 id="teacher-plan-name" className="text-lg font-semibold">
              {plan.label}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{plan.blurb}</p>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="stat-gradient text-3xl font-bold tabular-nums">{formatPrice(plan.amountPaise, plan.currency)}</span>
              <span className="text-sm text-muted-foreground">
                {plan.durationDays === 365 ? "for a year" : plan.durationDays ? `for ${plan.durationDays} days` : "once"}
              </span>
            </p>
            {plan.perks.length > 0 && (
              <ul className="mt-4 space-y-2 text-sm">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
                    {perk}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6">
              {viewer.hasPlan ? (
                <p className="rounded-lg border bg-muted/40 p-3 text-sm font-medium">
                  Your Teacher Plan is active.{" "}
                  <Link href="/browse" className="text-brand-accent underline-offset-4 hover:underline">
                    Make a paper
                  </Link>
                </p>
              ) : !viewer.identity.isSignedIn ? (
                <Button asChild size="lg">
                  <Link href={`/login?next=${encodeURIComponent(teacherAuthNext("/pricing"))}`}>Sign in to buy</Link>
                </Button>
              ) : (
                <BuyTeacherPlan planId={plan.id} price={formatPrice(plan.amountPaise, plan.currency)} />
              )}
            </div>
          </section>
        )}
      </main>
      <TeacherFooter />
    </>
  );
}
