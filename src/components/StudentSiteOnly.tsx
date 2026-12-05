"use client";

import type { ReactNode } from "react";
import { useTeacherSite } from "@/lib/sites/useTeacherSite";

/**
 * Renders its children everywhere but the teacher site (TEACHER_SITE_SPEC.md):
 * V, exam rooms and the student download cart are student surfaces.
 */
export default function StudentSiteOnly({ children }: { children: ReactNode }) {
  return useTeacherSite() ? null : <>{children}</>;
}
