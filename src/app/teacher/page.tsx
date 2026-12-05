import type { Metadata } from "next";
import { FileText, KeyRound, ListFilter } from "lucide-react";
import TeacherHeader from "@/components/header/TeacherHeader";
import { TEACHER_ORIGIN } from "@/lib/sites/teacher";
import TeacherStartCta from "./TeacherStartCta";

/**
 * The teacher site's home (TEACHER_SITE_SPEC.md). The middleware serves this
 * page at the teacher host's "/", and www's /teacher 308s there, so it has one
 * address. Cached: who is signed in is read in the browser (TeacherStartCta).
 *
 * NOT INDEXED until the paper builder ships (Phase 2): the page says what the
 * site will do, and a search visitor should land on a site that does it.
 */
export const revalidate = 86400;

const TITLE = "Question paper generator for teachers, from real past-year questions";
const DESCRIPTION =
  "Make a question paper with its answer key from real past-year questions of JEE, NEET, CBSE, state boards and defence exams. Your first paper is free.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${TEACHER_ORIGIN}/` },
  robots: { index: false, follow: false },
};

const POINTS = [
  {
    icon: KeyRound,
    title: "Real past-year questions",
    body: "Every question was asked in a real exam, with its official answer where one was published. Nothing is made up by AI.",
  },
  {
    icon: ListFilter,
    title: "Pick by chapter, year and difficulty",
    body: "Choose the exam, chapters, years and how hard. Then tell the assistant what you want in plain words.",
  },
  {
    icon: FileText,
    title: "Download the paper and the key",
    body: "A question paper and its answer key, as Word to edit or PDF to print, with your institute's name and logo.",
  },
];

export default function TeacherHome() {
  return (
    <>
      <TeacherHeader />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <header className="hero-soft mb-10 rounded-2xl px-5 py-8 sm:px-8 sm:py-10">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Make a question paper from real past-year questions
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            JEE, NEET, CBSE, state boards, NDA and more. Build a paper in minutes and download it with its
            answer key. Your first paper is free.
          </p>
          <div className="mt-6">
            <TeacherStartCta />
          </div>
        </header>
        <section aria-label="How it works" className="grid gap-4 sm:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-xl border bg-card p-6">
              <span className="icon-tile mb-3 grid h-9 w-9 shrink-0 place-items-center rounded-xl">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <h2 className="text-base font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
