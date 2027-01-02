"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { FOCUS_ALL, type FocusChoice } from "@/lib/me/focus";
import { setExamCookie } from "@/lib/exam/examCookie";
import type { ExamSlug } from "@/lib/exam/examContext";
import { invalidatePulse } from "@/lib/viewer/usePulse";

/**
 * Saves the exam focus (POST /api/me/focus), then reloads the page's server
 * data. Shared by the Focus chips (Home, Review) and the exam row of Map and
 * Progress. Resolves false when the save failed, so the caller can undo.
 *
 * The badge count follows the focus, so its cached copy is dropped first, and
 * the site's exam cookie follows too, so PYQs opens on the same exam. The
 * query string goes: a `?exam=` would otherwise win over the new focus.
 */
export function useSaveFocus() {
  const router = useRouter();
  const pathname = usePathname();
  const [saving, setSaving] = useState(false);

  async function save(choice: FocusChoice, label: string | undefined): Promise<boolean> {
    setSaving(true);
    try {
      const res = await fetch("/api/me/focus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exam: choice }),
      });
      if (!res.ok) throw new Error(String(res.status));
      if (choice !== FOCUS_ALL) setExamCookie(choice as ExamSlug);
      invalidatePulse();
      toast.success(label ? `Now showing ${label}.` : "Now showing all your exams.");
      router.replace(pathname);
      router.refresh();
      return true;
    } catch {
      toast.error("Could not switch exam. Please try again.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  return { saving, save };
}
