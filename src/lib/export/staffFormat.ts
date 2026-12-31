/**
 * Institute staff's Word-or-PDF choice in /browse's download box (2026-12-24).
 *
 * Staff get the Word file by default, which they edit. Some open it in a
 * viewer that garbles the two-column layout (a teacher's Google Docs or phone
 * viewer split a question across a page break and renumbered the rest), so
 * the box lets staff take a PDF instead and remembers that on the
 * browser. The server already honours the request for staff only
 * (`chooseFormat`), and `paperFormatFor` mirrors it so the saved file's
 * extension matches its bytes. Pure.
 */
import type { PaperFormat } from "@/lib/export/access";
import type { PdfLayout } from "@/lib/export/pdf/twoColumn";

/** localStorage key for the remembered choice. Underscores, like `qb_exam`. */
export const STAFF_FORMAT_KEY = "qb_staff_paper_format";

/** The stored choice, or Word when nothing valid is stored. */
export function readStaffFormat(stored: string | null): PaperFormat {
  return stored === "pdf" ? "pdf" : "docx";
}

/** The format the box shows and sends: staff choose, everyone else keeps the gate's. */
export function paperFormatFor(input: {
  granted: PaperFormat;
  isStaff: boolean;
  choice: PaperFormat;
}): PaperFormat {
  return input.isStaff ? input.choice : input.granted;
}

/**
 * How a PDF is laid out: institute staff's like their Word file, in two
 * columns; everyone else's in one, for a phone. The teacher site's own PDFs
 * stay as they are.
 */
export function pdfLayoutFor(input: { isStaff: boolean; teacherSite: boolean }): PdfLayout {
  return input.isStaff && !input.teacherSite ? "two-column" : "one-column";
}
