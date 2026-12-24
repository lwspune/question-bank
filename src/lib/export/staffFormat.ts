/**
 * Institute staff's Word-or-PDF choice in /browse's download box (2026-12-24).
 *
 * Staff get the Word file by default, which they edit. Some open it in a
 * viewer that garbles the two-column layout (a teacher's Google Docs or phone
 * viewer split a question across a page break and renumbered the rest), so
 * the box lets staff take the one-column PDF instead and remembers that on the
 * browser. The server already honours the request for staff only
 * (`chooseFormat`), and `paperFormatFor` mirrors it so the saved file's
 * extension matches its bytes. Pure.
 */
import type { PaperFormat } from "@/lib/export/access";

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
