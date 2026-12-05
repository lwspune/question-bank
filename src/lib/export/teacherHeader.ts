/**
 * The teacher's own header on a Teacher Plan download (TEACHER_SITE_SPEC.md
 * Phase 2, owner 2026-12-05): their logo at top left and their institute name
 * centred above the paper's title, in Word and PDF alike. Only ever given to
 * an UNBRANDED download (resolveTeacherExportAccess's `teacherHeader`).
 */

export type TeacherHeader = {
  /** The institute or teacher name, as they typed it at /settings. */
  name: string | null;
  /** The logo's bytes (PNG or JPEG, checked at upload). */
  logo: Buffer | null;
};

/** The header with a blank name dropped, or null when nothing is left to print. */
export function normalizeTeacherHeader(h: TeacherHeader | null | undefined): TeacherHeader | null {
  if (!h) return null;
  const name = h.name?.trim() || null;
  const logo = h.logo && h.logo.length > 0 ? h.logo : null;
  return name || logo ? { name, logo } : null;
}

/** "image/png" or "image/jpeg" from the file's first bytes; null for anything else. */
export function logoMime(bytes: Buffer): "image/png" | "image/jpeg" | null {
  if (bytes.length >= 4 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  return null;
}

/** The logo's printed box, in px at 96 dpi: about 2.5 cm wide, 1.6 cm tall at most. */
export const LOGO_MAX_PX = { width: 96, height: 60 } as const;
