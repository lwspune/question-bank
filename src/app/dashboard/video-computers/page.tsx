import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import { getSessionSuperadmin } from "@/lib/auth";
import { SITE_URL } from "@/lib/brand";
import { readState } from "@/lib/videoComputers/server";
import type { State } from "@/lib/videoComputers/status";
import VideoComputersClient from "./VideoComputersClient";

export const dynamic = "force-dynamic";

/** /dashboard/video-computers: the school computers that make lesson videos, and their list (migration 0410). Superadmin only. */
export default async function VideoComputersPage() {
  if (!(await getSessionSuperadmin())) redirect("/browse");
  let state: State | null = null;
  try {
    state = await readState();
  } catch (e) {
    console.error("dashboard video-computers: reading failed", e);
  }
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <BackToDashboard />
        <h1 className="text-2xl font-semibold tracking-tight">Video computers</h1>
        {state ? (
          <VideoComputersClient first={state} site={SITE_URL} />
        ) : (
          <p className="rounded-xl border border-destructive/40 bg-card p-4 text-sm text-destructive">The computers did not load. Reload the page to try again.</p>
        )}
      </main>
    </>
  );
}
