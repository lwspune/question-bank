"use client";

/**
 * The link from a paper to the same paper in its other language (2026-12-06,
 * lib/questionPapers/paperLanguages). Written in the language it leads to, so
 * a reader finds theirs, and counted as `question_lang_switch` via "link".
 */
import Link from "next/link";
import { Languages } from "lucide-react";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import type { QuestionLang } from "@/lib/i18n/bilingual";

export type PaperLangLinkProps = {
  href: string;
  label: string;
  /** What the target page shows: "en", "hi", "mr" or "both". */
  target: QuestionLang;
  /** The target's HTML lang ("both" pages read as English chrome). */
  htmlLang: string;
};

export default function PaperLangLink({ href, label, target, htmlLang }: PaperLangLinkProps) {
  return (
    <Link
      href={href}
      hrefLang={htmlLang}
      lang={htmlLang}
      prefetch={false}
      onClick={() => trackFunnel("question_lang_switch", { lang: target, via: "link" })}
      className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <Languages className="h-4 w-4" aria-hidden />
      {label}
    </Link>
  );
}
