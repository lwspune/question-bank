import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuideShell from "@/app/guide/_components/GuideShell";
import GuideHero from "@/app/guide/_components/GuideHero";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { EXAM_REGISTRY } from "@/lib/exam/examContext";
import { homeworkDownloads } from "@/lib/homework/display";
import { getPlanLinks, listPublishedPlans } from "@/lib/homework/query";
import { examPlanRows, homeworkSideNav } from "@/lib/homework/chapters";
import { examHomeworkPageHref, HOMEWORK_HUB, MOST_ASKED } from "@/lib/homework/links";
import PlanCard from "../../_components/PlanCard";
import { canonicalFor } from "@/lib/sites/intl";

type Params = { examSlug: string };

/**
 * One exam's homework (2026-11-04): where the Homework tab goes once a student
 * has chosen an exam. Lists that exam's plans, or says its homework is coming
 * and links every plan, so the tab never lands on an empty page. Rendered on
 * first visit and cached for a day, never built ahead: a build reads production.
 */
export const revalidate = 86400;

export function generateStaticParams(): Params[] {
  return [];
}

function examFor(slug: string) {
  // Every exam, intl ones too (IMAT, 2026-11-17): the middleware keeps an intl
  // exam's page on the intl host.
  return EXAM_REGISTRY.find((e) => e.slug === slug) ?? null;
}

export async function generateMetadata(props: { params: Promise<Params> }): Promise<Metadata> {
  const params = await props.params;
  const exam = examFor(params.examSlug);
  if (!exam) return { title: MOST_ASKED };
  return {
    title: `${exam.displayName} Most Asked PYQs: Top 10 by Chapter and Daily Homework`,
    description: `The ${exam.displayName} past questions asked most often: the Top 10 PYQs of every chapter, and daily homework, five questions a day, the most asked first.`,
    alternates: { canonical: canonicalFor(examHomeworkPageHref(exam.slug)) },
  };
}

export default async function HomeworkExamPage(props: { params: Promise<Params> }) {
  const params = await props.params;
  const exam = examFor(params.examSlug);
  if (!exam) notFound();
  const plans = await listPublishedPlans(createSupabaseAnonClient(), { examName: exam.examName });
  // The side menu lists every exam and this one's plans; a failed read falls back to the plans read above.
  const links = await getPlanLinks().catch(() => []);

  return (
    <GuideShell
      wide
      guideTitle={MOST_ASKED}
      sideNavLabel="Exams"
      sideNav={homeworkSideNav(links.length ? links : plans, exam.examName)}
      mineFirst
      landingHref={HOMEWORK_HUB}
      breadcrumbs={[{ href: HOMEWORK_HUB, label: MOST_ASKED }, { label: exam.displayName }]}
    >
      <GuideHero
        eyebrow={MOST_ASKED}
        title={`${exam.displayName} most asked PYQs`}
        subtitle={
          plans.length
            ? `The Top 10 PYQs of every chapter, and daily homework: five questions a day, the most asked first. ${homeworkDownloads(exam.examName) ? "Do them here or download the day." : "Do them here, with the answers one tap away."}`
            : undefined
        }
      />

      {plans.length === 0 ? (
        <p className="mt-8 rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
          Most asked PYQs for {exam.displayName} are coming soon.{" "}
          <Link href={HOMEWORK_HUB} className="font-medium text-brand-accent underline underline-offset-2">
            See every exam
          </Link>
        </p>
      ) : (
        <>
          <ul className="mt-8 max-sm:divide-y max-sm:overflow-hidden max-sm:rounded-lg max-sm:border max-sm:bg-card sm:grid sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
            {examPlanRows(plans, exam.displayName).map(({ plan, label }) => (
              <li key={plan.slug}>
                <PlanCard plan={plan} phoneLabel={label} rowOnPhone />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Preparing for another exam?{" "}
            <Link href={HOMEWORK_HUB} className="font-medium text-brand-accent underline underline-offset-2">
              See all homework plans
            </Link>
          </p>
        </>
      )}
    </GuideShell>
  );
}
