import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { courseHref, type LessonCourse } from "@/lib/lessons/courses";
import { cn } from "@/lib/utils";

function Choices({ label, items }: { label: string; items: { name: string; href: string; on: boolean }[] }) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-2">
      {items.map((i) => (
        <Link
          key={i.name}
          prefetch={false}
          href={i.href}
          aria-current={i.on ? "page" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            i.on ? "border-brand bg-brand text-brand-foreground" : "bg-card hover:bg-accent"
          )}
        >
          {i.name}
        </Link>
      ))}
    </nav>
  );
}

/** One subject's class slides: pick the exam, then the subject, then a chapter. */
export default function CourseChapters({ courses, course }: { courses: LessonCourse[]; course: LessonCourse }) {
  const exams = [...new Set(courses.map((c) => c.exam))];
  const subjects = courses.filter((c) => c.exam === course.exam);
  return (
    <>
      <div className="space-y-3">
        <Choices label="Exam" items={exams.map((e) => ({ name: e, href: courseHref(courses.find((c) => c.exam === e)!), on: e === course.exam }))} />
        {subjects.length > 1 && (
          <Choices label={`${course.exam} subject`} items={subjects.map((c) => ({ name: c.subject, href: courseHref(c), on: c === course }))} />
        )}
      </div>
      <h2 className="text-xl font-semibold">
        {course.exam} {course.subject}
      </h2>
      {course.headings.map((h) => (
        <section key={h.title} aria-label={h.title} className="space-y-3">
          <h3 className="font-semibold text-muted-foreground">{h.title}</h3>
          {h.chapters.map((g) => (
            <details key={g.key} className="group rounded-lg border bg-card">
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg px-4 py-3 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1 font-semibold">{g.chapter}</span>
                <span className="shrink-0 text-sm text-muted-foreground">
                  {g.sessions.length} {g.sessions.length === 1 ? "session" : "sessions"}
                </span>
                <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground group-open:rotate-180" aria-hidden />
              </summary>
              <ul className="divide-y border-t">
                {[...(g.opener ? [g.opener] : []), ...g.sessions].map((s) => (
                  <li key={s.slug}>
                    <Link
                      prefetch={false}
                      href={`/dashboard/lessons/${s.slug}`}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">
                          {s.number === 0 ? "Chapter opener" : `Session ${s.number}`}: {s.title}
                        </span>
                        <span className="mt-1 block text-sm text-muted-foreground">{s.goal}</span>
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </section>
      ))}
    </>
  );
}
