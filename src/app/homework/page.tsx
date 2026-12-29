import type { Metadata } from "next";
import GuideShell from "@/app/guide/_components/GuideShell";
import GuideHero from "@/app/guide/_components/GuideHero";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { listPublishedPlans } from "@/lib/homework/query";
import { homeworkSideNav, wwwPlans } from "@/lib/homework/chapters";
import { hubExamGroups } from "@/lib/homework/hub";
import HubExamGroups from "./_components/HubExamGroups";
import { MOST_ASKED } from "@/lib/homework/links";
import { canonicalFor } from "@/lib/sites/intl";

// Plans change only when the plan builder runs; a day is plenty.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Most Asked PYQs: Top 10 by Chapter and Daily Homework",
  description:
    "The past exam questions asked most often: each chapter's Top 10 PYQs, and daily homework of five questions, to do on screen or hand out as a Word or PDF file.",
  alternates: { canonical: canonicalFor("/homework") },
};

/**
 * Every published homework plan (2026-10-09), grouped by exam since the
 * Homework tab opens here for a visitor with no exam chosen (2026-11-04). A
 * cached page: nothing on it depends on who is looking; the download boxes on
 * each plan ask the browser.
 */
export default async function HomeworkIndex() {
  // www lists its own exams; an intl exam's plans are on intl (2026-11-17).
  const plans = wwwPlans(await listPublishedPlans(createSupabaseAnonClient()));

  return (
    <GuideShell
      wide
      guideTitle={MOST_ASKED}
      sideNavLabel="Exams"
      sideNav={homeworkSideNav(plans)} mineFirst
      breadcrumbs={[{ label: MOST_ASKED }]}
    >
      <GuideHero
        eyebrow={MOST_ASKED}
        title="Most asked PYQs"
        subtitle="The past exam questions asked most often. Each subject has the Top 10 PYQs of every chapter, and daily homework: five questions a day, the most asked first."
      />

      {plans.length === 0 ? (
        <p className="mt-8 rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
          Most asked PYQs are coming soon. Check back shortly.
        </p>
      ) : (
        <HubExamGroups groups={hubExamGroups(plans)} />
      )}
    </GuideShell>
  );
}
