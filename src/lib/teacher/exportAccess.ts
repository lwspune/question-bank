/**
 * The download gate on the teacher site (TEACHER_SITE_SPEC.md Phase 2, owner
 * 2026-12-05). Pure, so the export route and the download box decide alike.
 *
 *   - Teacher Plan (scope `teacher`) or institute staff: the paper or the key
 *     as Word (default) or PDF, unbranded, headed by the teacher's own name and
 *     logo (`teacherHeader`).
 *   - Otherwise the account's ONE free paper, its key included (free_downloads,
 *     migration 0131/0139, the same one free paper as on www): a branded PDF,
 *     no teacher header (name and logo are a plan feature).
 *   - Only the paper and the key: slides and sheets are www's.
 *
 * www keeps lib/export/access.ts unchanged; the route picks this gate by host.
 */
import type { ExportAccess, ExportKind, PaperFormat } from "@/lib/export/access";

export type TeacherExportAccess =
  | { allowed: true; branded: false; format: PaperFormat; teacherHeader: true }
  | { allowed: true; branded: true; format: "pdf"; free: true; teacherHeader: false }
  | { allowed: false; status: 401 | 403; message: string };

export function resolveTeacherExportAccess(input: {
  kind: ExportKind;
  isSignedIn: boolean;
  isStaff: boolean;
  hasTeacherPlan: boolean;
  /** true = unused (or used for this same paper), false = used, undefined = not looked up. */
  freeDownloadLeft?: boolean;
  /** The format the request asked for; only the plan may choose. */
  requested?: unknown;
}): TeacherExportAccess {
  const { kind, isSignedIn, isStaff, hasTeacherPlan, freeDownloadLeft, requested } = input;
  if (!isSignedIn) return { allowed: false, status: 401, message: "Sign in to download." };
  if (kind !== "paper" && kind !== "key") {
    return { allowed: false, status: 403, message: "The teacher site downloads the question paper and its answer key." };
  }
  if (hasTeacherPlan || isStaff) {
    return { allowed: true, branded: false, format: requested === "pdf" ? "pdf" : "docx", teacherHeader: true };
  }
  if (freeDownloadLeft === true) {
    return { allowed: true, branded: true, format: "pdf", free: true, teacherHeader: false };
  }
  return {
    allowed: false,
    status: 403,
    message:
      freeDownloadLeft === false
        ? "You've had your free paper. Every paper and answer key, in Word or PDF with your name and logo, comes with the Teacher Plan."
        : "Question paper and answer key downloads come with the Teacher Plan.",
  };
}

/**
 * The teacher gate's answer in the shape the export route already handles
 * (lib/export/access's ExportAccess), plus whether to print the teacher's
 * header. The free paper keeps `free: true`, so the route claims it as on www.
 */
export function asExportAccess(t: TeacherExportAccess): { access: ExportAccess; teacherHeader: boolean } {
  if (!t.allowed) return { access: t, teacherHeader: false };
  if (t.branded) return { access: { allowed: true, branded: true, format: "pdf", free: true }, teacherHeader: false };
  return { access: { allowed: true, branded: false, format: t.format }, teacherHeader: true };
}
