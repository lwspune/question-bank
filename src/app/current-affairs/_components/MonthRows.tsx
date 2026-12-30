import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { caText } from "@/lib/currentAffairs/caText";
import { monthLabel, type CaExamKey, type CaLang } from "@/lib/currentAffairs/month";
import type { CaMonthRow } from "@/lib/currentAffairs/monthQuery";
import ScoreNote from "./ScoreNote";
import { inLang, monthPath } from "./shared";

/** Months as one card of rows: the month, how many facts it has, and the student's test score. */
export default function MonthRows({ rows, lang, exam }: { rows: readonly CaMonthRow[]; lang: CaLang; exam?: CaExamKey }) {
  const t = caText(lang);
  return (
    <ul className="divide-y rounded-card border bg-card">
      {rows.map((r) => (
        <li key={r.month}>
          <Link href={inLang(monthPath(r.month), lang)} prefetch={false} className="flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
            <span>
              <span className="block text-body font-semibold">{monthLabel(r.month, lang)}</span>
              <span className="block text-caption text-muted-foreground">
                {t.facts(exam ? r.summary.byExam[exam]?.facts ?? 0 : r.summary.facts)}
                <ScoreNote testKey={r.month} lang={lang} />
              </span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
