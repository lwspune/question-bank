"use client";

import { ChevronDown, Flame } from "lucide-react";
import { trackFunnelOnce } from "@/lib/analytics/trackFunnel";

/**
 * The fold of the Top 10 important questions card (ImportantQuestionsCard).
 * A native <details>, so it opens with no script and its contents, rendered on
 * the server and passed in as children, are in the page HTML while folded:
 * crawlers (Google, Bing, so ChatGPT) read folded content only from the HTML.
 * The only client work is counting the first open.
 */
export default function ImportantCardDetails({
  heading,
  exam,
  subject,
  children,
}: {
  heading: string;
  exam: string;
  subject: string;
  children: React.ReactNode;
}) {
  return (
    <details
      className="group mt-6 rounded-lg border border-orange-200 bg-orange-50 text-orange-950 dark:border-orange-900 dark:bg-orange-950 dark:text-orange-50"
      onToggle={(e) => {
        if (e.currentTarget.open) trackFunnelOnce("important_card_open", `${exam}/${subject}`, { exam, subject });
      }}
    >
      <summary className="flex cursor-pointer list-none items-start gap-3 rounded-lg p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
        <Flame className="mt-0.5 h-5 w-5 shrink-0 text-orange-600 dark:text-orange-300" aria-hidden />
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{heading}</span>
          <span className="block text-sm text-orange-900 dark:text-orange-200">
            Asked again and again by the board. Start here.
          </span>
        </span>
        <ChevronDown className="mt-0.5 h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="border-t border-orange-200 px-4 pb-4 pt-3 dark:border-orange-900">{children}</div>
    </details>
  );
}
