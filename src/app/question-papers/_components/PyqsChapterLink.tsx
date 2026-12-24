"use client";

/**
 * "Chemistry PYQs by chapter" from a paper page (2026-12-24). The PYQs exam
 * page has no subject in its URL: it opens on the tab remembered on this
 * device, so the link writes that subject first (pyqsTabStorageKey).
 */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pyqsExamHref, pyqsTabStorageKey } from "@/lib/pyqs/tabHref";

export default function PyqsChapterLink({
  examSlug,
  subjectSlug,
  label,
  className,
}: {
  examSlug: string;
  subjectSlug: string;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={pyqsExamHref(examSlug)}
      prefetch={false}
      className={className}
      onClick={() => {
        try {
          window.localStorage.setItem(pyqsTabStorageKey(examSlug), subjectSlug);
        } catch {
          /* storage unavailable: the page opens on its first subject */
        }
      }}
    >
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
}
