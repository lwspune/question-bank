import type { Metadata } from "next";
import AppHeader from "@/components/AppHeader";
import JoinScreen from "./JoinScreen";

export const metadata: Metadata = { title: "Video computers", robots: { index: false, follow: false } };

/**
 * /video-generation: opened on a school computer that will make lesson videos (migration 0410). It
 * shows a code for the superadmin's phone, or takes a link made on /dashboard/video-computers.
 */
export default function VideoGenerationPage() {
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-xl px-4 py-8 sm:px-6">
        <JoinScreen />
      </main>
    </>
  );
}
