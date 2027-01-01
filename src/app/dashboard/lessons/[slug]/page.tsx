import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import SessionPlan from "@/components/lessons/SessionPlan";
import { getSessionMember } from "@/lib/auth";
import { courseHref } from "@/lib/lessons/courses";
import { findSession } from "@/lib/lessons/registry";
import { loadLessonQuestions } from "@/lib/lessons/questions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Class slides", robots: { index: false } };

export default async function LessonSessionPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const member = await getSessionMember();
  if (!member) redirect(`/login?next=/dashboard/lessons/${encodeURIComponent(slug)}`);
  const session = findSession(slug);
  if (!session) notFound();
  const questions = await loadLessonQuestions(createSupabaseServerClient(), session);

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <Link
          prefetch={false}
          href={courseHref(session)}
          className="inline-flex items-center gap-1 rounded text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
          {session.exam} {session.subject} slides
        </Link>
        <SessionPlan session={session} questions={questions} supabaseUrl={process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""} />
      </main>
    </>
  );
}
