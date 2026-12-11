import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FIELD_LABELS, type EntranceExam } from "@/lib/entranceExams/catalog";
import { closesInDays, registrationLine, registrationState } from "@/lib/entranceExams/select";

const LINK =
  "inline-flex items-center gap-1 rounded-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** One exam: its registration window first, then what it is for, the exam date, and where to read more. */
export default function EntranceExamCard({
  exam,
  today,
  syllabusHref,
  papersHref,
}: {
  exam: EntranceExam;
  today: string;
  /** Its pattern and syllabus page, once that article is published. */
  syllabusHref: string | null;
  /** Its past papers on PYQ Vault, when the bank carries the exam. */
  papersHref: string | null;
}) {
  const state = registrationState(exam.registration, today);
  const days = state === "open" ? closesInDays(exam.registration, today) : null;
  const rows: { label: string; value: string }[] = [
    { label: "For", value: exam.forWhat },
    { label: "Exam", value: exam.examDate.text },
    { label: "Run by", value: exam.body },
  ];

  return (
    <article className="rounded-xl border bg-card p-4 sm:p-5" aria-labelledby={`exam-${exam.id}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 id={`exam-${exam.id}`} className="text-base font-semibold leading-snug">
          {exam.name}
        </h3>
        <Badge variant="secondary" className="shrink-0">
          {FIELD_LABELS[exam.field]}
        </Badge>
      </div>

      <p
        className={`mt-2 flex items-start gap-1.5 text-sm font-medium ${
          state === "closed" ? "text-muted-foreground" : "text-brand-accent"
        }`}
      >
        <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
        <span>
          {registrationLine(exam.registration, today)}
          {days !== null && days <= 30 && (
            <Badge variant="outline" className="ml-2 border-brand-accent/40 text-brand-accent">
              {days === 0 ? "Last day today" : `${days} day${days === 1 ? "" : "s"} left`}
            </Badge>
          )}
        </span>
      </p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{exam.registration.text}</p>

      <dl className="mt-3 space-y-2 text-sm">
        {rows.map((r) => (
          <div key={r.label} className="sm:grid sm:grid-cols-[5.5rem_1fr] sm:gap-3">
            <dt className="font-medium text-muted-foreground">{r.label}</dt>
            <dd className="mt-0.5 leading-relaxed sm:mt-0">{r.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {syllabusHref && (
          <Link href={syllabusHref} prefetch={false} className={LINK}>
            <BookOpen className="h-3.5 w-3.5" aria-hidden />
            Pattern, syllabus and dates
          </Link>
        )}
        {papersHref && (
          <Link href={papersHref} prefetch={false} className={LINK}>
            Past papers on PYQ Vault
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        )}
        <a
          href={exam.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Official site for ${exam.name} (opens in a new tab)`}
          className={LINK}
        >
          Official site
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    </article>
  );
}
