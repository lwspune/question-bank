"use client";

import type { ReactNode } from "react";
import { useTeacherSite } from "@/lib/sites/useTeacherSite";
import { useDataSite } from "@/lib/sites/useDataSite";

/**
 * Renders its children everywhere but the teacher site (TEACHER_SITE_SPEC.md)
 * and the data partners' portal (data.pyqvault.com): V, exam rooms and the
 * student download cart are student surfaces.
 */
export default function StudentSiteOnly({ children }: { children: ReactNode }) {
  const teacher = useTeacherSite();
  const data = useDataSite();
  return teacher || data ? null : <>{children}</>;
}
