import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ChevronRight } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import ClassesHeader from "@/components/homework/ClassesHeader";
import { getSessionMember } from "@/lib/auth";
import { sessionsByChapter } from "@/lib/lessons/registry";
import { sessionMinutes } from "@/lib/lessons/session";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Class slides", robots: { index: false } };

/** Ready one-hour classes for the projector, by chapter. */
export default async function LessonsPage() {
  const member = await getSessionMember();
  if (!member) redirect("/login?next=/dashboard/lessons");

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <BackToDashboard />
        <ClassesHeader active="lessons" />
        <p className="text-sm text-muted-foreground">
          Ready one-hour classes to teach from the projector. Each goes from basic to exam level and ends with homework.
        </p>
        {sessionsByChapter().map((g) => (
          <section key={g.key} aria-labelledby={g.key} className="space-y-2">
            <h2 id={g.key} className="text-xl font-semibold">
              {g.chapter}
            </h2>
            <p className="text-sm text-muted-foreground">
              {g.exam} · {g.subject}
            </p>
            <ul className="divide-y rounded-lg border bg-card">
              {g.sessions.map((s) => (
                <li key={s.slug}>
                  <Link
                    prefetch={false}
                    href={`/dashboard/lessons/${s.slug}`}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">
                        Session {s.number}: {s.title}
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground">{sessionMinutes(s)} minutes</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}
