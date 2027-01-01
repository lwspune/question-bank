import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import { getSessionSuperadmin } from "@/lib/auth";
import { courseName } from "@/lib/learn/courseName";
import { listCourses } from "@/lib/learn/query";
import { listVideoLessons, type VideoLesson } from "@/lib/learn/videoServer";
import LearnVideosClient from "./LearnVideosClient";

export const dynamic = "force-dynamic";

/** The pilot (owner, 2027-01-01). */
const FIRST_COURSE = "mh-hsc-12-maths";

/**
 * /dashboard/learn-videos: upload a lesson's video and it replaces the lesson's slides at once
 * (migration 0409); remove it and the slides return. Superadmin only.
 */
export default async function LearnVideosPage(props: { searchParams: Promise<{ course?: string }> }) {
  if (!(await getSessionSuperadmin())) redirect("/browse");
  const { course: asked } = await props.searchParams;

  let courses: { slug: string; name: string }[] = [];
  let lessons: VideoLesson[] = [];
  let course = FIRST_COURSE;
  let failed = false;
  try {
    courses = (await listCourses()).map((c) => ({ slug: c.slug, name: courseName(c) })).sort((a, b) => a.name.localeCompare(b.name));
    course = [asked, FIRST_COURSE, courses[0]?.slug].find((s) => courses.some((c) => c.slug === s)) ?? FIRST_COURSE;
    lessons = await listVideoLessons(course);
  } catch (e) {
    console.error("dashboard learn-videos: reading the lessons failed", e);
    failed = true;
  }

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <BackToDashboard />
        <h1 className="text-2xl font-semibold tracking-tight">Lesson videos</h1>
        {failed ? (
          <p className="rounded-xl border border-destructive/40 bg-card p-4 text-sm text-destructive">The lessons did not load. Reload the page to try again.</p>
        ) : (
          // A new course starts with no files chosen.
          <LearnVideosClient key={course} course={course} courses={courses} lessons={lessons} />
        )}
      </main>
    </>
  );
}
