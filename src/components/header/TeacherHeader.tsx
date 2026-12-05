"use client";

import TeacherHeaderBar from "@/components/header/TeacherHeaderBar";
import { useViewerSession } from "@/lib/viewer/useViewerSession";

/**
 * The teacher header for a page that is ALWAYS the teacher site (the /teacher
 * tree), without AppHeader's switch. Needed because the teacher host serves
 * /teacher at "/", so the address the browser shows names no /teacher path.
 */
export default function TeacherHeader() {
  const { session, loading } = useViewerSession();
  return <TeacherHeaderBar email={session?.email ?? null} sessionLoading={loading} />;
}
