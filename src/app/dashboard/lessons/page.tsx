import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import ClassesHeader from "@/components/homework/ClassesHeader";
import CourseChapters from "@/components/lessons/CourseChapters";
import { getSessionMember } from "@/lib/auth";
import { COURSE_COOKIE, lessonCourses, pickCourse } from "@/lib/lessons/courses";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import RememberCourse from "./RememberCourse";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Class slides", robots: { index: false } };

/** The exam, or else the name, of each batch this person can see, last changed first. The page still opens without them. */
async function batchHints(): Promise<string[]> {
  const { data, error } = await createSupabaseServerClient()
    .from("batches")
    .select("name, exam:exams(name)")
    .eq("archived", false)
    .order("updated_at", { ascending: false })
    .limit(20);
  if (error) console.error("class slides: batches", error.message);
  return ((data ?? []) as { name: string; exam: { name: string } | { name: string }[] | null }[]).map((b) => (Array.isArray(b.exam) ? b.exam[0] : b.exam)?.name ?? b.name);
}

/** Ready one-hour classes for the projector, one subject at a time. */
export default async function LessonsPage(props: { searchParams: Promise<{ course?: string | string[] }> }) {
  const member = await getSessionMember();
  if (!member) redirect("/login?next=/dashboard/lessons");

  const { course: param } = await props.searchParams;
  const asked = typeof param === "string" ? param : undefined;
  const remembered = (await cookies()).get(COURSE_COOKIE)?.value;
  const courses = lessonCourses();
  const known = courses.some((c) => c.slug === asked || c.slug === remembered);
  const course = pickCourse(courses, { asked, remembered, batches: known ? [] : await batchHints() });

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <BackToDashboard />
        <ClassesHeader active="lessons" />
        <p className="text-sm text-muted-foreground">
          Ready one-hour classes to teach from the projector. Each goes from basic to exam level and ends with homework.
        </p>
        {course.slug === asked && <RememberCourse cookie={COURSE_COOKIE} slug={course.slug} />}
        <CourseChapters courses={courses} course={course} />
      </main>
    </>
  );
}
