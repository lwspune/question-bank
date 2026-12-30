import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { examCountdownSentence } from "@/lib/exam/calendar";
import type { Pulse } from "@/lib/pulse/cache";

/** The exam countdown, on a quiet line under a rule: it closes the syllabus
 *  card, or the Today card for a student with no syllabus bars yet. */
export default function ExamCountdown({ exam, readOnly }: { exam: Pulse["exam"] | undefined; readOnly: boolean }) {
  if (!exam) return null;
  return (
    <p className="mt-4 flex items-center gap-2 border-t border-brand/15 pt-4 text-sm text-muted-foreground">
      <CalendarDays className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
      <span>
        {examCountdownSentence({ ...exam, source: "calendar", exam: null, date: "" })}
        {!exam.official && !readOnly && (
          <>
            {" · "}
            <Link href="/account" className="text-brand-accent underline-offset-4 hover:underline">
              set your date
            </Link>
          </>
        )}
      </span>
    </p>
  );
}
