/** The institute header's rules, client-safe: shared by the download boxes and the export route. */

/** localStorage key for "Print name and logo", remembered per browser. */
export const PAPER_HEADER_KEY = "qb_paper_header";

/** On unless this browser turned it off. */
export function readPaperHeaderChoice(stored: string | null): boolean {
  return stored !== "off";
}

/** Whether a paper or key download carries the institute's header. Staff only, and never on the teacher site, which prints its own. */
export function printsInstituteHeader(input: { teacherSite: boolean; isStaff: boolean; option: unknown }): boolean {
  return input.isStaff && !input.teacherSite && input.option !== false;
}

/** What GET /api/institute/paper-header tells a download box. */
export type PaperHeaderState = { name: string | null; hasLogo: boolean; canEdit: boolean };
