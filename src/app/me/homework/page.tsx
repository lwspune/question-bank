import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import StudentWorkList from "@/components/homework/StudentWorkList";
import { getSessionUser } from "@/lib/auth";
import { listMyAssignments } from "@/lib/assignments/service";
import { isWaiting } from "@/lib/assignments/core";

/** /me/homework: everything the student's teachers have set, to do first. */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "From your teacher", robots: { index: false } };

export default async function MyHomeworkPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/me/homework");
  const all = await listMyAssignments(user.id);
  const todo = all.filter(isWaiting);
  const rest = all.filter((a) => !isWaiting(a));

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-2xl space-y-6 px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight">From your teacher</h1>
        {all.length === 0 && (
          <p className="rounded-lg border border-dashed bg-card p-6 text-sm text-muted-foreground">
            Nothing set yet. Homework shows here when your teacher sets it. Not in a class? Open the link your teacher
            shared, or enter the class code on your{" "}
            <Link
              href="/account"
              className="font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              account page
            </Link>
            .
          </p>
        )}
        {todo.length > 0 && (
          <section aria-labelledby="hw-todo">
            <h2 id="hw-todo" className="text-base font-semibold">
              To do
            </h2>
            <StudentWorkList items={todo} className="mt-2 rounded-lg border bg-card" />
          </section>
        )}
        {rest.length > 0 && (
          <section aria-labelledby="hw-done">
            <h2 id="hw-done" className="text-base font-semibold">
              {rest.every((a) => a.done) ? "Done" : "Done and closed"}
            </h2>
            <StudentWorkList items={rest} className="mt-2 rounded-lg border bg-card" />
          </section>
        )}
      </main>
    </>
  );
}
