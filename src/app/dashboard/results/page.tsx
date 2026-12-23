import { redirect } from "next/navigation";
import { getSessionSuperadmin } from "@/lib/auth";
import AppHeader from "@/components/AppHeader";
import { listResultsForReview, type ReviewAnnouncement } from "@/lib/results/admin";
import ResultsReviewClient from "./ResultsReviewClient";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { loadResultInputs } from "@/lib/results/autoRun";
import { jobOutlook, planResultOpenings } from "@/lib/results/auto";
import { istDayKey } from "@/lib/email/dueNudge";
import { getExamBySlug } from "@/lib/exam/examContext";

export const dynamic = "force-dynamic";

/**
 * /dashboard/results: what students answered after each result, and the names
 * waiting to go on /results (migration 0149). Superadmin only: it reads every
 * student's answer through the service role.
 */
export default async function ResultsReviewPage() {
  if (!(await getSessionSuperadmin())) redirect("/browse");

  let announcements: ReviewAnnouncement[] = [];
  let loadError: string | null = null;
  try {
    announcements = await listResultsForReview();
  } catch (e) {
    loadError = e instanceof Error ? e.message : "Could not load results.";
  }

  // What the daily job (scripts/results/auto.ts, 0375) will do: the same plan it makes.
  let outlook: ReturnType<typeof jobOutlook> | null = null;
  try {
    const inputs = await loadResultInputs(createSupabaseAdminClient());
    outlook = jobOutlook(planResultOpenings({ ...inputs, today: istDayKey(new Date()) }));
  } catch (e) {
    console.error("results job outlook", e instanceof Error ? e.message : e);
  }
  const examName = (slug: string) => getExamBySlug(slug)?.displayName ?? slug;

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-4xl space-y-6 px-6 py-8">
        <BackToDashboard />
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">Student results</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Students who chose an exam are asked on their home page whether they cleared it. A name goes on
            /results only when you publish it here. A daily job opens each exam&apos;s question once its result
            is usually out (OPERATIONS.md, &ldquo;Student results&rdquo;).
          </p>
        </header>
        {outlook && (
          <section aria-labelledby="results-job" className="rounded-xl border bg-card p-4 sm:p-5">
            <h2 id="results-job" className="font-semibold text-foreground">
              The daily job
            </h2>
            {outlook.needLine.length > 0 && (
              <div className="mt-3">
                <h3 className="text-sm font-medium text-foreground">Waiting for your score line</h3>
                <p className="text-xs text-muted-foreground">
                  Ranked exams are asked &ldquo;Did you score &hellip;?&rdquo; only once their line is set in
                  src/lib/results/auto.ts.
                </p>
                <ul className="mt-2 space-y-1 text-sm">
                  {outlook.needLine.map((r) => (
                    <li key={`${r.exam}-${r.sitting}`}>
                      {r.sitting} <span className="text-muted-foreground">({examName(r.exam)}, due {r.dueOn})</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mt-3">
              <h3 className="text-sm font-medium text-foreground">Opens next</h3>
              {outlook.comingUp.length === 0 ? (
                <p className="text-sm text-muted-foreground">Nothing in the exam calendar is due.</p>
              ) : (
                <ul className="mt-2 space-y-1 text-sm">
                  {outlook.comingUp.slice(0, 8).map((r) => (
                    <li key={`${r.exam}-${r.sitting}`}>
                      {r.dueOn}: {r.sitting}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {outlook.noRule.length > 0 && (
              <p className="mt-3 text-xs text-muted-foreground">
                No result rule yet, so never asked: {outlook.noRule.map((r) => r.sitting).join(", ")}.
              </p>
            )}
          </section>
        )}
        {loadError ? (
          <p className="rounded-xl border border-destructive/40 bg-card p-4 text-sm text-destructive">{loadError}</p>
        ) : (
          <ResultsReviewClient announcements={announcements} />
        )}
      </main>
    </>
  );
}
