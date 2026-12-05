import { cookies, headers } from "next/headers";
import type { Metadata } from "next";
import { sessionPaperFree } from "@/lib/export/freeDownloadSession";
import { readCountry } from "@/lib/acquisition/country";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { TEACHER_ORIGIN } from "@/lib/sites/teacher";
import { getTeacherViewer } from "@/lib/teacher/viewer";
import renderBrowse from "@/app/browse/renderBrowse";

/**
 * The teacher site's paper builder, served at createquestionpaper.pyqvault.com/browse
 * (TEACHER_SITE_SPEC.md Phase 2, owner 2026-12-05: "keep the /browse view"):
 * the same filters and questions as www's /browse, rendered as a teacher's
 * tool by renderBrowse's `teacher` variant. Kept out of search until launch.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Make a question paper",
  description: "Pick real past-year questions by exam, chapter, difficulty and year, and download the paper with its answer key.",
  robots: { index: false, follow: false },
  alternates: { canonical: `${TEACHER_ORIGIN}/browse` },
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function TeacherBrowsePage(props: PageProps) {
  const searchParams = await props.searchParams;
  const viewer = await getTeacherViewer();
  const requestHeaders = await headers();
  return renderBrowse({
    searchParams,
    identity: viewer.identity,
    host: requestHeaders.get("host"),
    country: readCountry(requestHeaders),
    qbExam: (await cookies()).get("qb_exam")?.value,
    supabase: createSupabaseServerClient(),
    // On the teacher site the plan that unlocks downloads is the Teacher Plan.
    hasDownloadPass: viewer.hasPlan && !viewer.identity.isStaff,
    paperFree: viewer.identity.isSignedIn ? sessionPaperFree : null,
    teacher: { isTeacher: viewer.isTeacher },
  });
}
