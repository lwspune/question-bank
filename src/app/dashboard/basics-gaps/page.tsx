import Link from "next/link";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import { getSessionSuperadmin } from "@/lib/auth";
import { loadIdeaNames } from "@/lib/basics/checkQuery";
import { buildGaps, GAP_DAYS, type Gaps, type LessonGap } from "@/lib/basics/gaps";
import { conceptNotesHref } from "@/lib/basics/service";
import { loadLiveLessons, loadMisses } from "@/lib/basics/teachQuery";
import { lessonHref } from "@/lib/learn/links";
import { videoFileName } from "@/lib/learn/video";
import { createTypedAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const SHOWN = 30;
const LINK = "font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded";
const WHY: Record<LessonGap["why"], string> = {
  nothing: "No lesson and no note",
  no_lesson: "No lesson covers it",
  not_matched: "Not matched to a lesson yet",
};
const students = (n: number) => `${n} ${n === 1 ? "student" : "students"}`;

async function readGaps(): Promise<Gaps> {
  const db = createTypedAdminClient();
  const misses = await loadMisses(db, new Date(Date.now() - GAP_DAYS * 86_400_000).toISOString());
  const concepts = [...new Set(misses.map((m) => m.concept))];
  const [names, live] = await Promise.all([loadIdeaNames(db, concepts), loadLiveLessons(db, concepts)]);
  return buildGaps(misses, names, live, (c) => conceptNotesHref(c) !== null);
}

/**
 * /dashboard/basics-gaps (owner, 2027-01-02): what Back to basics is missing, the ideas
 * students miss most first: which lesson to make a video of next, and the ideas no Learn
 * lesson covers (lib/basics/gaps). Read from every student's misses, so superadmin only.
 */
export default async function BasicsGapsPage(props: { searchParams: Promise<{ all?: string }> }) {
  if (!(await getSessionSuperadmin())) redirect("/browse");
  const all = (await props.searchParams).all === "1";
  let gaps: Gaps | null = null;
  try {
    gaps = await readGaps();
  } catch (e) {
    console.error("dashboard basics-gaps: reading failed", e);
  }
  const cut = <T,>(rows: T[]) => (all ? rows : rows.slice(0, SHOWN));
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
        <BackToDashboard />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Missing videos and lessons</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            From the quick questions students got wrong in the last {GAP_DAYS} days. Staff are left out.
          </p>
        </div>
        {!gaps ? (
          <p className="rounded-xl border border-destructive/40 bg-card p-4 text-sm text-destructive">The list did not load. Reload the page to try again.</p>
        ) : (
          <>
            <section aria-labelledby="videos-heading">
              <h2 id="videos-heading" className="text-lg font-semibold">
                Videos to make next ({gaps.videos.length})
              </h2>
              <p className="mb-3 text-sm text-muted-foreground">
                Lessons without a video, by how many students missed an idea they teach. {gaps.withVideo} of these lessons already have one.
              </p>
              <ol className="divide-y rounded-xl border bg-card">
                {cut(gaps.videos).map((v) => (
                  <li key={v.key} className="flex items-start justify-between gap-4 p-4">
                    <div className="min-w-0">
                      <Link href={lessonHref(v.target.chapter, v.target.concept, { course: v.target.course })} prefetch={false} className={LINK}>
                        {v.title}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {v.ideas[0].chapter} · {v.ideas[0].place}
                      </p>
                      <p className="mt-1 text-sm">{v.ideas.map((i) => i.name).join("; ")}</p>
                      <p className="mt-1 break-all font-mono text-xs text-muted-foreground">{videoFileName({ chapter: v.target.chapter, slug: v.target.concept })}</p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold tabular-nums">{students(v.students)}</p>
                  </li>
                ))}
                {gaps.videos.length === 0 && <li className="p-4 text-sm text-muted-foreground">Every lesson here has its video.</li>}
              </ol>
            </section>
            <section aria-labelledby="lessons-heading">
              <h2 id="lessons-heading" className="text-lg font-semibold">
                Ideas with no lesson ({gaps.noLesson.length})
              </h2>
              <p className="mb-3 text-sm text-muted-foreground">Students get our short note for these.</p>
              <ol className="divide-y rounded-xl border bg-card">
                {cut(gaps.noLesson).map((i) => (
                  <li key={i.concept} className="flex items-start justify-between gap-4 p-4">
                    <div className="min-w-0">
                      <p className="font-medium">{i.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {i.chapter} · {i.place}
                      </p>
                      <p className="mt-1 text-sm">{WHY[i.why]}</p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold tabular-nums">{students(i.students)}</p>
                  </li>
                ))}
                {gaps.noLesson.length === 0 && <li className="p-4 text-sm text-muted-foreground">Every missed idea has a lesson.</li>}
              </ol>
            </section>
            {!all && (gaps.videos.length > SHOWN || gaps.noLesson.length > SHOWN) && (
              <Link href="/dashboard/basics-gaps?all=1" prefetch={false} className={`inline-flex min-h-11 items-center text-sm ${LINK}`}>
                Show all
              </Link>
            )}
          </>
        )}
      </main>
    </>
  );
}
