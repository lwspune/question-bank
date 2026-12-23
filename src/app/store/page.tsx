import Link from "next/link";
import type { Metadata } from "next";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { listStoreEbooks, type StoreEbook } from "@/lib/ebooks/query";
import { formatRupees } from "@/lib/billing/plans";
import { KIND_LABEL } from "@/lib/ebooks/theme";
import { shelfExamSlugs, storeShelves } from "@/lib/ebooks/shelves";
import { PARTNER_COURSES, courseShelves, joinNames } from "@/lib/partnerCourses/courses";
import ExamFeedList, { type FeedListItem } from "@/components/exam/ExamFeedList";
import BookCover from "./_components/BookCover";
import CourseCard from "./_components/CourseCard";
import ShelfChips, { type ShelfChip } from "./ShelfChips";

/**
 * The store (2026-10-20; called Ebooks until 2026-11-23): books sold one at a
 * time as PDFs, apart from the Premium Pass. One shelf per exam (2026-10-26,
 * lib/ebooks/shelves), with jump chips to each, every book shown by its cover
 * under its subject. The catalogue is the `ebooks` table (active rows only);
 * an hour's cache.
 *
 * Since 2026-11-23 it also carries a TRIAL of partner courses: online courses
 * of our offline partner Defence Mania, one shelf per exam (CDS, AFCAT), each
 * card a counted tap link to the partner's page (lib/partnerCourses, migration
 * 0269, experiment partner-courses). They sit after the book shelves and
 * before "More books"; a CDS or AFCAT student sees their own shelf first.
 *
 * A signed-in student's own exams' shelves come first (2026-10-30), as on
 * /mock, /notes, /guide and /board: ExamFeedList, in the browser, so the page
 * stays one cached copy. A student with no shelf of their own sees the plain
 * list (`foldWhenNone`), and the jump chips hide while shelves are folded.
 */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Store: PYQ ebooks and online courses",
  description:
    "Previous year question (PYQ) ebooks: the questions asked again and again, and every question chapter by chapter, with full solutions, as PDFs to download. Pay once, keep it. Plus online courses from our partner.",
  alternates: { canonical: "/store" },
};

const KIND_LINE: Record<StoreEbook["kind"], string> = {
  formula: "Formulas, tables and traps",
  notes: "Every chapter taught",
  pyq: "Previous year questions, solved",
  papers: "Past board papers, solved",
  repeats: "Questions asked again and again",
  chapterwise: "Every board question, by chapter and marks",
  textbook: "Every textbook exercise, solved",
};

const shelfId = (key: string) => `shelf-${key}`;

export default async function StorePage() {
  const books = await listStoreEbooks(createSupabaseAnonClient());
  const shelves = storeShelves(books);
  const now = new Date();
  const courses = courseShelves(PARTNER_COURSES, now);

  const bookItems: FeedListItem[] = shelves.map((s) => ({
    key: s.key,
    slugs: shelfExamSlugs(s.key),
    node: (
      <section id={shelfId(s.key)} className="mt-7 scroll-mt-20 sm:mt-10" aria-labelledby={`${shelfId(s.key)}-h`}>
        <h2 id={`${shelfId(s.key)}-h`} className="section-title text-lg font-semibold">
          {s.label}
          {/* On a phone the shelf scrolls sideways, so say how many are in it. */}
          <span className="text-sm font-medium text-muted-foreground sm:hidden">
            {s.books.length} {s.books.length === 1 ? "book" : "books"}
          </span>
        </h2>
        {/* One row that scrolls sideways on a phone (UI audit wave 4): an
            exam's books took several screens of 2-column rows. */}
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-pl-4 max-sm:gap-3 max-sm:overflow-x-auto max-sm:pb-1 max-sm:pl-4 max-sm:pr-8 max-sm:pt-1 max-sm:[scrollbar-width:none] scroll-fade-x">
          {s.books.map(({ book, subject }) => (
            <li key={book.slug} className="max-sm:w-[42%] max-sm:shrink-0 max-sm:snap-start">
              <Link
                href={`/store/${book.slug}`}
                className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="transition-transform group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                  <BookCover
                    kind={book.kind}
                    subject={subject}
                    over={s.key === "more" ? undefined : s.label}
                    stats={book.stats}
                    namePlate={book.namePlate}
                  />
                </div>
                <div className="mt-3">
                  <span className="block text-sm font-semibold">{subject}</span>
                  <span className="block text-xs text-muted-foreground">
                    {KIND_LABEL[book.kind]} · {KIND_LINE[book.kind]}
                  </span>
                  <span className="mt-1 flex items-baseline gap-2 text-sm">
                    <span className="font-semibold">{formatRupees(book.pricePaise)}</span>
                    {book.pageCount ? <span className="text-xs text-muted-foreground">{book.pageCount} pages</span> : null}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ),
  }));

  const courseItems: FeedListItem[] = courses.map((s) => ({
    key: s.key,
    slugs: s.feedSlugs,
    node: (
      <section id={shelfId(s.key)} className="mt-10 scroll-mt-20" aria-labelledby={`${shelfId(s.key)}-h`}>
        <h2 id={`${shelfId(s.key)}-h`} className="section-title text-lg font-semibold">
          {s.label} online {s.courses.length === 1 ? "course" : "courses"}
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-6">
          {s.courses.map((c) => (
            <li key={c.id}>
              <CourseCard course={c} now={now} />
            </li>
          ))}
        </ul>
      </section>
    ),
  }));

  // Course shelves after the book shelves, before "More books" (it belongs to no exam).
  const more = bookItems.filter((i) => i.key === "more");
  const items = [...bookItems.filter((i) => i.key !== "more"), ...courseItems, ...more];
  const chips: ShelfChip[] = [
    ...shelves.filter((s) => s.key !== "more").map((s) => ({ key: s.key, short: s.short, count: s.books.length, slugs: shelfExamSlugs(s.key) })),
    ...courses.map((s) => ({ key: s.key, short: s.short, count: s.courses.length, slugs: s.feedSlugs })),
    ...shelves.filter((s) => s.key === "more").map((s) => ({ key: s.key, short: s.short, count: s.books.length, slugs: shelfExamSlugs(s.key) })),
  ];

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <header className="hero-soft rounded-2xl px-5 py-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Store</h1>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Repeated and chapter-wise PYQ ebooks, fully solved, to download.
            {courses.length > 0 ? ` And online courses for ${joinNames(courses.map((s) => s.label))}.` : null}
          </p>
        </header>

        {items.length === 0 ? (
          <p className="mt-10 text-center text-sm text-muted-foreground">The first ebooks are on their way. Check back soon.</p>
        ) : (
          <>
            <ShelfChips chips={chips} />
            <ExamFeedList as="div" foldWhenNone={false} items={items} />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
