/**
 * The store's shelves (2026-10-26): one per exam, in a fixed order, each book
 * with its subject. PURE. Spec: tests/ebook-shelves.test.ts.
 *
 * The shelf comes from the slug (lib/ebooks/paperBooks for the board books),
 * never from parsing a title, and a book the catalog does not know goes on a
 * last "More books" shelf, so no book on sale can drop off the page. This file
 * does not import lib/ebooks/catalog, which loads the whole notes library.
 */
import type { ExamSlug } from "@/lib/exam/examContext";
import { CHAPTERWISE_EBOOKS, PAPERS_EBOOKS, REPEATS_EBOOKS, TEXTBOOK_EBOOKS } from "./paperBooks";

export const SHELVES = [
  { key: "mht-cet", label: "MHT-CET", short: "MHT-CET" },
  { key: "jee-mains", label: "JEE Mains", short: "JEE" },
  { key: "ssc-cgl", label: "SSC CGL", short: "SSC CGL" },
  { key: "mh-hsc-12", label: "Maharashtra HSC Class 12", short: "HSC 12" },
  { key: "mh-sb-11", label: "Maharashtra Class 11", short: "MH 11" },
  { key: "mh-ssc-10", label: "Maharashtra SSC Class 10", short: "SSC 10" },
  { key: "mh-sb-9", label: "Maharashtra Class 9", short: "MH 9" },
  { key: "cbse-12", label: "CBSE Class 12", short: "CBSE 12" },
  { key: "cbse-11", label: "CBSE Class 11", short: "CBSE 11" },
  { key: "cbse-10", label: "CBSE Class 10", short: "CBSE 10" },
  { key: "homi-bhabha-9", label: "Homi Bhabha Class 9", short: "Homi Bhabha" },
  { key: "rms-cet-6", label: "RMS CET Class 6", short: "RMS 6" },
  { key: "rms-cet-9", label: "RMS CET Class 9", short: "RMS 9" },
  { key: "aissee-6", label: "AISSEE Class 6", short: "AISSEE 6" },
  { key: "aissee-9", label: "AISSEE Class 9", short: "AISSEE 9" },
  { key: "more", label: "More books", short: "More" },
] as const;

export type ShelfKey = (typeof SHELVES)[number]["key"];
export type Shelf<B> = { key: ShelfKey; label: string; short: string; books: { book: B; subject: string }[] };

const BOARD_BOOK = new Map(
  [...PAPERS_EBOOKS, ...REPEATS_EBOOKS, ...CHAPTERWISE_EBOOKS, ...TEXTBOOK_EBOOKS].map((b) => [b.slug, b])
);

/**
 * The exam a shelf belongs to, for putting a student's own exams first
 * (ExamFeedList, 2026-10-30). Every shelf key but "more" is an exam slug, which
 * the spec checks; More books belongs to no exam, so it folds with the rest.
 */
export function shelfExamSlugs(key: ShelfKey): ExamSlug[] {
  return key === "more" ? [] : [key];
}

/** A book's shelf and the subject it is shown under. */
export function shelfOf(book: { slug: string; title: string }): { shelf: ShelfKey; subject: string } {
  const board = BOARD_BOOK.get(book.slug);
  if (board) return { shelf: board.examSlug as ShelfKey, subject: board.subjectTitle };
  // The Homi Bhabha Notes Book (its Chapter-wise PYQs book is a board-style book above).
  if (book.slug === "homi-bhabha-9-notes") return { shelf: "homi-bhabha-9", subject: "Science" };
  // The RMS CET and AISSEE Notes Books (their Chapter-wise PYQs books are board-style books above).
  if (["rms-cet-6-notes", "rms-cet-9-notes", "aissee-6-notes", "aissee-9-notes"].includes(book.slug)) {
    return { shelf: book.slug.replace(/-notes$/, "") as ShelfKey, subject: "All Subjects" };
  }
  if (book.slug.startsWith("mht-cet-")) {
    return { shelf: "mht-cet", subject: book.title.replace(/^MHT-CET\s+/, "").replace(/\s+(Formula|Notes|PYQ) Book$/i, "") };
  }
  return { shelf: "more", subject: book.title };
}

/** Books (in store order) as shelves: empty ones dropped, a subject's books side by side. */
export function storeShelves<B extends { slug: string; title: string }>(books: readonly B[]): Shelf<B>[] {
  return SHELVES.flatMap((s) => {
    const onShelf = books.map((book) => ({ book, ...shelfOf(book) })).filter((b) => b.shelf === s.key);
    if (onShelf.length === 0) return [];
    const subjects = Array.from(new Set(onShelf.map((b) => b.subject)));
    const ordered = subjects.flatMap((subject) => onShelf.filter((b) => b.subject === subject));
    return [{ key: s.key, label: s.label, short: s.short, books: ordered.map(({ book, subject }) => ({ book, subject })) }];
  });
}
