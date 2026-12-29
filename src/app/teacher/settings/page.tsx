import type { Metadata } from "next";
import Link from "next/link";
import TeacherHeader from "@/components/header/TeacherHeader";
import TeacherFooter from "@/components/footer/TeacherFooter";
import { Button } from "@/components/ui/button";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { teacherAuthNext } from "@/lib/sites/teacher";
import { readTeacherProfile } from "@/lib/teacher/profile";
import { getTeacherViewer } from "@/lib/teacher/viewer";
import PaperHeaderForm from "@/components/papers/PaperHeaderForm";

/**
 * The teacher's name and logo (createquestionpaper.pyqvault.com/settings,
 * TEACHER_SITE_SPEC.md Phase 2), printed at the top of every Teacher Plan
 * paper and key. Saved through /api/teacher/settings.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Name and logo",
  robots: { index: false, follow: false },
};

export default async function TeacherSettingsPage() {
  const viewer = await getTeacherViewer();
  const profile =
    viewer.isTeacher && viewer.userId
      ? await readTeacherProfile(createSupabaseServerClient(), viewer.userId).catch((e) => {
          console.error("teacher settings: read failed", e instanceof Error ? e.message : e);
          return null;
        })
      : null;

  return (
    <>
      <TeacherHeader />
      <main className="mx-auto max-w-xl px-4 pb-16 pt-8 sm:px-6">
        <h1 className="text-2xl font-bold tracking-tight">Name and logo</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Printed at the top of every question paper and answer key you download with the Teacher Plan.
        </p>
        {!viewer.identity.isSignedIn ? (
          <div className="mt-6 rounded-xl border bg-card p-6 text-sm">
            <p>Sign in with your teacher account to set your name and logo.</p>
            <Button asChild className="mt-4">
              <Link href={`/login?next=${encodeURIComponent(teacherAuthNext("/settings"))}`}>Sign in</Link>
            </Button>
          </div>
        ) : (
          <PaperHeaderForm
            className="mt-6 rounded-xl border bg-card p-6"
            initialName={profile?.displayName ?? ""}
            hasLogo={profile?.hasLogo ?? false}
            endpoint="/api/teacher/settings"
            logoUrl="/api/teacher/logo"
            nameLabel="Institute or teacher name"
            note={
              viewer.hasPlan ? null : (
                <p className="text-sm text-muted-foreground">
                  Your name and logo print with the{" "}
                  <Link href="/pricing" className="font-medium text-brand-accent underline-offset-4 hover:underline">
                    Teacher Plan
                  </Link>
                  .
                </p>
              )
            }
          />
        )}
      </main>
      <TeacherFooter />
    </>
  );
}
