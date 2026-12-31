import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import ClassesHeader from "@/components/homework/ClassesHeader";
import { getSessionMember } from "@/lib/auth";
import { sessionsByChapter, type ChapterSessions } from "@/lib/lessons/registry";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Class slides", robots: { index: false } };

/** Ready one-hour classes for the projector, by chapter. */
export default async function LessonsPage() {
  const member = await getSessionMember();
  if (!member) redirect("/login?next=/dashboard/lessons");

  const courses = new Map<string, ChapterSessions[]>();
  for (const g of sessionsByChapter()) {
    const course = `${g.exam} · ${g.subject}`;
    courses.set(course, [...(courses.get(course) ?? []), g]);
  }

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <BackToDashboard />
        <ClassesHeader active="lessons" />
        <p className="text-sm text-muted-foreground">
          Ready one-hour classes to teach from the projector. Each goes from basic to exam level and ends with homework.
        </p>
        {[...courses].map(([course, chapters]) => (
          <section key={course} aria-label={course} className="space-y-3">
            <h2 className="text-xl font-semibold">{course}</h2>
            {chapters.map((g) => (
              <details key={g.key} className="group rounded-lg border bg-card">
                <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg px-4 py-3 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0 flex-1 font-semibold">{g.chapter}</span>
                  <span className="shrink-0 text-sm text-muted-foreground">
                    {g.sessions.length} {g.sessions.length === 1 ? "session" : "sessions"}
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground group-open:rotate-180" aria-hidden />
                </summary>
                <ul className="divide-y border-t">
                  {[...(g.opener ? [g.opener] : []), ...g.sessions].map((s) => (
                    <li key={s.slug}>
                      <Link
                        prefetch={false}
                        href={`/dashboard/lessons/${s.slug}`}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold">
                            {s.number === 0 ? "Chapter opener" : `Session ${s.number}`}: {s.title}
                          </span>
                          <span className="mt-1 block text-sm text-muted-foreground">{s.goal}</span>
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </section>
        ))}
      </main>
    </>
  );
}
